using MealManagementSystem.Data;
using MealManagementSystem.DTOs;
using MealManagementSystem.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MealManagementSystem.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WasteController : ControllerBase
{
    private readonly AppDbContext _db;

    public WasteController(AppDbContext db)
    {
        _db = db;
    }

    // Only a Manager can add a waste entry
    [Authorize(Roles = "Manager")]
    [HttpPost]
    public async Task<IActionResult> AddWaste(WasteDto dto)
    {
        // Basic validation
        if (dto.PreparedQty <= 0)
            return BadRequest("Prepared quantity must be greater than 0");

        if (dto.EatenQty < 0 || dto.EatenQty > dto.PreparedQty)
            return BadRequest("Eaten quantity must be between 0 and prepared quantity");

        // If an entry already exists for this date, update it
        var existing = await _db.WasteLogs.FirstOrDefaultAsync(w => w.Date == dto.Date.Date);

        if (existing == null)
        {
            _db.WasteLogs.Add(new WasteLog
            {
                Date = dto.Date.Date,
                PreparedQty = dto.PreparedQty,
                EatenQty = dto.EatenQty
            });
        }
        else
        {
            existing.PreparedQty = dto.PreparedQty;
            existing.EatenQty = dto.EatenQty;
        }

        await _db.SaveChangesAsync();
        return Ok("Waste entry saved");
    }

    // Report 
    // Only a Manager can see the report
    [Authorize(Roles = "Manager")]
    [HttpGet("report")]
    public async Task<IActionResult> Report(DateTime from, DateTime to)
    {
        if (from.Date > to.Date)
            return BadRequest("'from' date cannot be after 'to' date");

        var logs = await _db.WasteLogs
            .Where(w => w.Date >= from.Date && w.Date <= to.Date)
            .OrderBy(w => w.Date)
            .ToListAsync();

        // Waste for each day
        var days = logs.Select(w => new
        {
            date = w.Date,
            preparedQty = w.PreparedQty,
            eatenQty = w.EatenQty,
            wastedQty = w.PreparedQty - w.EatenQty,
            wastePercent = Math.Round((w.PreparedQty - w.EatenQty) * 100.0 / w.PreparedQty, 1)
        });

        // Overall totals for the whole range
        var totalPrepared = logs.Sum(w => w.PreparedQty);
        var totalEaten = logs.Sum(w => w.EatenQty);
        var totalWasted = totalPrepared - totalEaten;
        var totalWastePercent = totalPrepared == 0
            ? 0
            : Math.Round(totalWasted * 100.0 / totalPrepared, 1);

        return Ok(new
        {
            days,
            totalPrepared,
            totalEaten,
            totalWasted,
            totalWastePercent
        });
    }
}