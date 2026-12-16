using MealManagementSystem.Data;
using MealManagementSystem.DTOs;
using MealManagementSystem.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MealManagementSystem.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MealController : ControllerBase
{
    private readonly AppDbContext _db;

    public MealController(AppDbContext db)
    {
        _db = db;
    }

    // Only an Employee can set opt-in / opt-out for a day
    [Authorize(Roles = "Employee")]
    [HttpPost("option")]
    public async Task<IActionResult> SetOption(OptionDto dto)
    {
        // Get the user id from the JWT token, not from the request body
        var userId = int.Parse(User.FindFirst("id")!.Value);

        // Employee can choose at most 14 days ahead
        var maxDate = DateTime.Today.AddDays(14);
        if (dto.Date.Date > maxDate)
            return BadRequest("You can select at most 14 days in advance");

        // Cutoff: 6 PM on the previous day
        var cutoff = dto.Date.Date.AddDays(-1).AddHours(18);
        if (DateTime.Now > cutoff)
            return BadRequest("Cutoff time has passed for this date");

        // If an entry already exists for this user and date, update it
        var existing = await _db.MealOptions
            .FirstOrDefaultAsync(m => m.UserId == userId && m.Date == dto.Date.Date);

        if (existing == null)
        {
            _db.MealOptions.Add(new MealOption
            {
                UserId = userId,
                Date = dto.Date.Date,
                IsOptedIn = dto.IsOptedIn
            });
        }
        else
        {
            existing.IsOptedIn = dto.IsOptedIn;
        }

        await _db.SaveChangesAsync();
        return Ok("Option saved");
    }

    //headcount 
    // Only a Manager can see the headcount
    [Authorize(Roles = "Manager")]
    [HttpGet("headcount/{date}")]
    public async Task<IActionResult> Headcount(DateTime date)
    {
        // All employees are opted in by default
        var totalEmployees = await _db.Users.CountAsync(u => u.Role == "Employee");

        // Employees who opted out for this date
        var optedOut = await _db.MealOptions
            .CountAsync(m => m.Date == date.Date && !m.IsOptedIn);

        var headcount = totalEmployees - optedOut;

        return Ok(new
        {
            date = date.Date,
            totalEmployees,
            optedOut,
            headcount
        });
    }


    // An Employee can check their own status for a date
    [Authorize(Roles = "Employee")]
    [HttpGet("my-option/{date}")]
    public async Task<IActionResult> MyOption(DateTime date)
    {
        // Get the user id from the JWT token
        var userId = int.Parse(User.FindFirst("id")!.Value);

        var option = await _db.MealOptions
            .FirstOrDefaultAsync(m => m.UserId == userId && m.Date == date.Date);

        // No row means the employee is opted in by default
        var isOptedIn = option == null || option.IsOptedIn;

        return Ok(new { date = date.Date, isOptedIn });
    }
}