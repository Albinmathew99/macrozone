using System.ComponentModel.DataAnnotations;

namespace Macrozone.DTOs;

public record RegisterRequest(
    [Required, RegularExpression(@"^[^\s@]+@[^\s@]+\.[^\s@]+$", ErrorMessage = "Enter a valid email.")] string Email,
    [Required] string Password,
    [Required, MaxLength(30)] string FullName);

public record LoginRequest([Required, EmailAddress] string Email, [Required] string Password);

public record AuthResponse(string Token, string Email, DateTime ExpiresAt);

public record ProfileRequest(
    [Required, MaxLength(30)] string Name,
    [Range(0, 20000)] int CalorieGoal,
    [Range(0, 2000)] int ProteinGoal,
    [Range(0, 2000)] int CarbsGoal,
    [Range(0, 2000)] int FatGoal);