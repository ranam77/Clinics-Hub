using BookingApi.DTOs;
using BookingApi.Models;
using BookingApi.Services.Location;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Swashbuckle.AspNetCore.Annotations;
using System.Data;
using System.Net;

namespace BookingApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SearchController : Controller
    {
        private readonly IConfiguration _configuration;
        private readonly ILogger<PatientsController> _logger;
        private readonly IpGeolocationService _geoService;
        public SearchController(IConfiguration configuration, ILogger<PatientsController> logger, IpGeolocationService geoService)
        {
            _configuration = configuration;
            _logger = logger;
            _geoService = geoService;
        }


        [HttpGet("SearchResults")]
        public async Task<IActionResult> SearchResults(
            [FromQuery] SearchRequest request)
        {
            try
            {
                var result = new SearchResponse();
                var connectionString = _configuration.GetConnectionString("DefaultConnection");
                await using var connection = new SqlConnection(connectionString);
                await using var command = new SqlCommand("dbo.sp_SearchBar", connection)
                {
                    CommandType = CommandType.StoredProcedure
                };
                command.Parameters.Add("@Clinic_Id", SqlDbType.Int).Value = (object?)request.Clinic_Id ?? DBNull.Value;
                command.Parameters.Add("@Sp_Id", SqlDbType.Int).Value = (object?)request.Sp_Id ?? DBNull.Value;
                command.Parameters.Add("@City_Id", SqlDbType.Int).Value = (object?)request.City_Id ?? DBNull.Value;
                command.Parameters.Add("@District_Id", SqlDbType.Int).Value = (object?)request.District_Id ?? DBNull.Value;
                command.Parameters.Add("@TypingText", SqlDbType.NVarChar, 200).Value =string.IsNullOrWhiteSpace(request.TypingText)
                        ? DBNull.Value
                        : request.TypingText.Trim();

                command.Parameters.Add("@fromDate", SqlDbType.Date).Value =(object?)request.fromDate?.Date ?? DBNull.Value;
                command.Parameters.Add("@toDate", SqlDbType.Date).Value = (object?)request.toDate?.Date ?? DBNull.Value;
                await connection.OpenAsync();
                await using var reader = await command.ExecuteReaderAsync();

                do
                {
                    while (await reader.ReadAsync())
                    {
                        result.Cities.Add(new City
                        {
                            Id = reader.IsDBNull(reader.GetOrdinal("Id")) ? 0 : reader.GetInt32(reader.GetOrdinal("Id")),
                            Name = reader.IsDBNull(reader.GetOrdinal("Name")) ? null : reader.GetString(reader.GetOrdinal("Name"))
                        });
                    }
                } while (false);
                if (await reader.NextResultAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        result.Districts.Add(new District
                        {
                            Id = reader.IsDBNull(reader.GetOrdinal("Id")) ? 0 : reader.GetInt32(reader.GetOrdinal("Id")),
                            Name = reader.IsDBNull(reader.GetOrdinal("Name")) ? null : reader.GetString(reader.GetOrdinal("Name"))
                        });
                    }
                }
                if (await reader.NextResultAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        result.Clinics.Add(new Clinic
                        {
                            Id = reader.IsDBNull(reader.GetOrdinal("Id")) ? 0 : reader.GetInt32(reader.GetOrdinal("Id")),
                            Name = reader.IsDBNull(reader.GetOrdinal("Name")) ? null : reader.GetString(reader.GetOrdinal("Name")) 
                        });
                    }
                }
                if (await reader.NextResultAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        result.Specializations.Add(new Speciality
                        {
                            Id = reader.IsDBNull(reader.GetOrdinal("Id")) ? 0 : reader.GetInt32(reader.GetOrdinal("Id")),
                            Name = reader.IsDBNull(reader.GetOrdinal("Name")) ? null : reader.GetString(reader.GetOrdinal("Name")) 
                        });
                    }
                }
                if (await reader.NextResultAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        result.Doctors.Add(new Doctor
                        {
                            Id = reader.IsDBNull(reader.GetOrdinal("Id")) ? 0 : reader.GetInt64(reader.GetOrdinal("Id")),
                            firstName = reader.IsDBNull(reader.GetOrdinal("DoctorFirstName")) ? null : reader.GetString(reader.GetOrdinal("DoctorFirstName"))  ,
                            lastName = reader.IsDBNull(reader.GetOrdinal("DoctorLastName")) ? null : reader.GetString(reader.GetOrdinal("DoctorLastName"))
                        });
                    }
                }

                return Ok(result);
            }
            catch (SqlException ex)
            {
                _logger.LogError(ex, "Database error during SearchResults.");
                return StatusCode(500, new
                {
                    message = "A database error occurred while searching."
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during SearchResults.");
                return StatusCode(500, new
                {
                    message = "An unexpected error occurred."
                });
            }
        }



        [HttpGet("cities")]
        public async Task<IActionResult> GetCities()
        {
            try
            {
                var cities = new List<City>();

                var connectionString =
                    _configuration.GetConnectionString("DefaultConnection");

                await using var connection = new SqlConnection(connectionString);

                await using var command = new SqlCommand(
                    "dbo.sp_GetCities", connection)
                {
                    CommandType = CommandType.StoredProcedure
                };

                await connection.OpenAsync();

                await using var reader = await command.ExecuteReaderAsync();

                while (await reader.ReadAsync())
                {
                    cities.Add(new City
                    {
                        Id = reader.GetInt32(reader.GetOrdinal("Id")),
                        Name = reader.GetString(reader.GetOrdinal("Name"))
                    });
                }

                return Ok(cities);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Failed to load cities.",
                    error = ex.Message
                });
            }
        }
    }
}
