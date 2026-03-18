using System.Net;
using System.Text;
using FluentAssertions;
using HolidayChallenge.Api.Clients;
using HolidayChallenge.Api.Exceptions;

namespace HolidayChallenge.Api.Tests.Clients;

public sealed class BrasilApiClientTests
{
    [Fact]
    public async Task GetHolidaysAsync_WhenRequestSucceeds_ShouldReturnDeserializedItems()
    {
        var jsonResponse = """
                           [
                             { "name": "Confraternization", "date": "2025-01-01" },
                             { "name": "Christmas", "date": "2025-12-25" }
                           ]
                           """;

        var client = CreateClient(HttpStatusCode.OK, jsonResponse);
        var sut = new BrasilApiClient(client);

        var result = await sut.GetHolidaysAsync(2025, CancellationToken.None);

        result.Should().HaveCount(2);
        result.Select(item => item.Name).Should().Contain(["Confraternization", "Christmas"]);
    }

    [Fact]
    public async Task GetHolidaysAsync_WhenRequestFails_ShouldThrowExternalServiceException()
    {
        var client = CreateClient(HttpStatusCode.BadGateway, "gateway error");
        var sut = new BrasilApiClient(client);

        Func<Task> action = async () => await sut.GetHolidaysAsync(2025, CancellationToken.None);

        await action.Should().ThrowAsync<ExternalServiceException>()
            .WithMessage("*BrasilAPI call failed*");
    }

    private static HttpClient CreateClient(HttpStatusCode statusCode, string content)
    {
        var handler = new StubHttpMessageHandler(_ =>
            new HttpResponseMessage(statusCode)
            {
                Content = new StringContent(content, Encoding.UTF8, "application/json")
            });

        return new HttpClient(handler)
        {
            BaseAddress = new Uri("https://brasilapi.com.br/")
        };
    }

    private sealed class StubHttpMessageHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responseFactory;

        public StubHttpMessageHandler(Func<HttpRequestMessage, HttpResponseMessage> responseFactory)
        {
            _responseFactory = responseFactory;
        }

        protected override Task<HttpResponseMessage> SendAsync(
            HttpRequestMessage request,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(_responseFactory(request));
        }
    }
}
