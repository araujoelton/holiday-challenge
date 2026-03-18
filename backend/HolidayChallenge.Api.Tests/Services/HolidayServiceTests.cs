using FluentAssertions;
using HolidayChallenge.Api.Clients.Interfaces;
using HolidayChallenge.Api.DTOs.Holiday;
using HolidayChallenge.Api.Services;
using Moq;

namespace HolidayChallenge.Api.Tests.Services;

public sealed class HolidayServiceTests
{
    [Fact]
    public async Task GetHolidaysAsync_ShouldEnrichEachHolidayWithNationalAndMunicipalTypes()
    {
        var currentYear = DateTime.UtcNow.Year;
        var brasilApiClientMock = new Mock<IBrasilApiClient>();
        brasilApiClientMock
            .Setup(client => client.GetHolidaysAsync(currentYear, It.IsAny<CancellationToken>()))
            .ReturnsAsync(
            [
                new BrasilApiHolidayDto { Name = "Confraternization", Date = $"{currentYear}-01-01" }
            ]);

        var sut = new HolidayService(brasilApiClientMock.Object);

        var result = await sut.GetHolidaysAsync(new HolidayQueryDto(), CancellationToken.None);

        result.Should().HaveCount(2);
        result.Should().Contain(holiday => holiday.Type == "national" && holiday.Id == $"{currentYear}-01-01-national");
        result.Should().Contain(holiday => holiday.Type == "municipal" && holiday.Id == $"{currentYear}-01-01-municipal");
    }

    [Fact]
    public async Task GetHolidaysAsync_ShouldFilterByNameTypeAndSortDescending()
    {
        var currentYear = DateTime.UtcNow.Year;
        var brasilApiClientMock = new Mock<IBrasilApiClient>();
        brasilApiClientMock
            .Setup(client => client.GetHolidaysAsync(currentYear, It.IsAny<CancellationToken>()))
            .ReturnsAsync(
            [
                new BrasilApiHolidayDto { Name = "Alpha Holiday", Date = $"{currentYear}-01-01" },
                new BrasilApiHolidayDto { Name = "Beta Holiday", Date = $"{currentYear}-12-25" }
            ]);

        var sut = new HolidayService(brasilApiClientMock.Object);

        var result = await sut.GetHolidaysAsync(new HolidayQueryDto
        {
            Name = "beta",
            Type = "municipal",
            Sort = "desc"
        }, CancellationToken.None);

        result.Should().HaveCount(1);
        result.Single().Name.Should().Contain("Beta Holiday");
        result.Single().Type.Should().Be("municipal");
        result.Single().Date.Should().Be(new DateOnly(currentYear, 12, 25));
    }

    [Fact]
    public async Task GetHolidaysAsync_ShouldUseYearFromQueryWhenProvided()
    {
        var brasilApiClientMock = new Mock<IBrasilApiClient>();
        brasilApiClientMock
            .Setup(client => client.GetHolidaysAsync(2026, It.IsAny<CancellationToken>()))
            .ReturnsAsync(
            [
                new BrasilApiHolidayDto { Name = "Confraternization", Date = "2026-01-01" }
            ]);

        var sut = new HolidayService(brasilApiClientMock.Object);

        var result = await sut.GetHolidaysAsync(new HolidayQueryDto { Year = 2026 }, CancellationToken.None);

        result.Should().HaveCount(2);
        result.Should().OnlyContain(holiday => holiday.Date.Year == 2026);
        brasilApiClientMock.Verify(client => client.GetHolidaysAsync(2026, It.IsAny<CancellationToken>()), Times.Once);
    }

    [Fact]
    public async Task GetHolidaysByDateAsync_ShouldReturnOnlyRequestedDate()
    {
        var brasilApiClientMock = new Mock<IBrasilApiClient>();
        brasilApiClientMock
            .Setup(client => client.GetHolidaysAsync(2025, It.IsAny<CancellationToken>()))
            .ReturnsAsync(
            [
                new BrasilApiHolidayDto { Name = "New Year", Date = "2025-01-01" },
                new BrasilApiHolidayDto { Name = "Christmas", Date = "2025-12-25" }
            ]);

        var sut = new HolidayService(brasilApiClientMock.Object);

        var result = await sut.GetHolidaysByDateAsync(new DateOnly(2025, 12, 25), CancellationToken.None);

        result.Should().HaveCount(2);
        result.Should().OnlyContain(holiday => holiday.Date == new DateOnly(2025, 12, 25));
    }

    [Fact]
    public async Task GetHolidaysByDateAsync_ShouldUseDateYearWhenCallingBrasilApi()
    {
        var brasilApiClientMock = new Mock<IBrasilApiClient>();
        brasilApiClientMock
            .Setup(client => client.GetHolidaysAsync(2026, It.IsAny<CancellationToken>()))
            .ReturnsAsync(
            [
                new BrasilApiHolidayDto { Name = "Confraternization", Date = "2026-01-01" }
            ]);

        var sut = new HolidayService(brasilApiClientMock.Object);

        var result = await sut.GetHolidaysByDateAsync(new DateOnly(2026, 1, 1), CancellationToken.None);

        result.Should().HaveCount(2);
        result.Should().OnlyContain(holiday => holiday.Date.Year == 2026);
        brasilApiClientMock.Verify(client => client.GetHolidaysAsync(2026, It.IsAny<CancellationToken>()), Times.Once);
    }
}
