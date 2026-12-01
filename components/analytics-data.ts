import { gatewayRequest } from "./auth-client";
import { CLASS_GROUPS } from "./class-group-select";
import { memberClassLabel, type RosterMember } from "./team-roster";

export type AnalyticsEvent = {
  id: string;
  name: string;
  currentStage: string;
  startDate?: string;
  endDate?: string;
  venue?: string | null;
  schedule: Array<{ id: string; stage: string; startDate: string; endDate: string }>;
};
export type AnalyticsTeam = {
  id: string;
  name?: string;
  projectName?: string;
  category?: string;
  stage: string;
  mentorUserId?: string | null;
  memberUserIds?: string[];
  leadUserId?: string;
  createdAt?: string | null;
  roster?: RosterMember[];
};
export type AnalyticsPitch = { id: string; status: string; teamId?: string; date?: string; time?: string; room?: string; teamName?: string };
export type ChartRow = { label: string; value: number; color?: string };
export type RegistrationDay = { date: string; classes: ChartRow[] };
export type DataSource<T> = { data: T; status: "ready" } | { status: "unavailable" | "restricted" };

export const chartColors = [100, 67, 82, 48, 74, 56, 91, 40, 61, 34, 51]
  .map((strength) => `color-mix(in srgb, var(--accent, #21456f) ${strength}%, white)`);
export const registrationClasses: readonly string[] = [...CLASS_GROUPS, memberClassLabel(null)];

export function stageName(value: string) {
  return value.replaceAll("_", " ").toLowerCase().replace(/^\w/, (letter) => letter.toUpperCase());
}

export function countBy<T>(items: T[], getLabel: (item: T) => string): ChartRow[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const label = getLabel(item);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return Array.from(counts, ([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
}

export function pitchSlotsByDate(pitches: AnalyticsPitch[]) {
  const rows = countBy(pitches.filter((pitch) => pitch.date), (pitch) => pitch.date!);
  return rows.sort((a, b) => a.label.localeCompare(b.label));
}

export async function readAnalytics<T>(
  path: string | null,
  signal: AbortSignal,
  missing?: { data: T },
): Promise<DataSource<T>> {
  if (!path) return { status: "restricted" };
  try {
    const response = await gatewayRequest(path, { signal, suppressErrorToast: true });
    if (response.ok) return { status: "ready", data: await response.json() as T };
    if (response.status === 404 && missing) return { status: "ready", data: missing.data };
    return { status: response.status === 403 ? "restricted" : "unavailable" };
  } catch {
    return { status: "unavailable" };
  }
}

export function mapData<T, U>(source: DataSource<T>, transform: (data: T) => U): DataSource<U> {
  return source.status === "ready" ? { status: "ready", data: transform(source.data) } : source;
}

export function eventSource<T>(
  event: DataSource<AnalyticsEvent | null>,
  allowed: boolean,
  request: (query: string) => Promise<DataSource<T[]>>,
): Promise<DataSource<T[]>> {
  if (!allowed) return Promise.resolve({ status: "restricted" });
  if (event.status !== "ready") return Promise.resolve(event);
  if (!event.data) return Promise.resolve({ status: "ready", data: [] });
  return request(`eventId=${encodeURIComponent(event.data.id)}`);
}

export function teamWorkflow(teams: AnalyticsTeam[], palette = chartColors) {
  const stages = [
    { stage: "READY", label: "Ready", color: palette[0] },
    { stage: "NEEDS_REVIEW", label: "Needs review", color: palette[1] },
    { stage: "DRAFT", label: "Draft", color: palette[2] },
  ];
  return stages.map(({ stage, label, color }) => ({
    label, color, value: teams.filter((team) => team.stage === stage).length,
  }));
}

export function registrationTrends(teams: AnalyticsTeam[]): DataSource<RegistrationDay[]> {
  const students = new Map<string, RosterMember>();
  for (const team of teams) {
    if (!team.roster) return { status: "unavailable" };
    for (const member of team.roster) {
      const existing = students.get(member.id);
      if (!existing || (member.registeredAt && (!existing.registeredAt || member.registeredAt < existing.registeredAt))) {
        students.set(member.id, member);
      }
    }
  }
  const byDay = new Map<string, string[]>();
  for (const member of students.values()) {
    const date = member.registeredAt?.slice(0, 10);
    const day = date && Number.isFinite(Date.parse(date)) ? date : "Date unavailable";
    const classes = byDay.get(day) ?? [];
    classes.push(memberClassLabel(member.classLevel));
    byDay.set(day, classes);
  }
  const dates = [...byDay.keys()].filter((day) => day !== "Date unavailable").sort().slice(-10);
  if (byDay.has("Date unavailable")) dates.push("Date unavailable");
  return { status: "ready", data: dates.map((day) => ({
    date: day,
    classes: countBy(byDay.get(day) ?? [], (label) => label),
  })) };
}

export function participantsByTrack(teams: AnalyticsTeam[]): DataSource<ChartRow[]> {
  const tracks = new Map<string, Set<string>>();
  for (const team of teams) {
    if (!team.roster) return { status: "unavailable" };
    const track = team.category?.trim() || "Uncategorised";
    const participants = tracks.get(track) ?? new Set<string>();
    team.roster.forEach(({ id }) => participants.add(id));
    tracks.set(track, participants);
  }
  return { status: "ready", data: Array.from(tracks, ([label, participants]) => ({ label, value: participants.size }))
    .sort((left, right) => right.value - left.value || left.label.localeCompare(right.label)) };
}
