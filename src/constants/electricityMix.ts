import type { AccentColor } from "./projects";

export interface ElectricityRegion {
  readonly geo: string;
  readonly label: string;
}

export interface ElectricityFuel {
  readonly codes: readonly string[];
  readonly label: string;
}

export type ElectricityIconName = "leaf" | "flame" | "atom";

export interface ElectricityGroupConfig {
  readonly icon: ElectricityIconName;
  readonly label: string;
  readonly accent: AccentColor;
  readonly totalCode?: string;
  readonly fuels: readonly ElectricityFuel[];
  readonly remainderLabel: string;
}

export interface ElectricityContent {
  readonly buttonLabel: string;
  readonly summaryTemplate: string;
  readonly panelTitle: string;
  readonly regionLabel: string;
  readonly note: string;
  readonly creditLead: string;
  readonly credit: { readonly label: string; readonly href: string };
  readonly accessedTemplate: string;
}

export const electricityTotalCode = "TOTAL";

export const electricityGroups: readonly ElectricityGroupConfig[] = [
  {
    icon: "leaf",
    label: "Renewable",
    accent: "teal",
    totalCode: "RA000",
    fuels: [
      { codes: ["RA300"], label: "Wind" },
      { codes: ["RA400"], label: "Solar" },
      { codes: ["RA110", "RA120"], label: "Hydropower" },
      { codes: ["CF_R"], label: "Bioenergy" },
    ],
    remainderLabel: "Geothermal and other",
  },
  {
    icon: "flame",
    label: "Fossil",
    accent: "pink",
    totalCode: "FE",
    fuels: [
      { codes: ["G3000"], label: "Natural gas" },
      { codes: ["C0000"], label: "Coal" },
      { codes: ["O4000XBIO"], label: "Oil" },
    ],
    remainderLabel: "Other fossil",
  },
  {
    icon: "atom",
    label: "Nuclear & other",
    accent: "yellow",
    fuels: [
      { codes: ["N9000"], label: "Nuclear" },
      { codes: ["RA130"], label: "Pumped storage" },
    ],
    remainderLabel: "Other",
  },
];

export const electricityRegions: readonly ElectricityRegion[] = [
  { geo: "EU27_2020", label: "European Union" },
  { geo: "AT", label: "Austria" },
  { geo: "BE", label: "Belgium" },
  { geo: "BG", label: "Bulgaria" },
  { geo: "HR", label: "Croatia" },
  { geo: "CY", label: "Cyprus" },
  { geo: "CZ", label: "Czechia" },
  { geo: "DK", label: "Denmark" },
  { geo: "EE", label: "Estonia" },
  { geo: "FI", label: "Finland" },
  { geo: "FR", label: "France" },
  { geo: "DE", label: "Germany" },
  { geo: "EL", label: "Greece" },
  { geo: "HU", label: "Hungary" },
  { geo: "IS", label: "Iceland" },
  { geo: "IE", label: "Ireland" },
  { geo: "IT", label: "Italy" },
  { geo: "LV", label: "Latvia" },
  { geo: "LT", label: "Lithuania" },
  { geo: "LU", label: "Luxembourg" },
  { geo: "MT", label: "Malta" },
  { geo: "NL", label: "Netherlands" },
  { geo: "NO", label: "Norway" },
  { geo: "PL", label: "Poland" },
  { geo: "PT", label: "Portugal" },
  { geo: "RO", label: "Romania" },
  { geo: "SK", label: "Slovakia" },
  { geo: "SI", label: "Slovenia" },
  { geo: "ES", label: "Spain" },
  { geo: "SE", label: "Sweden" },
];

export const electricityContent: ElectricityContent = {
  buttonLabel: "Europe’s power mix",
  summaryTemplate: "{region}, {month}: {share}% renewable",
  panelTitle: "Where the electricity came from",
  regionLabel: "Country",
  note: "Shares of net electricity generation, calculated from monthly figures.",
  creditLead: "Source:",
  credit: { label: "Eurostat, nrg_cb_pem", href: "https://doi.org/10.2908/NRG_CB_PEM" },
  accessedTemplate: "accessed {date}",
};
