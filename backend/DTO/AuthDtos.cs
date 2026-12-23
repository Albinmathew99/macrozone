using System.ComponentModel.DataAnnotations;

namespace Macrozone.DTOs;

public record RegisterRequest([Required, EmailAddress] string Email, [Required] string Password,
    [Required, MaxLength(100)] string FullName);
public record LoginRequest([Required, EmailAddress] string Email, [Required] string Password);
public record AuthResponse(string Token, string Email, DateTime ExpiresAt);