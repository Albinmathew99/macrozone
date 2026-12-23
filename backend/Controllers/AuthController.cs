using System.Security.Claims;
using Macrozone.DTOs;
using Macrozone.Models;
using Macrozone.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.JsonWebTokens;

namespace Macrozone.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(UserManager<ApplicationUser> users, TokenService tokens) : ControllerBase
{
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        var user = new ApplicationUser
        {
            UserName = request.Email,
            Email = request.Email,
            FullName = request.FullName   // saves the name
        };
        var result = await users.CreateAsync(user, request.Password);

        if (!result.Succeeded)
        {
            foreach (var error in result.Errors)
                ModelState.AddModelError(error.Code, error.Description);
            return ValidationProblem(ModelState);
        }

        return Ok(new { message = "Account created." });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var user = await users.FindByEmailAsync(request.Email);

        if (user is null || await users.IsLockedOutAsync(user))
            return Problem(statusCode: 401, detail: "Login failed.");

        if (!await users.CheckPasswordAsync(user, request.Password))
        {
            await users.AccessFailedAsync(user);
            return Problem(statusCode: 401, detail: "Login failed.");
        }

        await users.ResetAccessFailedCountAsync(user);
        return Ok(tokens.CreateToken(user));
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var user = await users.FindByIdAsync(User.FindFirstValue(JwtRegisteredClaimNames.Sub)!);
        if (user is null) return Unauthorized();

        // sends the name to the mobile app
        return Ok(new { id = user.Id, email = user.Email, name = user.FullName });
    }
}