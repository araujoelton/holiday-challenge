using System.IdentityModel.Tokens.Jwt;
using FluentAssertions;
using HolidayChallenge.Api.Authentication;
using HolidayChallenge.Api.Configuration;
using Microsoft.Extensions.Options;

namespace HolidayChallenge.Api.Tests.Authentication;

public sealed class JwtTokenServiceTests
{
    [Fact]
    public void GenerateToken_ShouldReturnValidJwtWithExpectedClaims()
    {
        var options = Options.Create(new JwtSettings
        {
            Key = "JXeb0q+FIHatN/4BCNk6xshv4wDzJJ2NKUOt0LokW9qweSjPNmeTgWR2CS8Bb+25cQzHmKlkBJobqwbftTyQvA==",
            Issuer = "HolidayChallenge.Api",
            Audience = "HolidayChallenge.Frontend",
            ExpiresInMinutes = 60
        });

        var service = new JwtTokenService(options);

        var (token, expiresAtUtc) = service.GenerateToken("admin");

        token.Should().NotBeNullOrWhiteSpace();
        expiresAtUtc.Should().BeAfter(DateTime.UtcNow);

        var jwt = new JwtSecurityTokenHandler().ReadJwtToken(token);
        jwt.Issuer.Should().Be(options.Value.Issuer);
        jwt.Audiences.Should().Contain(options.Value.Audience);
        jwt.Claims.Should().Contain(claim => claim.Type == JwtRegisteredClaimNames.Sub && claim.Value == "admin");
    }
}
