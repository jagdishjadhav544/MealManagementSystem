namespace MealManagementSystem.Models
{
    public class WasteLog
    {
        public int Id { get; set; }
        public DateTime Date { get; set; }
        public int PreparedQty { get; set; }
        public int EatenQty { get; set; }
    }
}
