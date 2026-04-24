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
  P006: { name: "Olivia Bennett", role: "Senior Associate", practice: "Corporate", photo: "/assets/whg-olivia-bennett.png" },
  P007: { name: "Priya Raghavan", role: "Associate", practice: "Corporate", photo: "/assets/whg-priya-raghavan.png" },
  P008: { name: "Oliver Hayes", role: "Associate", practice: "Disputes", photo: "/assets/whg-oliver-hayes.png" },
  P009: { name: "Andrew Chen", role: "Senior Counsel", practice: "Banking & Finance", photo: "/assets/whg-andrew-chen.png" },
  P010: { name: "Benjamin Whitlock", role: "Partner", practice: "Banking & Finance", photo: "/assets/whg-benjamin-whitlock.png" },
  P011: { name: "Rajan Mehta", role: "Associate", practice: "Corporate", photo: "/assets/whg-rajan-mehta.png" },
  P012: { name: "Margaret Sinclair", role: "Partner", practice: "Private Wealth", photo: "/assets/whg-margaret-sinclair.png" },
  P013: { name: "Patrick O'Sullivan", role: "Partner", practice: "Litigation", photo: "/assets/whg-patrick-osullivan.png" },
  P014: { name: "Michael Caldwell", role: "Senior Associate", practice: "Litigation", photo: "/assets/whg-michael-caldwell.png" },
  P015: { name: "Alexander Ferguson", role: "Practice Lead", practice: "Restructuring", photo: "/assets/whg-alexander-ferguson.png" },
  P016: { name: "Peter Caldwell", role: "Associate", practice: "Real Estate", photo: "/assets/whg-peter-caldwell.png" },
  P017: { name: "Nathan Beaumont", role: "Partner", practice: "Real Estate", photo: "/assets/whg-nathan-beaumont.png" },
  P018: { name: "Rajiv Chandra", role: "Senior Manager", practice: "Knowledge & Research", photo: "/assets/whg-rajiv-chandra.png" },
  P019: { name: "Kate Ainsworth", role: "Senior Associate", practice: "Employment", photo: "/assets/whg-kate-ainsworth.png" },
  P020: { name: "Thomas Whitlock", role: "Associate", practice: "Banking & Finance", photo: "/assets/whg-thomas-whitlock.png" },
  P021: { name: "Marcus Faulkner", role: "Partner", practice: "Energy & Resources", photo: "/assets/whg-marcus-faulkner.png" },
  P022: { name: "Alexander Pemberton", role: "Senior Associate", practice: "M&A", photo: "/assets/whg-alexander-pemberton.png" },
  P023: { name: "Michael Harrington", role: "Partner", practice: "Insurance", photo: "/assets/whg-michael-harrington.png" },
  P024: { name: "Maria Costa", role: "Associate", practice: "Employment", photo: "/assets/whg-maria-costa.png" },
  P025: { name: "Amanda Burnett", role: "Director", practice: "People & Culture", photo: "/assets/whg-amanda-burnett.png" },
  P026: { name: "Robert Hennessy", role: "Senior Counsel", practice: "Litigation", photo: "/assets/whg-robert-hennessy.png" },
  P027: { name: "Jessica Whitmore", role: "Associate", practice: "Private Wealth", photo: "/assets/whg-jessica-whitmore.png" },
  P028: { name: "Emily Scott-Browne", role: "Senior Manager", practice: "Operations", photo: "/assets/whg-emily-scott-browne.png" },
  P029: { name: "Joshua Holloway", role: "Graduate", practice: "Corporate", photo: "/assets/whg-joshua-holloway.png" },
  P030: { name: "Michael Parkinson", role: "Senior Associate", practice: "Tax Advisory", photo: "/assets/whg-michael-parkinson.png" },
  P031: { name: "Ryan Whitmore", role: "Partner", practice: "Technology & IP", photo: "/assets/whg-ryan-whitmore.png" },
  P032: { name: "Maria Velasquez", role: "Associate", practice: "Corporate", photo: "/assets/whg-maria-velasquez.png" },
  P033: { name: "Isabella Bartlett", role: "Senior Associate", practice: "Real Estate", photo: "/assets/whg-isabella-bartlett.png" },
  P034: { name: "Elena Nash", role: "Practice Lead", practice: "Pro Bono", photo: "/assets/whg-elena-nash.png" },
  P035: { name: "Lily Wainwright", role: "Director", practice: "Business Development", photo: "/assets/whg-lily-wainwright.png" },
  P036: { name: "Rachel Pemberton", role: "Senior Associate", practice: "Insurance", photo: "/assets/whg-rachel-pemberton.png" },
  P037: { name: "Alistair Khanna", role: "Senior Partner", practice: "Disputes", photo: "/assets/whg-alistair-khanna.png" },
  P038: { name: "Matthew Tindall", role: "Associate", practice: "Litigation", photo: "/assets/whg-matthew-tindall.png" },
  P039: { name: "Aisha Mansour", role: "Associate", practice: "Corporate", photo: "/assets/whg-aisha-mansour.png" },
  P040: { name: "Yuki Tanaka", role: "Senior Associate", practice: "Technology & IP", photo: "/assets/whg-yuki-tanaka.png" },
  P041: { name: "Liam Bancroft", role: "Partner", practice: "Construction", photo: "/assets/whg-liam-bancroft.png" },
  P042: { name: "Joshua Carmichael", role: "Partner", practice: "Tax Advisory", photo: "/assets/whg-joshua-carmichael.png" },
  P043: { name: "Thomas Harland", role: "Senior Associate", practice: "Banking & Finance", photo: "/assets/whg-thomas-harland.png" },
  P044: { name: "Liam Norwood", role: "Graduate", practice: "Disputes", photo: "/assets/whg-liam-norwood.png" },
  P045: { name: "Sophie Kingston", role: "Partner", practice: "Funds & Investment", photo: "/assets/whg-sophie-kingston.png" },
  P046: { name: "Wei Tan", role: "Senior Associate", practice: "Corporate", photo: "/assets/whg-wei-tan.png" },
  P047: { name: "Elena Khanna", role: "Senior Manager", practice: "Risk & Compliance", photo: "/assets/whg-elena-khanna.png" },
  P048: { name: "Catherine Clarke", role: "Of Counsel", practice: "Private Wealth", photo: "/assets/whg-catherine-clarke.png" },
  P049: { name: "Lauren Robertson", role: "Director", practice: "Finance", photo: "/assets/whg-lauren-robertson.png" },
  P050: { name: "Matthew Hillyer", role: "Partner", practice: "Competition", photo: "/assets/whg-matthew-hillyer.png" },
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
