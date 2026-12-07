using BookingApi.Models;

namespace BookingApi.DTOs
{
    public class SearchResponse
    {
        public List<City> Cities { get; set; } = new();
        public List<District> Districts { get; set; } = new();
        public List<Clinic> Clinics { get; set; } = new();
        public List<Speciality> Specializations { get; set; } = new();
        public List<Doctor> Doctors { get; set; } = new();
        public List<Slots> Slots { get; set; } = new();
    }
}
