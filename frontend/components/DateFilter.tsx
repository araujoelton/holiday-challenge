"use client";

import { forwardRef } from "react";
import DatePicker from "react-datepicker";

interface DateFilterProps {
  selectedDate: Date | null;
  onChange: (date: Date | null) => void;
}

interface DateFilterTriggerProps {
  value?: string;
  onClick?: () => void;
}

const DateFilterTrigger = forwardRef<HTMLButtonElement, DateFilterTriggerProps>(
  ({ value, onClick }, ref) => (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className="relative inline-flex h-11 min-w-48 items-center justify-center rounded-full bg-[#d9dde2] px-4 text-sm font-semibold text-[#24324a] transition hover:bg-[#d0d5dc] focus:outline-none"
    >
      <span className="w-full text-center">{value || "Data do Feriado"}</span>
      <i
        aria-hidden="true"
        className="bi bi-chevron-down pointer-events-none absolute right-4 text-xs leading-none"
      />
    </button>
  )
);

DateFilterTrigger.displayName = "DateFilterTrigger";

export const DateFilter = ({ selectedDate, onChange }: DateFilterProps) => (
  <DatePicker
    selected={selectedDate}
    onChange={(date: Date | null) => onChange(date)}
    dateFormat="dd/MM/yyyy"
    customInput={<DateFilterTrigger />}
    popperPlacement="bottom-start"
  />
);
