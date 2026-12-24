"use client";

import { useId, type ChangeEvent } from "react";

export interface InspectSliderProps {
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly unit?: string;
  readonly disabled?: boolean;
  readonly note?: string;
  readonly onChange: (value: number) => void;
}

export default function InspectSlider({ label, value, min, max, step, unit = "", disabled, note, onChange }: InspectSliderProps) {
  const id = useId();
  const noteId = `${id}-note`;

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    onChange(event.currentTarget.valueAsNumber);
  };

  return (
    <div>
      <div className="flex justify-between gap-3">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="text-ink">{`${value}${unit}`}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={`${value}${unit}`}
        aria-describedby={note ? noteId : undefined}
        onChange={handleChange}
        className="focus-ring mt-1 h-6 w-full cursor-pointer accent-ink disabled:cursor-not-allowed disabled:opacity-40"
      />
      {note ? <p id={noteId}>{note}</p> : null}
    </div>
  );
}
