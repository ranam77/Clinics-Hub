namespace BookingApi.DTOs
{
    public class SearchRequest
    {
        public long? City_Id { get; set; }
        public long? District_Id { get; set; }
        public long? Clinic_Id { get; set; }
        public long? Sp_Id { get; set; }
        public string? TypingText { get; set; }
        public DateTime? fromDate { get; set; }
        public DateTime? toDate { get; set; }
    }
}
