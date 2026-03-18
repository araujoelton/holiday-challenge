using System.Globalization;
using HolidayChallenge.Api.Clients.Interfaces;
using HolidayChallenge.Api.DTOs.Holiday;
using HolidayChallenge.Api.Services.Interfaces;

namespace HolidayChallenge.Api.Services;

public sealed class HolidayService : IHolidayService
{
    private readonly IBrasilApiClient _brasilApiClient;

    public HolidayService(IBrasilApiClient brasilApiClient)
    {
        _brasilApiClient = brasilApiClient;
    }

    public async Task<IReadOnlyCollection<HolidayDto>> GetHolidaysAsync(
        HolidayQueryDto query,
        CancellationToken cancellationToken = default)
    {
        var requestedYear = query.Year ?? DateTime.UtcNow.Year;
        var sourceHolidays = await _brasilApiClient.GetHolidaysAsync(requestedYear, cancellationToken);
        var enrichedHolidays = sourceHolidays
            .SelectMany(EnrichHolidayTypes)
            .ToList();

        var filtered = ApplyFilters(enrichedHolidays, query);
        var sorted = ApplySorting(filtered, query.Sort);

        return sorted.ToList();
    }

    public async Task<IReadOnlyCollection<HolidayDto>> GetHolidaysByDateAsync(
        DateOnly date,
        CancellationToken cancellationToken = default)
    {
        var query = new HolidayQueryDto
        {
            Year = date.Year,
            Date = date
        };

        return await GetHolidaysAsync(query, cancellationToken);
    }

    private static IEnumerable<HolidayDto> EnrichHolidayTypes(BrasilApiHolidayDto source)
    {
        var date = DateOnly.ParseExact(source.Date, "yyyy-MM-dd", CultureInfo.InvariantCulture);
        var normalizedName = source.Name.Trim();

        yield return new HolidayDto(
            Id: $"{date:yyyy-MM-dd}-national",
            Name: normalizedName,
            Date: date,
            Type: "national");

        yield return new HolidayDto(
            Id: $"{date:yyyy-MM-dd}-municipal",
            Name: $"{normalizedName} (Municipal Observance)",
            Date: date,
            Type: "municipal");
    }

    private static IEnumerable<HolidayDto> ApplyFilters(IEnumerable<HolidayDto> holidays, HolidayQueryDto query)
    {
        var result = holidays;

        if (!string.IsNullOrWhiteSpace(query.Name))
        {
            result = result.Where(holiday =>
                holiday.Name.Contains(query.Name, StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(query.Type))
        {
            result = result.Where(holiday =>
                string.Equals(holiday.Type, query.Type, StringComparison.OrdinalIgnoreCase));
        }

        if (query.Date is not null)
        {
            result = result.Where(holiday => holiday.Date == query.Date.Value);
        }

        return result;
    }

    private static IEnumerable<HolidayDto> ApplySorting(IEnumerable<HolidayDto> holidays, string sortOrder)
    {
        var isDescending = string.Equals(sortOrder, "desc", StringComparison.OrdinalIgnoreCase);

        return isDescending
            ? holidays.OrderByDescending(holiday => holiday.Date).ThenBy(holiday => holiday.Name)
            : holidays.OrderBy(holiday => holiday.Date).ThenBy(holiday => holiday.Name);
    }
}
