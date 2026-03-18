using System.Net.Http.Json;
using HolidayChallenge.Api.Clients.Interfaces;
using HolidayChallenge.Api.DTOs.Holiday;
using HolidayChallenge.Api.Exceptions;

namespace HolidayChallenge.Api.Clients;

public sealed class BrasilApiClient : IBrasilApiClient
{
    private readonly HttpClient _httpClient;

    public BrasilApiClient(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<IReadOnlyCollection<BrasilApiHolidayDto>> GetHolidaysAsync(
        int year,
        CancellationToken cancellationToken = default)
    {
        using var response = await _httpClient.GetAsync($"api/feriados/v1/{year}", cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            var errorContent = await response.Content.ReadAsStringAsync(cancellationToken);
            throw new ExternalServiceException(
                $"BrasilAPI call failed with status {(int)response.StatusCode}: {errorContent}");
        }

        var result = await response.Content.ReadFromJsonAsync<List<BrasilApiHolidayDto>>(cancellationToken);
        return result ?? [];
    }
}
