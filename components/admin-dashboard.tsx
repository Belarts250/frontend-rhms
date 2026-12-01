"use client";

import { AnalyticsCard, AnalyticsChart } from "./analytics-charts";
import { countBy, mapData, stageName, type AnalyticsEvent, type AnalyticsPitch, type AnalyticsTeam, type DataSource } from "./analytics-data";
import type { ReportResult, ReportScore } from "./reports-view";
import { PortalIcon } from "./portal-icons";
import styles from "./admin-dashboard.module.css";

type AuditEntry = { id: number; activity: string; createdAt: string };
type Announcement = { id: number; eventId: string; title: string; createdAt: string };
type DashboardData = {
  event: DataSource<AnalyticsEvent | null>;
  teams: DataSource<AnalyticsTeam[]>;
  classes: DataSource<Array<{ classLevel: string; students: number }>>;
  pitches: DataSource<AnalyticsPitch[]>;
  users: DataSource<{ totalElements: number }>;
  audit: DataSource<{ entries: AuditEntry[] }>;
  announcements: DataSource<Announcement[]>;
  scores: DataSource<ReportScore[]>;
  results: DataSource<ReportResult[]>;
};
type NavigationItem = { id: string; label: string; icon: string };
type Props = {
  data?: DashboardData;
  name: string;
  navItems: NavigationItem[];
  setPage: (page: string, filterKey?: string, filterValue?: string) => void;
  onRefresh: () => void;
};

const dateFormat = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const activityFormat = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function formatDate(value: string) {
  const time = Date.parse(`${value.slice(0, 10)}T00:00:00Z`);
  return Number.isFinite(time) ? dateFormat.format(time) : value;
}

function displayActivity(value: string) {
  const labels: Record<string, string> = {
    "team.created": "Team registered", "team.admin_created": "Team registered",
    "team.project_submitted": "Project submitted", "mentor.assigned": "Mentor assigned",
  };
  return labels[value] ?? stageName(value.replaceAll(".", "_"));
}

