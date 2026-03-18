# Holiday Challenge

Full stack technical assessment with:

- `backend`: ASP.NET Core Web API (.NET 9) with JWT authentication and BrasilAPI integration
- `frontend`: Next.js (App Router + TypeScript + Tailwind CSS) holiday dashboard

The frontend consumes only the backend API.

## Main Features

- JWT login with fixed credentials (`admin` / `admin123`)
- Protected holiday endpoints
- Swagger with Bearer token authorization
- BrasilAPI consumption with `HttpClientFactory`
- Holiday response enriched with `national` and `municipal` types
- Reusable frontend UI components (tabs, filters, list rows, states)
- Search by name only when search button is clicked
- Date formatting in `dd/MM/yyyy`
- Sorting by date
- Filtering by type and holiday date
- Total records display
- Backend unit tests with xUnit + Moq + FluentAssertions
- Frontend tests with Jest + React Testing Library

## Project Structure
/backend
  /HolidayChallenge.Api
  /HolidayChallenge.Api.Tests
  HolidayChallenge.slnx
/frontend
/README.md


## Tech Stack

### Backend

- ASP.NET Core Web API with Controllers
- .NET 9
- JWT Bearer Authentication
- Swagger / Swashbuckle
- HttpClientFactory
- xUnit
- Moq
- FluentAssertions

### Frontend

- Next.js 16 (App Router, compatible with 14+ requirement)
- TypeScript
- Tailwind CSS
- Axios
- date-fns
- react-datepicker
- Jest
- React Testing Library

## Backend Architecture Summary

The backend is organized with a simple layered structure:

- `Controllers`
- `Services`
- `Clients`
- `DTOs`
- `Authentication`
- `Configuration`
- `Extensions`
- `Middleware`
- `Tests` (in separate test project)

## Frontend Architecture Summary

The frontend is organized as:

- `app`
- `components`
- `features/holidays`
- `services`
- `hooks`
- `types`
- `utils`
- `tests`

## API Endpoints

- `POST /api/auth/login`
- `GET /api/holidays` (authorized)
- `GET /api/holidays/{date}` (authorized)
- `GET /health`

## Type Enrichment Strategy

BrasilAPI returns national holidays.  
To support UI filtering by both `national` and `municipal`, the backend applies a deterministic enrichment strategy:

1. Keep each source holiday as a `national` item.
2. Create a second synthetic item with:
   - same date
   - name suffix `"(Municipal Observance)"`
   - `type: "municipal"`
   - id suffix `-municipal`

Example:

```json
{
  "id": "2025-10-12-national",
  "name": "Our Lady of Aparecida",
  "date": "2025-10-12",
  "type": "national"
}
```

And synthetic counterpart:

```json
{
  "id": "2025-10-12-municipal",
  "name": "Our Lady of Aparecida (Municipal Observance)",
  "date": "2025-10-12",
  "type": "municipal"
}
```

## How to Run Backend

```bash
cd backend/HolidayChallenge.Api
dotnet restore
dotnet run
```

Backend URLs (Development profile):

- API: `http://localhost:{port}`
- Swagger: `http://localhost:{port}/swagger`
- Health: `http://localhost:{port}/health`

## Authentication Credentials

- Username: `admin`
- Password: `admin123`

## How to Obtain JWT Token

Use Swagger `POST /api/auth/login` or cURL:

```bash
curl -X POST http://localhost:{port}/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```

Response includes `token` and `expiresAtUtc`.

## How to Authorize in Swagger

1. Execute `POST /api/auth/login`
2. Copy the returned token
3. Click **Authorize** in Swagger
4. Enter: `Bearer <token>`
5. Call protected holiday endpoints

## How to Run Backend Tests

```bash
cd backend
dotnet test HolidayChallenge.slnx
```

## How to Run Frontend

```bash
cd frontend
npm install
# Windows PowerShell
Copy-Item .env.example .env.local
# or Unix/macOS
# cp .env.example .env.local
npm run dev
```

Frontend URL:

- `http://localhost:{port}`

The default `.env.example` points frontend requests to `http://localhost:{port}`.

## How to Run Frontend Tests

```bash
cd frontend
npm test
```

## Implemented UI Behaviors

- Reusable tab navigation
- Holiday tab with table-style rows
- Name search triggered by search button click
- Type filter (`national` / `municipal`)
- Date filter with `react-datepicker`
- Date sort control (ascending/descending)
- Total records indicator
- Loading, empty, and error states
