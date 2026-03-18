using HolidayChallenge.Api.Authentication;
using HolidayChallenge.Api.Configuration;
using HolidayChallenge.Api.DTOs.Auth;
using HolidayChallenge.Api.Services.Interfaces;
using Microsoft.Extensions.Options;

namespace HolidayChallenge.Api.Services;

public sealed class AuthService : IAuthService
{
    private readonly AuthSettings _authSettings;
    private readonly ITokenService _tokenService;

    public AuthService(IOptions<AuthSettings> authOptions, ITokenService tokenService)
    {
        _authSettings = authOptions.Value;
        _tokenService = tokenService;
    }

    public Task<LoginResponseDto?> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default)
    {
        var isValidCredentials =
            string.Equals(request.Username, _authSettings.Username, StringComparison.Ordinal) &&
            string.Equals(request.Password, _authSettings.Password, StringComparison.Ordinal);

        if (!isValidCredentials)
        {
            return Task.FromResult<LoginResponseDto?>(null);
        }

        var (token, expiresAtUtc) = _tokenService.GenerateToken(request.Username);
        return Task.FromResult<LoginResponseDto?>(new LoginResponseDto(token, expiresAtUtc));
    }
}