export function AdminDashboard({ data, name, navItems, setPage, onRefresh }: Props) {
  const event = data?.event.status === "ready" ? data.event.data : null;
  const teams = data?.teams.status === "ready" ? data.teams.data : undefined;
  const pitches = data?.pitches.status === "ready" ? data.pitches.data : undefined;
  const users = data?.users.status === "ready" ? data.users.data.totalElements : null;
  const canOpen = (id: string) => navItems.some(item => item.id === id);
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const upcoming = pitches?.filter(pitch => pitch.date && pitch.date >= today)
    .sort((a, b) => `${a.date}T${a.time ?? "00:00"}`.localeCompare(`${b.date}T${b.time ?? "00:00"}`));
  const scores = data?.scores.status === "ready" ? data.scores.data : undefined;
  const results = data?.results.status === "ready" ? data.results.data : undefined;
  const completed = scores?.filter(row => row.score.submitted).length ?? 0;
  const completion = scores?.length ? Math.round(completed / scores.length * 100) : 0;
  const trackSource = data && mapData(data.teams, rows => countBy(rows, team => team.category?.trim() || "Uncategorised"));
  const completionSource = data && mapData(data.scores, rows => [
    { label: "Completed", value: rows.filter(row => row.score.submitted).length },
    { label: "In progress", value: rows.filter(row => !row.score.submitted).length },
  ]);
  const classSource = data && mapData(data.classes, rows => rows.map(row => ({ label: row.classLevel, value: row.students })));
  const byTeam = new Map(teams?.map(team => [team.id, team]) ?? []);
  const rankings = results?.slice().sort((left, right) => left.rank - right.rank || left.teamId.localeCompare(right.teamId)).slice(0, 5);
  const audit = data?.audit.status === "ready" ? data.audit.data.entries.map(entry => ({
    key: `audit-${entry.id}`, label: displayActivity(entry.activity), date: entry.createdAt,
  })) : [];
  const announcements = data?.announcements.status === "ready" ? data.announcements.data
    .filter(item => item.eventId === event?.id).map(item => ({ key: `announcement-${item.id}`, label: `Announcement published: ${item.title}`, date: item.createdAt })) : [];
  const activity = [...audit, ...announcements].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const tiles = [
    { label: "Registered Teams", value: teams?.length, icon: "team", page: "teams", link: "View all teams", filter: "all" },
    { label: "Student Accounts", value: users, icon: "user", page: "studentProfiles", link: "View students" },
    { label: "Pending Reviews", value: teams?.filter(team => team.stage === "NEEDS_REVIEW").length, icon: "check", page: "teams", link: "Review teams", filter: "NEEDS REVIEW" },
    { label: "Upcoming Pitch Slots", value: upcoming?.length, icon: "calendar", page: "schedule", link: "View schedule" },
  ].filter(tile => canOpen(tile.page));

  function openTile(page: string, filter?: string) {
    if (page === "teams") setPage(page, "teamStage", filter ?? "all");
    else setPage(page);
  }

  return <article className={styles.page} aria-busy={!data}>
    <header className={styles.welcome}>
      <div><h2>Welcome back{name.trim() ? `, ${name.trim()}` : ""}</h2>
        <p>{event?.name ?? (!data ? "Loading current cycle…" : "Hackathon overview")}{event && ` · ${stageName(event.currentStage)}`}</p>
        {event?.startDate && event.endDate && <p><PortalIcon name="calendar" /> {formatDate(event.startDate)} – {formatDate(event.endDate)}</p>}
      </div>
      <div className={styles.welcomeEnd}>
        <button type="button" className="btn small" disabled={!data} onClick={onRefresh}><PortalIcon name="refresh" /> Refresh</button>
      </div>
    </header>

    <section className={styles.metrics} aria-label="Dashboard summaries">
      {tiles.map(tile => <button key={tile.label} type="button" className={styles.metric} onClick={() => openTile(tile.page, tile.filter)}>
        <span className={styles.icon}><PortalIcon name={tile.icon} /></span>
        <span className={styles.metricCopy}><strong>{tile.label}</strong><b>{tile.value == null ? "—" : tile.value.toLocaleString()}</b>
          <span>{tile.link} <PortalIcon name="arrowRight" /></span></span><span className={styles.tileArrow}><PortalIcon name="arrowRight" /></span>
      </button>)}
    </section>

    <div className={styles.mainGrid}>
      {canOpen("reports") && <div className={styles.chartCard}>
        <AnalyticsChart title="Evaluation Completion" description="Status of recorded evaluations." source={completionSource}
          kind="donut" centerLabel="completed" centerValue={`${completion}%`} percentage stacked />
        <button className={styles.cardLink} type="button" onClick={() => setPage("reports")} aria-label="View evaluation completion report" />
      </div>}
      {canOpen("reports") && <div className={styles.chartCard}>
        <AnalyticsCard title="Top Performing Teams" description="Latest published ranking.">
          {rankings?.length ? <div className={styles.tableScroll} role="region" aria-label="Top performing teams"><table>
            <thead><tr><th>Rank</th><th>Team</th><th>Project</th><th>Score</th></tr></thead><tbody>{rankings.map(result => {
              const team = byTeam.get(result.teamId);
              return <tr key={result.teamId}><td>{result.rank}</td><td>{team?.name ?? "Team unavailable"}</td>
                <td>{team?.projectName ?? "—"}</td><td>{Number(result.finalScore).toLocaleString(undefined, { maximumFractionDigits: 2 })}</td></tr>;
            })}</tbody></table></div> : <p className={styles.empty}>{!data ? "Loading results…" : data.results.status === "restricted" ? "You do not have access to published rankings." : data.results.status === "unavailable" ? "Published rankings are unavailable." : "No results have been published."}</p>}
        </AnalyticsCard>
        <button className={styles.cardLink} type="button" onClick={() => setPage("reports")} aria-label="View top performing teams report" />
      </div>}
    </div>
    <div className={styles.mainGrid}>
      {canOpen("teams") && <div className={styles.chartCard}>
        <AnalyticsChart title="Teams by Project Track" description="Registered teams in each project category." source={trackSource} kind="bars" percentage />
        <button className={styles.cardLink} type="button" onClick={() => openTile("teams", "all")} aria-label="View teams by project track" />
      </div>}
      {canOpen("teams") && <div className={styles.chartCard}>
        <AnalyticsChart title="Registered Students by Class" description="Student profiles with a recorded class across the portal." source={classSource} kind="columns" fitColumns />
        {canOpen("studentProfiles") && <button className={styles.chartAction} type="button" onClick={() => setPage("studentProfiles")}>View student profiles <PortalIcon name="arrowRight" /></button>}
      </div>}
    </div>
    <div className={styles.mainGrid}>
        {canOpen("eventSetup") && <button type="button" className={styles.card} onClick={() => setPage("eventSetup")}>
          <h3><PortalIcon name="calendar" /> Hackathon Schedule</h3>
          {event?.schedule.length ? <ol className={styles.schedule}>{event.schedule.map(item => <li key={item.id}>
            <strong>{stageName(item.stage)}{item.stage === event.currentStage && " · Current"}</strong>
            <span>{formatDate(item.startDate)} – {formatDate(item.endDate)}</span>
          </li>)}</ol> : <p className={styles.empty}>{!data ? "Loading schedule…" : "No schedule is available."}</p>}
          <span className={styles.more}>View event setup <PortalIcon name="arrowRight" /></span>
        </button>}
        {canOpen("audit") && <button type="button" className={styles.card} onClick={() => setPage("audit")}>
          <h3><PortalIcon name="clock" /> Recent Activity</h3>
          {activity.length ? <ul className={styles.activity}>{activity.map(entry => {
            const time = Date.parse(entry.date);
            return <li key={entry.key}><strong>{entry.label}</strong><time dateTime={entry.date}>{Number.isFinite(time) ? activityFormat.format(time) : entry.date}</time></li>;
          })}</ul> : <p className={styles.empty}>{!data ? "Loading activity…" : data.audit.status === "ready" ? "No recent activity." : "Activity is unavailable."}</p>}
          <span className={styles.more}>View audit log <PortalIcon name="arrowRight" /></span>
        </button>}
    </div>
  </article>;
}
