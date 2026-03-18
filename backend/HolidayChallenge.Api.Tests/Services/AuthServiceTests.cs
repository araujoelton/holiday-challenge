using FluentAssertions;
using HolidayChallenge.Api.Authentication;
using HolidayChallenge.Api.Configuration;
using HolidayChallenge.Api.DTOs.Auth;
using HolidayChallenge.Api.Services;
using Microsoft.Extensions.Options;
using Moq;

namespace HolidayChallenge.Api.Tests.Services;

public sealed class AuthServiceTests
{
    [Fact]
    public async Task LoginAsync_WithValidCredentials_ShouldReturnTokenResponse()
    {
        var tokenServiceMock = new Mock<ITokenService>();
        tokenServiceMock
            .Setup(service => service.GenerateToken("admin"))
            .Returns(("jwt-token", DateTime.UtcNow.AddHours(1)));

        var sut = new AuthService(
            Options.Create(new AuthSettings { Username = "admin", Password = "admin123" }),
            tokenServiceMock.Object);

        var response = await sut.LoginAsync(new LoginRequestDto
        {
            Username = "admin",
            Password = "admin123"
        });

        response.Should().NotBeNull();
        response!.Token.Should().Be("jwt-token");
        tokenServiceMock.Verify(service => service.GenerateToken("admin"), Times.Once);
    }

    [Fact]
    public async Task LoginAsync_WithInvalidCredentials_ShouldReturnNull()
    {
        var tokenServiceMock = new Mock<ITokenService>();

        var sut = new AuthService(
            Options.Create(new AuthSettings { Username = "admin", Password = "admin123" }),
            tokenServiceMock.Object);

        var response = await sut.LoginAsync(new LoginRequestDto
        {
            Username = "admin",
            Password = "wrong-password"
        });

        response.Should().BeNull();
        tokenServiceMock.Verify(service => service.GenerateToken(It.IsAny<string>()), Times.Never);
    }
}
