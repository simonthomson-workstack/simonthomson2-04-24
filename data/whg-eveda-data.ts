import {
  personas as nabPersonas,
  heatmapData as nabHeatmapData,
  type PersonaProfile,
  type HeatmapEntry,
} from "./nab-hpp-data";

export {
  riskColors,
  riskBgColors,
  profileRiskColors,
  metricCategories,
  metricLabels,
  metricUnits,
  heatmapMetricKeys,
  heatmapMindMetricKeys,
  heatmapMetricLabels,
  type PersonaProfile,
  type HeatmapEntry,
  type RiskBand,
} from "./nab-hpp-data";

export interface WhgPersonaMeta {
  name: string;
  role: string;
  practice: string;
  photo?: string;
}

export const whgPersonaMeta: Record<string, WhgPersonaMeta> = {
  P001: { name: "Henry Wilson", role: "Managing Partner", practice: "Executive", photo: "/assets/whg-henry-wilson.png" },
  P002: { name: "Eleanor Hammond", role: "Senior Partner", practice: "Corporate Advisory", photo: "/assets/whg-eleanor-hammond.png" },
  P003: { name: "Charlotte Whitfield", role: "Partner", practice: "Corporate Advisory", photo: "/assets/whg-charlotte-whitfield.png" },
  P004: { name: "William Pemberton", role: "Partner", practice: "M&A", photo: "/assets/whg-william-pemberton.png" },
  P005: { name: "Edward Ashcroft", role: "Practice Lead", practice: "Tax Advisory", photo: "/assets/whg-edward-ashcroft.png" },
  P006: { name: "Olivia Bennett", role: "Senior Associate", practice: "Corporate" },
  P007: { name: "Priya Raghavan", role: "Associate", practice: "Corporate" },
  P008: { name: "Oliver Hayes", role: "Associate", practice: "Disputes" },
  P009: { name: "Andrew Chen", role: "Senior Counsel", practice: "Banking & Finance" },
  P010: { name: "Benjamin Whitlock", role: "Partner", practice: "Banking & Finance" },
  P011: { name: "Rajan Mehta", role: "Associate", practice: "Corporate" },
  P012: { name: "Margaret Sinclair", role: "Partner", practice: "Private Wealth" },
  P013: { name: "Patrick O'Sullivan", role: "Partner", practice: "Litigation" },
  P014: { name: "Michael Caldwell", role: "Senior Associate", practice: "Litigation" },
  P015: { name: "Alexander Ferguson", role: "Practice Lead", practice: "Restructuring" },
  P016: { name: "Peter Caldwell", role: "Associate", practice: "Real Estate" },
  P017: { name: "Nathan Beaumont", role: "Partner", practice: "Real Estate" },
  P018: { name: "Rajiv Chandra", role: "Senior Manager", practice: "Knowledge & Research" },
  P019: { name: "Kate Ainsworth", role: "Senior Associate", practice: "Employment" },
  P020: { name: "Thomas Whitlock", role: "Associate", practice: "Banking & Finance" },
  P021: { name: "Marcus Faulkner", role: "Partner", practice: "Energy & Resources" },
  P022: { name: "Alexander Pemberton", role: "Senior Associate", practice: "M&A" },
  P023: { name: "Michael Harrington", role: "Partner", practice: "Insurance" },
  P024: { name: "Maria Costa", role: "Associate", practice: "Employment" },
  P025: { name: "Amanda Burnett", role: "Director", practice: "People & Culture" },
  P026: { name: "Robert Hennessy", role: "Senior Counsel", practice: "Litigation" },
  P027: { name: "Jessica Whitmore", role: "Associate", practice: "Private Wealth" },
  P028: { name: "Emily Scott-Browne", role: "Senior Manager", practice: "Operations" },
  P029: { name: "Joshua Holloway", role: "Graduate", practice: "Corporate" },
  P030: { name: "Michael Parkinson", role: "Senior Associate", practice: "Tax Advisory" },
  P031: { name: "Ryan Whitmore", role: "Partner", practice: "Technology & IP" },
  P032: { name: "Maria Velasquez", role: "Associate", practice: "Corporate" },
  P033: { name: "Isabella Bartlett", role: "Senior Associate", practice: "Real Estate" },
  P034: { name: "Elena Nash", role: "Practice Lead", practice: "Pro Bono" },
  P035: { name: "Lily Wainwright", role: "Director", practice: "Business Development" },
  P036: { name: "Rachel Pemberton", role: "Senior Associate", practice: "Insurance" },
  P037: { name: "Alistair Khanna", role: "Senior Partner", practice: "Disputes" },
  P038: { name: "Matthew Tindall", role: "Associate", practice: "Litigation" },
  P039: { name: "Aisha Mansour", role: "Associate", practice: "Corporate" },
  P040: { name: "Yuki Tanaka", role: "Senior Associate", practice: "Technology & IP" },
  P041: { name: "Liam Bancroft", role: "Partner", practice: "Construction" },
  P042: { name: "Joshua Carmichael", role: "Partner", practice: "Tax Advisory" },
  P043: { name: "Thomas Harland", role: "Senior Associate", practice: "Banking & Finance" },
  P044: { name: "Liam Norwood", role: "Graduate", practice: "Disputes" },
  P045: { name: "Sophie Kingston", role: "Partner", practice: "Funds & Investment" },
  P046: { name: "Wei Tan", role: "Senior Associate", practice: "Corporate" },
  P047: { name: "Elena Khanna", role: "Senior Manager", practice: "Risk & Compliance" },
  P048: { name: "Catherine Clarke", role: "Of Counsel", practice: "Private Wealth" },
  P049: { name: "Lauren Robertson", role: "Director", practice: "Finance" },
  P050: { name: "Matthew Hillyer", role: "Partner", practice: "Competition" },
};

function applyMeta<T extends { id: string; name: string }>(rows: T[]): T[] {
  return rows.map((row) => {
    const meta = whgPersonaMeta[row.id];
    return meta ? { ...row, name: meta.name } : row;
  });
}

export const personas: PersonaProfile[] = applyMeta(nabPersonas);
export const heatmapData: HeatmapEntry[] = applyMeta(nabHeatmapData);

export function getWhgRole(id: string): string {
  return whgPersonaMeta[id]?.role ?? "";
}

export function getWhgPractice(id: string): string {
  return whgPersonaMeta[id]?.practice ?? "";
}

export function getWhgPhoto(id: string): string | undefined {
  return whgPersonaMeta[id]?.photo;
}
