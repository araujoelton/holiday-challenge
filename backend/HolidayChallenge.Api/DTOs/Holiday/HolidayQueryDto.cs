namespace HolidayChallenge.Api.DTOs.Holiday;

public sealed class HolidayQueryDto
{
    public int? Year { get; init; }

    public string? Name { get; init; }

    public string? Type { get; init; }

    public DateOnly? Date { get; init; }

    public string Sort { get; init; } = "asc";
}
