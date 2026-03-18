using HolidayChallenge.Api.DTOs.Holiday;

namespace HolidayChallenge.Api.Clients.Interfaces;

public interface IBrasilApiClient
{
    Task<IReadOnlyCollection<BrasilApiHolidayDto>> GetHolidaysAsync(int year, CancellationToken cancellationToken = default);
}
