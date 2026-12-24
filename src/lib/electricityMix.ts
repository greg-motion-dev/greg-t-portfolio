import { cacheLife } from "next/cache";
import {
  electricityGroups,
  electricityRegions,
  electricityTotalCode,
  type AccentColor,
  type ElectricityIconName,
  type ElectricityGroupConfig,
  type ElectricityRegion,
} from "@/constants";

const datasetUrl = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_cb_pem";
const recentMonths = 6;
const attempts = 2;
const timeoutMs = 6000;
const minute = 60;
const day = 24 * 60 * minute;

export interface ElectricityRow {
  readonly label: string;
  readonly percent: number;
}

export interface ElectricityGroup extends ElectricityRow {
  readonly accent: AccentColor;
  readonly icon: ElectricityIconName;
  readonly rows: readonly ElectricityRow[];
}

export interface RegionMix {
  readonly geo: string;
  readonly label: string;
  readonly month: string;
  readonly groups: readonly ElectricityGroup[];
}

export interface ElectricityMix {
  readonly fetchedAt: number;
  readonly regions: readonly RegionMix[];
}

type ReadAmount = (code: string) => number | undefined;

interface Dataset {
  readonly months: readonly string[];
  readonly read: (geo: string, month: string, code: string) => number | undefined;
}

class EurostatError extends Error {
  readonly retryAfterSeconds: number;

  constructor(message: string, retryAfterSeconds = 0) {
    super(message);
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

function parseRetryAfter(value: string | null): number {
  if (value === null) return 0;
  const seconds = Number(value);
  const delay = Number.isFinite(seconds) ? seconds : (Date.parse(value) - Date.now()) / 1000;
  return Number.isFinite(delay) ? Math.min(Math.max(Math.ceil(delay), 0), day) : 0;
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null;
}

function recordAt(source: unknown, ...path: readonly string[]): Readonly<Record<string, unknown>> {
  const value = path.reduce<unknown>((current, key) => (isRecord(current) ? current[key] : undefined), source);
  if (!isRecord(value)) throw new EurostatError(`Eurostat sent no ${path.join(".")}`);
  return value;
}

function parseDataset(body: unknown): Dataset {
  const values = recordAt(body, "value");
  const ids = Object.values(recordAt(body, "id"));
  const sizes = Object.values(recordAt(body, "size"));
  const positions = ids.map((id) => recordAt(body, "dimension", String(id), "category", "index"));
  const read = (geo: string, month: string, code: string): number | undefined => {
    const wanted: Readonly<Record<string, string>> = { geo, time: month, siec: code };
    let index = 0;
    for (const [axis, id] of ids.entries()) {
      const category = wanted[String(id)];
      const position = category === undefined ? 0 : positions[axis]?.[category];
      if (typeof position !== "number") return undefined;
      index = index * Number(sizes[axis]) + position;
    }
    const value = values[String(index)];
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
  };
  const months = Object.keys(recordAt(body, "dimension", "time", "category", "index")).sort().reverse();
  return { months, read };
}

async function fetchDataset(): Promise<Dataset> {
  const codes = electricityGroups.flatMap(({ totalCode, fuels }) => [
    ...(totalCode ? [totalCode] : []),
    ...fuels.flatMap((fuel) => fuel.codes),
  ]);
  const query = new URLSearchParams([
    ["format", "JSON"],
    ["lang", "EN"],
    ["unit", "GWH"],
    ["lastTimePeriod", String(recentMonths)],
    ...[electricityTotalCode, ...codes].map((code) => ["siec", code]),
    ...electricityRegions.map(({ geo }) => ["geo", geo]),
  ]);
  const response = await fetch(`${datasetUrl}?${query}`, { cache: "no-store", signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) {
    throw new EurostatError(`Eurostat answered ${response.status}`, parseRetryAfter(response.headers.get("Retry-After")));
  }
  return parseDataset(await response.json());
}

async function fetchWithRetry(): Promise<Dataset> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await fetchDataset();
    } catch (error) {
      const toldToWait = error instanceof EurostatError && error.retryAfterSeconds > 0;
      if (attempt === attempts || toldToWait) throw error;
    }
  }
}

function groupOf(config: ElectricityGroupConfig, amount: number, total: number, read: ReadAmount): ElectricityGroup {
  const percentOf = (value: number): number => (Math.max(value, 0) / total) * 100;
  const known = config.fuels.map(({ codes, label }) => ({
    label,
    amount: codes.reduce((sum, code) => sum + (read(code) ?? 0), 0),
  }));
  const remainder = known.reduce((rest, fuel) => rest - fuel.amount, amount);
  return {
    label: config.label,
    accent: config.accent,
    icon: config.icon,
    percent: percentOf(amount),
    rows: [
      ...known.map((fuel) => ({ label: fuel.label, percent: percentOf(fuel.amount) })),
      { label: config.remainderLabel, percent: percentOf(remainder) },
    ],
  };
}

function regionMixOf({ geo, label }: ElectricityRegion, dataset: Dataset): RegionMix | null {
  for (const month of dataset.months) {
    const read: ReadAmount = (code) => dataset.read(geo, month, code);
    const total = read(electricityTotalCode);
    const known = electricityGroups.map(({ totalCode }) => (totalCode ? read(totalCode) : 0));
    if (total === undefined || total <= 0 || known.includes(undefined)) continue;
    const rest = known.reduce<number>((left, amount) => left - (amount ?? 0), total);
    return {
      geo,
      label,
      month,
      groups: electricityGroups.map((config, index) =>
        groupOf(config, config.totalCode ? (known[index] ?? 0) : rest, total, read),
      ),
    };
  }
  return null;
}

export async function getElectricityMix(): Promise<ElectricityMix | null> {
  "use cache";
  try {
    const dataset = await fetchWithRetry();
    const regions = electricityRegions.flatMap((region) => regionMixOf(region, dataset) ?? []);
    if (regions.length === 0) throw new EurostatError("Eurostat sent no usable months");
    cacheLife({ stale: 5 * minute, revalidate: day, expire: 7 * day });
    return { fetchedAt: Date.now(), regions };
  } catch (error) {
    console.warn("Electricity mix unavailable:", error instanceof Error ? error.message : "unknown error");
    const revalidate = Math.max(15 * minute, error instanceof EurostatError ? error.retryAfterSeconds : 0);
    cacheLife({ stale: 5 * minute, revalidate, expire: revalidate * 2 });
    return null;
  }
}
