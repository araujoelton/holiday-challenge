import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HolidayDashboard } from "@/features/holidays/HolidayDashboard";
import { useHolidayData } from "@/hooks/useHolidayData";
import type { Holiday } from "@/types/holiday";

jest.mock("@/hooks/useHolidayData");

const mockedUseHolidayData = useHolidayData as jest.MockedFunction<
  typeof useHolidayData
>;

const sampleHolidays: Holiday[] = [
  {
    id: "2025-01-01-national",
    name: "Confraternization",
    date: "2025-01-01",
    type: "national",
  },
  {
    id: "2025-01-01-municipal",
    name: "Confraternization (Municipal Observance)",
    date: "2025-01-01",
    type: "municipal",
  },
  {
    id: "2025-12-25-national",
    name: "Christmas",
    date: "2025-12-25",
    type: "national",
  },
];

describe("HolidayDashboard", () => {
  beforeEach(() => {
    mockedUseHolidayData.mockReturnValue({
      holidays: sampleHolidays,
      isLoading: false,
      error: null,
      reload: jest.fn().mockResolvedValue(undefined),
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading state", () => {
    mockedUseHolidayData.mockReturnValue({
      holidays: [],
      isLoading: true,
      error: null,
      reload: jest.fn().mockResolvedValue(undefined),
    });

    render(<HolidayDashboard />);

    expect(screen.getByText("Carregando feriados...")).toBeInTheDocument();
  });

  it("shows empty state", () => {
    mockedUseHolidayData.mockReturnValue({
      holidays: [],
      isLoading: false,
      error: null,
      reload: jest.fn().mockResolvedValue(undefined),
    });

    render(<HolidayDashboard />);

    expect(screen.getByText("Nenhum feriado encontrado")).toBeInTheDocument();
  });

  it("shows error state and retry button", () => {
    mockedUseHolidayData.mockReturnValue({
      holidays: [],
      isLoading: false,
      error: "Service unavailable.",
      reload: jest.fn().mockResolvedValue(undefined),
    });

    render(<HolidayDashboard />);

    expect(screen.getByText("Ocorreu um erro")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Tentar novamente" })
    ).toBeInTheDocument();
  });

  it("changes result only when search button is clicked", async () => {
    const user = userEvent.setup();
    render(<HolidayDashboard />);

    expect(screen.getByText(/3 REGISTROS/i)).toBeInTheDocument();

    await user.type(
      screen.getByLabelText("Buscar feriados por nome"),
      "Christmas"
    );

    expect(screen.getByText(/3 REGISTROS/i)).toBeInTheDocument();

    await user.click(screen.getByLabelText("Buscar feriados"));

    expect(screen.getByText(/1 REGISTROS/i)).toBeInTheDocument();
    expect(screen.getByText("Christmas")).toBeInTheDocument();
  });

  it("filters holidays by type", async () => {
    const user = userEvent.setup();
    render(<HolidayDashboard />);

    await user.selectOptions(screen.getByLabelText("Filtrar por tipo"), "municipal");

    expect(screen.getByText(/1 REGISTROS/i)).toBeInTheDocument();
    expect(
      screen.getByText("Confraternization (Municipal Observance)")
    ).toBeInTheDocument();
  });

  it("renders tab navigation and placeholder content for non-holiday tabs", async () => {
    const user = userEvent.setup();
    render(<HolidayDashboard />);

    await user.click(screen.getByRole("tab", { name: "Tela B" }));

    expect(
      screen.getByText(
        "Esta tela e um placeholder para demonstrar a navegacao reutilizavel das abas."
      )
    ).toBeInTheDocument();
  });
});
