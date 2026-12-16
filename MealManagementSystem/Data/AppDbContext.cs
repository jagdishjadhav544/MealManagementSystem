using MealManagementSystem.Models;
using Microsoft.EntityFrameworkCore;

namespace MealManagementSystem.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Menu> Menus => Set<Menu>();
    public DbSet<MealOption> MealOptions => Set<MealOption>();
    public DbSet<WasteLog> WasteLogs => Set<WasteLog>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        // ek email se ek hi account
        b.Entity<User>().HasIndex(u => u.Email).IsUnique();

        //
        b.Entity<Menu>().HasIndex(m => m.Date).IsUnique();

        // ek user ki ek din ke liye ek hi entry
        b.Entity<MealOption>().HasIndex(m => new { m.UserId, m.Date }).IsUnique();
    }
}