"use client";
import { useBrowserYearMonth } from "./browser";

// Dates are stored as "YYYY-MM". An end of null means "Present".

function parse(ym: string): { year: number; month: number } {
  const [y, m] = ym.split("-").map(Number);
  return { year: y, month: m };
}

/** Months between two year-month values, counted inclusively (Jul 2025 to Jul 2025 = 1). */
export function monthsBetween(start: string, end: string): number {
  const s = parse(start);
  const e = parse(end);
  return (e.year - s.year) * 12 + (e.month - s.month) + 1;
}

/** The current year-month in the visitor's browser, e.g. "2026-12". */
export function currentYearMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/**
 * Total months actually worked across roles. Gaps between jobs are not counted and
 * overlapping months (e.g. a job change in the same month) are counted once.
 * An end of null means "through the current month" (nowYm).
 */
export function monthsWorked(periods: { start: string; end: string | null }[], nowYm: string): number {
  const index = (ym: string) => {
    const { year, month } = parse(ym);
    return year * 12 + month;
  };
  const counted = new Set<number>();
  for (const { start, end } of periods) {
    for (let m = index(start); m <= index(end ?? nowYm); m++) counted.add(m);
  }
  return counted.size;
}

/** Formats a month count as "Xy Ym", dropping a zero part ("1y", "8m", "1y 5m"). */
export function formatTenure(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y > 0) parts.push(`${y}y`);
  if (m > 0) parts.push(`${m}m`);
  return parts.join(" ") || "0m";
}

/**
 * Months for a role. Past roles (end given) are fixed and computed immediately.
 * Current roles (end = null) are computed in the browser from today's date, so the value
 * is never frozen at build time. Returns null until the browser value is ready.
 */
export function useMonths(start: string, end: string | null): number | null {
  const now = useBrowserYearMonth();
  const stop = end ?? now;
  return stop === null ? null : monthsBetween(start, stop);
}
