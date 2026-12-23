using System.ComponentModel.DataAnnotations;

namespace Macrozone.DTOs;

public record MealRequest(
    [Required, MaxLength(100)] string Name,
    [Range(0, 10000)] int Calories,
    [Range(0, 1000)] double Protein,
    [Range(0, 1000)] double Carbs,
    [Range(0, 1000)] double Fat);