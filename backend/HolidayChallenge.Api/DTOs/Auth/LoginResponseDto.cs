namespace HolidayChallenge.Api.DTOs.Auth;

public sealed record LoginResponseDto(string Token, DateTime ExpiresAtUtc);
