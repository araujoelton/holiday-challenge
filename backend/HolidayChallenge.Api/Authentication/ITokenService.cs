namespace HolidayChallenge.Api.Authentication;

public interface ITokenService
{
    (string Token, DateTime ExpiresAtUtc) GenerateToken(string username);
}
