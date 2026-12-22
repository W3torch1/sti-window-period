export interface StiTest { name: string; infection: string; sample: string; earliest_days: number | null; conclusive_days: number | null; typical_turnaround: string; source: string; }
export type Status = 'too_early' | 'early_window' | 'conclusive' | 'not_date_based';
export interface TestDates { test: string; name: string; earliest: string | null; conclusive: string | null; status: Status; daysSinceExposure: number; source: string; disclaimer: string; }
export const TESTS: Readonly<Record<string, StiTest>>;
export function listTests(): string[];
export function getTest(id: string): StiTest | undefined;
export function testDates(testId: string, exposureDate: Date | string, opts?: { today?: Date | string }): TestDates;
export function allTestDates(exposureDate: Date | string, opts?: { today?: Date | string }): TestDates[];
export function pepWindow(exposureDate: Date | string, opts?: { now?: Date | string }): { deadline: string; hoursLeft: number; withinWindow: boolean; info: string };
