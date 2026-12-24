using System.Security.Claims;
using Macrozone.Data;
using Macrozone.DTOs;
using Macrozone.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;

namespace Macrozone.Controllers;

[ApiController]
[Authorize]
[Route("api/meals")]
public class MealsController(MacrozoneDbContext db) : ControllerBase
{
    private string UserId => User.FindFirstValue(JwtRegisteredClaimNames.Sub)!;

    [HttpGet]
    public async Task<IActionResult> GetAll() => Ok(await db.Meals
        .Where(m => m.UserId == UserId)          // only your own meals
        .OrderByDescending(m => m.CreatedAt)
        .ToListAsync());

    [HttpPost]
    public async Task<IActionResult> Add(MealRequest r)
    {
        var meal = new Meal
        {
            UserId = UserId,
            Name = r.Name,
            Calories = r.Calories,
            Protein = r.Protein,
            Carbs = r.Carbs,
            Fat = r.Fat,
            CreatedAt = DateTimeOffset.UtcNow
        };
        db.Meals.Add(meal);
        await db.SaveChangesAsync();
        return Ok(meal);
    }
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, MealRequest r)
    {
        var meal = await db.Meals.FirstOrDefaultAsync(m => m.Id == id && m.UserId == UserId);
        if (meal is null) return NotFound();

        meal.Name = r.Name;
        meal.Calories = r.Calories;
        meal.Protein = r.Protein;
        meal.Carbs = r.Carbs;
        meal.Fat = r.Fat;
        await db.SaveChangesAsync();
        return Ok(meal);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var meal = await db.Meals.FirstOrDefaultAsync(m => m.Id == id && m.UserId == UserId);
        if (meal is null) return NotFound();

        db.Meals.Remove(meal);
        await db.SaveChangesAsync();
        return NoContent();
    }
}