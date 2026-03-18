"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DateFilter } from "@/components/DateFilter";
import { HolidayList } from "@/components/HolidayList";
import { Tabs } from "@/components/Tabs";
import { HOLIDAY_TABS } from "@/features/holidays/constants";
import { useHolidayData } from "@/hooks/useHolidayData";
import type { HolidayType, SortOrder } from "@/types/holiday";
import { applyHolidayFilters } from "@/utils/holidayFilters";

const typeFilterOptions = [
  { value: "all", label: "Tipo" },
  { value: "national", label: "Nacional" },
  { value: "municipal", label: "Municipal" },
];

export const HolidayDashboard = () => {
  const [activeTabId, setActiveTabId] = useState("holidays");
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearchTerm, setAppliedSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<HolidayType | "all">("all");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const sortMenuRef = useRef<HTMLDivElement | null>(null);

  const { holidays, isLoading, error, reload } = useHolidayData(selectedDate);

  const filteredHolidays = useMemo(
    () =>
      applyHolidayFilters(holidays, {
        appliedSearchTerm,
        selectedType,
        selectedDate,
        sortOrder,
      }),
    [appliedSearchTerm, holidays, selectedDate, selectedType, sortOrder]
  );

  const activeTab = HOLIDAY_TABS.find((tab) => tab.id === activeTabId);

  const handleSearch = () => {
    setAppliedSearchTerm(searchInput);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sortMenuRef.current &&
        !sortMenuRef.current.contains(event.target as Node)
      ) {
        setIsSortMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <main className="min-h-screen bg-white px-4 py-8 text-[#24324a] md:px-10">
      <section className="mx-auto max-w-7xl border border-[#e5e8f0] bg-transparent p-6 md:p-10">
        <h1 className="text-xl font-extrabold tracking-[0.12em] text-[#4b5b78]">
          MEUS FERIADOS
        </h1>

        <div className="mt-7">
          <Tabs
            tabs={HOLIDAY_TABS}
            activeTabId={activeTabId}
            onTabChange={setActiveTabId}
          />
        </div>

        {activeTabId !== "holidays" ? (
          <section
            id={`panel-${activeTabId}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTabId}`}
            className="mt-8 rounded-2xl border border-dashed border-[#ccd3e2] bg-white p-10"
          >
            <h2 className="text-lg font-bold text-[#2e3d5b]">{activeTab?.label}</h2>
            <p className="mt-2 text-sm text-[#697791]">
              Esta tela e um placeholder para demonstrar a navegacao reutilizavel
              das abas.
            </p>
          </section>
        ) : (
          <section
            id="panel-holidays"
            role="tabpanel"
            aria-labelledby="tab-holidays"
            className="mt-8"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <input
                  aria-label="Buscar feriados por nome"
                  className="h-11 w-full rounded-none border-0 border-b border-[#d9dde5] bg-transparent px-1 text-sm text-[#24324a] placeholder:text-[#9aa4b6] focus:border-[#8893a8] focus:outline-none xl:flex-1"
                  placeholder="Busque por nome"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                />

                <div className="inline-flex shrink-0 items-center gap-4 whitespace-nowrap">
                  <button
                    type="button"
                    aria-label="Buscar feriados"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#111cad] text-white shadow-sm transition hover:bg-[#0f1791]"
                    onClick={handleSearch}
                  >
                    <i aria-hidden="true" className="bi bi-search text-base leading-none" />
                  </button>
                  <p className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.12em] leading-none text-[#4d5d79]">
                    {filteredHolidays.length} REGISTROS
                  </p>
                  <div ref={sortMenuRef} className="relative">
                    <button
                      type="button"
                      aria-label="Ordenar feriados por data"
                      aria-haspopup="menu"
                      aria-expanded={isSortMenuOpen}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#4d5d79]"
                      onClick={() => setIsSortMenuOpen((open) => !open)}
                    >
                      Ordenar por
                      <i
                        aria-hidden="true"
                        className={`bi bi-chevron-down inline-block text-xs leading-none transition-transform ${
                          isSortMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isSortMenuOpen ? (
                      <div
                        role="menu"
                        className="absolute right-0 z-20 mt-2 min-w-44 rounded-xl border border-[#d9dde5] bg-white p-1 shadow-sm"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
                            sortOrder === "asc"
                              ? "bg-[#edf0f8] font-semibold text-[#24324a]"
                              : "text-[#4d5d79] hover:bg-[#f5f6fb]"
                          }`}
                          onClick={() => {
                            setSortOrder("asc");
                            setIsSortMenuOpen(false);
                          }}
                        >
                          Data crescente
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
                            sortOrder === "desc"
                              ? "bg-[#edf0f8] font-semibold text-[#24324a]"
                              : "text-[#4d5d79] hover:bg-[#f5f6fb]"
                          }`}
                          onClick={() => {
                            setSortOrder("desc");
                            setIsSortMenuOpen(false);
                          }}
                        >
                          Data decrescente
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <select
                    aria-label="Filtrar por tipo"
                    value={selectedType}
                    onChange={(event) =>
                      setSelectedType(event.target.value as HolidayType | "all")
                    }
                    className="h-11 min-w-40 appearance-none rounded-full border border-[#2f3c4f] bg-white pl-4 pr-9 text-center text-sm font-semibold text-[#24324a] focus:border-[#8893a8] focus:outline-none"
                    style={{ textAlignLast: "center" }}
                  >
                    {typeFilterOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <i
                    aria-hidden="true"
                    className="bi bi-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs leading-none text-[#24324a]"
                  />
                </div>
                <DateFilter selectedDate={selectedDate} onChange={setSelectedDate} />
              </div>
            </div>

            <div className="mt-6">
              {isLoading ? (
                <div className="rounded-2xl border border-[#d9dde5] bg-white p-10 text-center">
                  <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[#d8deea] border-t-[#111cad]" />
                  <p className="text-sm font-semibold text-[#4d5d79]">
                    Carregando feriados...
                  </p>
                </div>
              ) : error ? (
                <div className="rounded-2xl border border-[#f3c0c0] bg-[#fff7f7] p-10 text-center">
                  <h3 className="text-lg font-bold text-[#8a2b2b]">
                    Ocorreu um erro
                  </h3>
                  <p className="mt-2 text-sm text-[#a84545]">{error}</p>
                  <button
                    type="button"
                    className="mt-5 rounded-full bg-[#111cad] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0f1791]"
                    onClick={() => void reload()}
                  >
                    Tentar novamente
                  </button>
                </div>
              ) : filteredHolidays.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#cfd5e3] bg-white p-12 text-center">
                  <h3 className="text-lg font-bold text-[#2a3953]">
                    Nenhum feriado encontrado
                  </h3>
                  <p className="mt-2 text-sm text-[#66748e]">
                    Ajuste os filtros e tente novamente.
                  </p>
                </div>
              ) : (
                <HolidayList holidays={filteredHolidays} />
              )}
            </div>
          </section>
        )}
      </section>
    </main>
  );
};
