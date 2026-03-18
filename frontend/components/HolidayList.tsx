import type { Holiday } from "@/types/holiday";
import { formatHolidayDate } from "@/utils/date";

interface HolidayListProps {
  holidays: Holiday[];
}

const badgeStyles: Record<Holiday["type"], string> = {
  national: "bg-[#c4f000] text-[#1e2a15]",
  municipal: "bg-[#ffe44d] text-[#3d3100]",
};

const badgeLabels: Record<Holiday["type"], string> = {
  national: "Nacional",
  municipal: "Municipal",
};

export const HolidayList = ({ holidays }: HolidayListProps) => (
  <div className="overflow-visible rounded-none">
    <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] gap-4 rounded-none border-b border-[#e6e8ef] px-4 py-4 text-sm font-bold text-[#5b6b84] md:px-6">
      <span>Nome</span>
      <span>Data</span>
      <span>Tipo</span>
      <span className="justify-self-end" />
    </div>

    {holidays.map((holiday) => (
      <div
        key={holiday.id}
        className="grid grid-cols-[1.5fr_1fr_1fr_auto] items-center gap-4 border-b border-[#e6e8ef] px-4 py-6 last:border-b-0 md:px-6"
      >
        <p className="font-semibold text-[#4d5d79]">{holiday.name}</p>
        <p className="text-[#23324d]">{formatHolidayDate(holiday.date)}</p>
        <span
          className={`inline-flex w-fit justify-self-start items-center whitespace-nowrap rounded-full px-1.5 py-1 text-xs font-medium leading-none ${badgeStyles[holiday.type]}`}
        >
          {badgeLabels[holiday.type]}
        </span>
        <button
          type="button"
          aria-label={`Abrir ${holiday.name}`}
          className="justify-self-end text-xl text-[#94a0b5] transition hover:text-[#4d5d79]"
        >
          &#8250;
        </button>
      </div>
    ))}
  </div>
);
