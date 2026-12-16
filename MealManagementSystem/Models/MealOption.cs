namespace MealManagementSystem.Models
{
    public class MealOption
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public DateTime Date { get; set; }
        public bool IsOptedIn { get; set; }
    }
}
