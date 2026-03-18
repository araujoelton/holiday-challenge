using System.ComponentModel.DataAnnotations;

namespace HolidayChallenge.Api.DTOs.Auth;

public sealed class LoginRequestDto
{
    [Required]
    public string Username { get; init; } = string.Empty;

    [Required]
    public string Password { get; init; } = string.Empty;
}
