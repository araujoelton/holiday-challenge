using HolidayChallenge.Api.DTOs.Holiday;

namespace HolidayChallenge.Api.Services.Interfaces;

public interface IHolidayService
{
    Task<IReadOnlyCollection<HolidayDto>> GetHolidaysAsync(HolidayQueryDto query, CancellationToken cancellationToken = default);

    Task<IReadOnlyCollection<HolidayDto>> GetHolidaysByDateAsync(DateOnly date, CancellationToken cancellationToken = default);
}
