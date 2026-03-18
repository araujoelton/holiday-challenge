using HolidayChallenge.Api.DTOs.Holiday;
using HolidayChallenge.Api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HolidayChallenge.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class HolidaysController : ControllerBase
{
    private readonly IHolidayService _holidayService;

    public HolidaysController(IHolidayService holidayService)
    {
        _holidayService = holidayService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyCollection<HolidayDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyCollection<HolidayDto>>> GetHolidaysAsync(
        [FromQuery] HolidayQueryDto query,
        CancellationToken cancellationToken)
    {
        var holidays = await _holidayService.GetHolidaysAsync(query, cancellationToken);
        return Ok(holidays);
    }

    [HttpGet("{date}")]
    [ProducesResponseType(typeof(IReadOnlyCollection<HolidayDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<IReadOnlyCollection<HolidayDto>>> GetHolidaysByDateAsync(
        string date,
        CancellationToken cancellationToken)
    {
        if (!DateOnly.TryParse(date, out var parsedDate))
        {
            return BadRequest(new { message = "Date must be in a valid format such as yyyy-MM-dd." });
        }

        var holidays = await _holidayService.GetHolidaysByDateAsync(parsedDate, cancellationToken);
        if (holidays.Count == 0)
        {
            return NotFound(new { message = $"No holidays found for date {parsedDate:yyyy-MM-dd}." });
        }

        return Ok(holidays);
    }
}
