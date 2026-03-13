/**
 * Mock data for CRMLite UI — aligned to Epic A (queue, pipeline) and Epic B (detail panels).
 * Replace with API calls keyed to logged-in Sales Rep.
 */

export type PipelineStage =
  | "contact"
  | "lead"
  | "qualified_lead"
  | "referred_to_lcd";

export interface LcdActivityEntry {
  by: string;
  date: string;
  note: string;
}

export interface Community {
  id: string;
  name: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
}

export interface ContactRecord {
  id: string;
  name: string;
  email: string;
  company?: string;
  stage: PipelineStage;
  assignedAt: string;
  source?: string;
  communityHistory?: string[];
  eventHistory?: { name: string; date: string; attended: boolean }[];
  emailHistory?: { subject: string; date: string }[];
  websiteActivity?: { page: string; date: string }[];
  bookstorePurchases?: { item: string; date: string; amount: string }[];
  childrenAges?: string;
  address?: string;
  /** When referred_to_lcd: activity logged by LCD (C4) */
  lcdActivity?: LcdActivityEntry[];
  /** C5: true only for qualified LCD candidate records */
  isLcdCandidate?: boolean;
  /** When referred_to_lcd: which LCD was assigned */
  referredToLcdId?: string;
}

export const MOCK_LCDS = [
  { id: "lcd1", name: "Jane Smith (Central)" },
  { id: "lcd2", name: "Mike Johnson (North)" },
  { id: "lcd3", name: "Lisa Brown (South)" },
] as const;

export const MOCK_COMMUNITIES: Community[] = [
  {
    id: "comm1",
    name: "Central Classical Community",
    city: "Anytown",
    state: "ST",
    lat: 35.0,
    lng: -80.0,
  },
  {
    id: "comm2",
    name: "Northside Classical Community",
    city: "Northville",
    state: "ST",
    lat: 35.5,
    lng: -80.2,
  },
  {
    id: "comm3",
    name: "Lakeside Classical Community",
    city: "Lakeside",
    state: "ST",
    lat: 34.8,
    lng: -79.8,
  },
  {
    id: "comm4",
    name: "Westfield Classical Community",
    city: "Westfield",
    state: "ST",
    lat: 35.2,
    lng: -80.6,
  },
] ;

export const PIPELINE_STAGES: { id: PipelineStage; label: string }[] = [
  { id: "contact", label: "Contact" },
  { id: "lead", label: "Lead" },
  { id: "qualified_lead", label: "Qualified Lead" },
  { id: "referred_to_lcd", label: "Referred to LCD" },
];

export const MOCK_CONTACTS: ContactRecord[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@example.com",
    company: "Mitchell Family",
    stage: "qualified_lead",
    assignedAt: "2026-02-20",
    source: "Website inquiry — Feb 2026",
    communityHistory: ["None"],
    eventHistory: [
      { name: "Open House — North Region", date: "2026-02-15", attended: true },
    ],
    emailHistory: [
      { subject: "Welcome and next steps", date: "2026-02-16" },
      { subject: "Curriculum overview", date: "2026-02-18" },
    ],
    websiteActivity: [
      { page: "Curriculum / Foundations", date: "2026-02-14" },
      { page: "Find a Community", date: "2026-02-13" },
    ],
    bookstorePurchases: [],
    childrenAges: "8, 10",
    address: "123 Oak St, Anytown, ST 12345",
  },
  {
    id: "2",
    name: "James Chen",
    email: "j.chen@example.com",
    stage: "lead",
    assignedAt: "2026-02-22",
    source: "HubSpot transfer — Feb 2026",
    communityHistory: ["Trial — Westside (2025)"],
    eventHistory: [],
    emailHistory: [{ subject: "Intro call scheduled", date: "2026-02-23" }],
    websiteActivity: [],
    bookstorePurchases: [
      { item: "Foundations Guide", date: "2025-11-01", amount: "$24.99" },
    ],
    childrenAges: "6",
    address: "456 Elm Ave, City, ST 67890",
  },
  {
    id: "3",
    name: "Maria Garcia",
    email: "mgarcia@example.com",
    company: "Garcia Homeschool",
    stage: "contact",
    assignedAt: "2026-02-24",
    source: "Event registration — Feb 2026",
    communityHistory: [],
    eventHistory: [
      { name: "Info Night — Central", date: "2026-02-22", attended: false },
    ],
    emailHistory: [],
    websiteActivity: [
      { page: "Events", date: "2026-02-20" },
      { page: "Pricing", date: "2026-02-19" },
    ],
    bookstorePurchases: [],
    address: "",
  },
  {
    id: "4",
    name: "David Park",
    email: "david.park@example.com",
    stage: "referred_to_lcd",
    assignedAt: "2026-02-18",
    source: "Referral — Feb 2026",
    communityHistory: ["None"],
    eventHistory: [
      { name: "Open House", date: "2026-02-10", attended: true },
    ],
    emailHistory: [
      { subject: "Referred to LCD — Central", date: "2026-02-19" },
    ],
    websiteActivity: [],
    bookstorePurchases: [],
    childrenAges: "7, 9, 11",
    address: "789 Pine Rd, Town, ST 11223",
    referredToLcdId: "lcd1",
    lcdActivity: [
      { by: "Jane Smith", date: "2026-02-20", note: "Intro call scheduled for next week." },
      { by: "Jane Smith", date: "2026-02-22", note: "Sent community welcome packet." },
    ],
  },
  {
    id: "5",
    name: "Chris Taylor",
    email: "ctaylor@example.com",
    stage: "qualified_lead",
    assignedAt: "2026-02-15",
    source: "LCD recruitment — Feb 2026",
    communityHistory: ["Community leader — West (2 years)"],
    eventHistory: [],
    emailHistory: [],
    websiteActivity: [],
    bookstorePurchases: [],
    isLcdCandidate: true,
    childrenAges: "",
    address: "321 Maple Dr, City, ST 44556",
  },
];

export function getContactsByStage(stage: PipelineStage | null): ContactRecord[] {
  if (!stage) return MOCK_CONTACTS;
  return MOCK_CONTACTS.filter((c) => c.stage === stage);
}

export function getContactById(id: string): ContactRecord | undefined {
  return MOCK_CONTACTS.find((c) => c.id === id);
}

export function getStageCounts(): Record<PipelineStage, number> {
  const counts = { contact: 0, lead: 0, qualified_lead: 0, referred_to_lcd: 0 };
  for (const c of MOCK_CONTACTS) {
    counts[c.stage]++;
  }
  return counts;
}

/** D1: Leads referred to the given LCD (mock: current user is lcd1) */
export function getLeadsForLcd(lcdId: string): ContactRecord[] {
  return MOCK_CONTACTS.filter(
    (c) => c.stage === "referred_to_lcd" && c.referredToLcdId === lcdId
  );
}

/** Simple distance helper (Haversine, returns km) */
function distanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // km
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Proximity-based community search.
 * In this mock, we:
 * - Filter by city/name substring
 * - Sort by distance from a fixed \"current location\" (for demo)
 */
export function searchCommunities(query: string): (Community & { distanceKm: number })[] {
  const q = query.trim().toLowerCase();
  const origin = { lat: 35.0, lng: -80.0 }; // mock current location

  return MOCK_COMMUNITIES
    .filter((c) => {
      if (!q) return true;
      const haystack = `${c.name} ${c.city} ${c.state}`.toLowerCase();
      return haystack.includes(q);
    })
    .map((c) => ({
      ...c,
      distanceKm: distanceKm(origin.lat, origin.lng, c.lat, c.lng),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
