using HolidayChallenge.Api.DTOs.Auth;

namespace HolidayChallenge.Api.Services.Interfaces;

public interface IAuthService
{
    Task<LoginResponseDto?> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default);
}
