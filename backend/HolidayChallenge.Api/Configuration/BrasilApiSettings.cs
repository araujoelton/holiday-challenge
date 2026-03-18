namespace HolidayChallenge.Api.Configuration;

public sealed class BrasilApiSettings
{
    public const string SectionName = "BrasilApi";

    public string BaseUrl { get; init; } = "https://brasilapi.com.br/";
}
