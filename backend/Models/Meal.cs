using System.ComponentModel.DataAnnotations;

namespace Macrozone.Models;

public class Meal
{
    public int Id { get; set; }
    public string UserId { get; set; } = "";      // who owns the meal
    public ApplicationUser? User { get; set; }    // links to AspNetUsers
    [MaxLength(100)]
    public string Name { get; set; } = "";
    public int Calories { get; set; }
    public double Protein { get; set; }
    public double Carbs { get; set; }
    public double Fat { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
}