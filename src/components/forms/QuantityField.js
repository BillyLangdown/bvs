"use client";

import { useState } from "react";
import { parseQuantity } from "@/lib/quantity";

const inputClass =
  "h-11 w-full border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#297858] focus:ring-1 focus:ring-[#297858] transition-colors";

const labelClass =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-slate-500";

const BLOCKED_KEYS = ["e", "E", "+", "-", "."];

export function QuantityField({ value, onChange, id = "quantity" }) {
  const [touched, setTouched] = useState(false);
  const invalid = touched && parseQuantity(value) === null;

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        Quantity <span className="text-red-500">*</span>
      </label>
      <input
        id={id}
        className={`${inputClass}${invalid ? " border-red-500" : ""}`}
        type="number"
        inputMode="numeric"
        min="1"
        step="1"
        placeholder="e.g. 2"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        onKeyDown={(e) => {
          if (BLOCKED_KEYS.includes(e.key)) e.preventDefault();
        }}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        required
      />
      {invalid && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">
          Enter a whole number of 1 or more.
        </p>
      )}
    </div>
  );
}
