namespace HolidayChallenge.Api.DTOs.Holiday;

public sealed record HolidayDto(string Id, string Name, DateOnly Date, string Type);
