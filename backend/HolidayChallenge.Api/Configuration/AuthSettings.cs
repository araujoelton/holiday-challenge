namespace HolidayChallenge.Api.Configuration;

public sealed class AuthSettings
{
    public const string SectionName = "Auth";

    public string Username { get; init; } = string.Empty;

    public string Password { get; init; } = string.Empty;
}
