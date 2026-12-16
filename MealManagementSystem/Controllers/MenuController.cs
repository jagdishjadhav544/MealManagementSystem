using MealManagementSystem.Data;
using MealManagementSystem.DTOs;
using MealManagementSystem.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MealManagementSystem.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MenuController : ControllerBase
{
    private readonly AppDbContext _db;

    public MenuController(AppDbContext db)
    {
        _db = db;
    }

    // Only a Manager can add or update a menu
    [Authorize(Roles = "Manager")]
    [HttpPost]
    public async Task<IActionResult> AddMenu(MenuDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Items))
            return BadRequest("Menu items cannot be empty");

        // If a menu already exists for this date, update it
        var existing = await _db.Menus.FirstOrDefaultAsync(m => m.Date == dto.Date.Date);

        if (existing == null)
        {
            _db.Menus.Add(new Menu { Date = dto.Date.Date, Items = dto.Items });
            await _db.SaveChangesAsync();
            return Ok("Menu added");
        }

        existing.Items = dto.Items;
        await _db.SaveChangesAsync();
        return Ok("Menu updated");
    }

    // Login kiya hua koi bhi user menu dekh sakta hai
    [Authorize]
    [HttpGet("{date}")]
    public async Task<IActionResult> GetMenu(DateTime date)
    {
        var menu = await _db.Menus.FirstOrDefaultAsync(m => m.Date == date.Date);
        if (menu == null)
            return NotFound("No menu found for this date");
        return Ok(menu);
    }

    // Only a Manager can see the list of all menus
    [Authorize(Roles = "Manager")]
    [HttpGet]
    public async Task<IActionResult> GetAllMenus()
    {
        var menus = await _db.Menus
            .OrderByDescending(m => m.Date)
            .ToListAsync();
        return Ok(menus);
    }

    // Only a Manager can delete a menu
    [Authorize(Roles = "Manager")]
    [HttpDelete("{date}")]
    public async Task<IActionResult> DeleteMenu(DateTime date)
    {
        var menu = await _db.Menus.FirstOrDefaultAsync(m => m.Date == date.Date);
        if (menu == null)
            return NotFound("No menu found for this date");

        _db.Menus.Remove(menu);
        await _db.SaveChangesAsync();
        return Ok("Menu deleted");
    }
}