using System.ComponentModel.DataAnnotations;

namespace Macrozone.DTOs;

public record MealRequest(
    [Required(ErrorMessage = "Enter a meal name."), MaxLength(100, ErrorMessage = "Meal name: 100 characters maximum.")] string Name,
    [Range(0, 99999, ErrorMessage = "Calories must be 0 to 99999.")] int Calories,
    [Range(0, 99999, ErrorMessage = "Protein must be 0 to 99999.")] double Protein,
    [Range(0, 99999, ErrorMessage = "Carbs must be 0 to 99999.")] double Carbs,
    [Range(0, 99999, ErrorMessage = "Fat must be 0 to 99999.")] double Fat);