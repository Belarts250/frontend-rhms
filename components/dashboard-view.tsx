"use client";

import { useEffect, useState } from "react";
import { usePortal } from "./portal-context";
import { PortalIcon } from "./portal-icons";
import { AnalyticsCard, AnalyticsChart, MetricGrid, RegistrationTrendsChart } from "./analytics-charts";
import {
  countBy, eventSource, mapData, participantsByTrack, pitchSlotsByDate, readAnalytics, registrationTrends, stageName, teamWorkflow,
  type AnalyticsEvent, type AnalyticsPitch, type AnalyticsTeam, type DataSource,
} from "./analytics-data";
import styles from "./analytics.module.css";
import { AdminDashboard } from "./admin-dashboard";
import type { ReportResult, ReportScore } from "./reports-view";

type AuditPage = { entries: Array<{ id: number; activity: string; createdAt: string }> };
type Announcement = { id: number; eventId: string; title: string; createdAt: string };
type ClassCount = { classLevel: string; students: number };
type DashboardData = {
  event: DataSource<AnalyticsEvent | null>;
  teams: DataSource<AnalyticsTeam[]>;
  pitches: DataSource<AnalyticsPitch[]>;
  users: DataSource<{ totalElements: number }>;
  classes: DataSource<ClassCount[]>;
  assignments: DataSource<string[]>;
  audit: DataSource<AuditPage>;
  announcements: DataSource<Announcement[]>;
  scores: DataSource<ReportScore[]>;
  results: DataSource<ReportResult[]>;
};

const dateFormat = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" });
const activityTime = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });
const adminChartColors = ["#21456f", "#596d84", "#8896a8", "#3c4c60", "#a5aeb9", "#6f8093"];
const activities: Record<string, { label: string; icon: string }> = {
  "team.created": { label: "New team registered", icon: "team" },
  "team.admin_created": { label: "New team registered", icon: "team" },
  "team.project_submitted": { label: "Project submitted", icon: "check" },
};

function date(value: string) {
  const timestamp = Date.parse(value.length === 10 ? value + "T00:00:00" : value);
  return Number.isFinite(timestamp) ? dateFormat.format(timestamp) : value;
}

export function DashboardView() {
  const { currentUser, has, navItems, setPage } = usePortal();
  const [data, setData] = useState<DashboardData>();
  const [revision, setRevision] = useState(0);
  const { id, role } = currentUser;
  const isAdmin = role === "admin";
  const canViewTeams = has("teams.view");
  const canViewOwnTeam = has("my_team.view");
  const canViewMentoredTeams = has("teams.assigned.view");
  const canViewAssignments = has("evaluations.assigned.view");
  const canViewUsers = has("users.manage");
  const canViewPitches = has("pitch_schedule.view");
  const canViewClasses = isAdmin && has("reports.view");
  const canViewAudit = has("audit.view");
  const canViewAnnouncements = canViewAudit && has("announcements.view");
  const canViewScores = isAdmin && has("reports.view") && has("scoring.view");
  const canViewResults = isAdmin && has("results.publish");

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    void (async () => {
      const [event, users, classes, assignments, audit, announcements] = await Promise.all([
        readAnalytics<AnalyticsEvent | null>("/api/events/current", signal, { data: null }),
        readAnalytics<{ totalElements: number }>(canViewUsers ? `/api/admin/users?page=0&size=1${isAdmin ? "&role=STUDENT" : ""}` : null, signal),
        readAnalytics<ClassCount[]>(canViewClasses ? "/api/auth/dashboard/students-by-class" : null, signal),
        readAnalytics<string[]>(canViewAssignments && !isAdmin ? "/api/evaluator-assignments/mine" : null, signal),
        readAnalytics<AuditPage>(canViewAudit ? "/api/audit-logs?page=0&size=5" : null, signal),
        readAnalytics<Announcement[]>(canViewAnnouncements ? "/api/announcements" : null, signal),
      ]);
      const studentTeam = role === "student" && canViewOwnTeam;
      const mentorTeams = role === "teacher" && canViewMentoredTeams;
      const [teams, pitches, scores, results] = await Promise.all([
        eventSource<AnalyticsTeam>(event, canViewTeams || studentTeam || mentorTeams, async (query) => {
          if (canViewTeams) return readAnalytics(`/api/teams?${query}${isAdmin ? "" : "&includeRoster=true"}`, signal);
          if (studentTeam) {
            const own = await readAnalytics<AnalyticsTeam | null>(`/api/teams/mine?${query}&includeRoster=true`, signal, { data: null });
            return mapData(own, (team) => team ? [team] : []);
          }
          const mentors = await readAnalytics<Array<{ teamId: string }>>("/api/mentor-assignments/me", signal);
          if (mentors.status !== "ready") return mentors;
          const details = await Promise.all(mentors.data.map(({ teamId }) =>
            readAnalytics<AnalyticsTeam & { eventId: string }>(`/api/teams/${encodeURIComponent(teamId)}?includeRoster=true`, signal)));
          if (details.some((detail) => detail.status !== "ready")) return { status: "unavailable" };
          const eventId = event.status === "ready" ? event.data?.id : undefined;
          return { status: "ready", data: details.flatMap((detail) =>
            detail.status === "ready" && detail.data.eventId === eventId ? [detail.data] : []) };
        }),
        eventSource<AnalyticsPitch>(event, canViewPitches, (query) => readAnalytics(`/api/pitches?${query}`, signal)),
        eventSource<ReportScore>(event, canViewScores, (query) => readAnalytics(`/api/scores/overview?${query}`, signal)),
        eventSource<ReportResult>(event, canViewResults, (query) => readAnalytics(`/api/results?${query}`, signal, { data: [] })),
      ]);
      if (!signal.aborted) setData({ event, teams, pitches, users, classes, assignments, audit, announcements, scores, results });
    })();
    return () => controller.abort();
  }, [id, role, isAdmin, canViewTeams, canViewOwnTeam, canViewMentoredTeams, canViewAssignments, canViewUsers, canViewPitches, canViewClasses, canViewAudit, canViewAnnouncements, canViewScores, canViewResults, revision]);

  const event = data?.event.status === "ready" ? data.event.data : null;
  const currentStage = event?.schedule.find((item) => item.stage === event.currentStage);
  const teams = data?.teams.status === "ready" ? data.teams.data : undefined;
  const pitches = data?.pitches.status === "ready" ? data.pitches.data : undefined;
  const published = pitches?.filter((pitch) => pitch.status === "PUBLISHED");
  const users = data?.users.status === "ready" ? data.users.data.totalElements : null;
  const assignments = data?.assignments.status === "ready" ? new Set(data.assignments.data).size : null;
  const audit = data?.audit.status === "ready" ? data.audit.data.entries : [];
  const announcements = data?.announcements.status === "ready"
    ? data.announcements.data.filter((item) => item.eventId === event?.id).slice(0, 5) : [];
  const recent = [
    ...audit.map(({ id, activity, createdAt }) => ({ key: `audit-${id}`, createdAt, detail: null,
      ...(activities[activity] ?? { label: stageName(activity.replaceAll(".", "_")), icon: "clock" }) })),
    ...announcements.map(({ id, title, createdAt }) => ({ key: `announcement-${id}`, createdAt, detail: title,
      label: "Announcement published", icon: "bell" })),
  ].sort((left, right) => right.createdAt.localeCompare(left.createdAt)).slice(0, 5);
  const canReadTeamData = canViewTeams || (role === "student" && canViewOwnTeam) || (role === "teacher" && canViewMentoredTeams);
  const quickPages = {
    admin: ["teams", "eventSetup", "schedule", "reports"],
    student: ["myTeam", "teamRegistration", "schedule", "support"],
    teacher: ["assignedTeams", "schedule", "messages", "assignedEvaluations"],
    evaluator: ["assignedEvaluations", "scoring", "schedule"],
  }[role] ?? [];
  const links = quickPages.flatMap((page) => navItems.filter((item) => item.id === page));
  const usersMetric = canViewUsers ? [{ label: isAdmin ? "Portal accounts" : "Registered users", value: users,
    icon: "users", note: isAdmin ? "Portal-wide" : "All portal accounts" }] : [];
  const metrics = [
    ...(canReadTeamData ? [
      { label: canViewTeams ? "Registered teams" : role === "student" ? "My team" : "Mentored teams",
        value: teams?.length ?? null, icon: "team", note: "Active cycle" },
      { label: isAdmin ? "Teams ready" : "Ready teams", value: teams?.filter((team) => team.stage === "READY").length ?? null,
        icon: "check", note: isAdmin ? "Visible teams" : "Ready for the next stage" },
    ] : []),
    ...(!isAdmin ? usersMetric : []),
    ...(canViewTeams ? [{ label: isAdmin ? "Needs review" : "Teams needing review", value: teams?.filter((team) => team.stage === "NEEDS_REVIEW").length ?? null,
      icon: "clock", note: "Submitted for review" }] : []),
    ...(isAdmin ? usersMetric : []),
    ...(canViewAssignments && !isAdmin ? [{ label: "My evaluation assignments", value: assignments,
      icon: "score", note: "Across cycles" }] : []),
    ...(canViewPitches && !isAdmin ? [{ label: "Published pitch slots", value: published?.length ?? null,
      icon: "calendar", note: "Active cycle" }] : []),
  ];

  if (isAdmin) return <AdminDashboard data={data} name={currentUser.name} navItems={navItems} setPage={setPage}
    onRefresh={() => { setData(undefined); setRevision((value) => value + 1); }} />;

  return <article className={styles.workspace} aria-busy={!data}>
    <header className={styles.dashboardWelcome}>
      <div className={styles.dashboardWelcomeCopy}><h2>Welcome back{currentUser.name.trim() ? `, ${currentUser.name.trim()}` : ""}</h2>
        <p>{event?.name ?? (!data ? "Loading current cycle…" : "Hackathon overview")}</p>
      </div>
      <div className={styles.dashboardWelcomeActions}>
        {isAdmin ? <span className={styles.source}><i />{event ? stageName(event.currentStage) : "Current cycle"}</span> : event && <div className={styles.currentStage}>
          <small>Current stage</small><strong className={styles.source}><i />{stageName(event.currentStage)}</strong>
          {currentStage && <small>{date(currentStage.startDate)} – {date(currentStage.endDate)}</small>}
        </div>}
        <button type="button" className="btn small" disabled={!data} onClick={() => {
          setData(undefined);
          setRevision((value) => value + 1);
        }}><PortalIcon name="refresh" /> Refresh</button>
      </div>
    </header>
    {data?.event.status === "ready" && !event && <p className={styles.notice}>There is no active hackathon cycle.</p>}
    {metrics.length > 0 && <MetricGrid metrics={metrics} />}
    {!isAdmin && (canReadTeamData || canViewAudit) && <div className={styles.dashboardGrid}>
      {canReadTeamData && <RegistrationTrendsChart source={data?.teams.status === "ready" ? registrationTrends(data.teams.data) : data?.teams} />}
      {(canViewAudit || canViewTeams) && <div className={styles.dashboardSide}>
        {canViewAudit && <AnalyticsCard title="Recent Activity">
          {recent.length ? <ol className={styles.activityList}>
            {recent.map(({ key, label, icon, detail, createdAt }) => {
              const time = Date.parse(createdAt);
              return <li key={key}>
                <span className={styles.metricIcon}><PortalIcon name={icon} /></span>
                <div><strong>{label}</strong>{detail && <span>{detail}</span>}
                  <time dateTime={createdAt}>{Number.isFinite(time) ? activityTime.format(time) : createdAt}</time></div>
              </li>;
            })}
          </ol> : <p className={styles.empty}>{!data ? "Loading activity…" : data.audit.status === "ready" && data.announcements.status !== "unavailable"
            ? "No recent activity." : "Recent activity is unavailable."}</p>}
          {navItems.some((item) => item.id === "audit") && <button type="button" className="btn small"
            onClick={() => setPage("audit")}>View audit log</button>}
        </AnalyticsCard>}
        {canViewTeams && <AnalyticsChart title="Project Track Split" description="Participants per project category in the active hackathon."
          source={data?.teams.status === "ready" ? participantsByTrack(data.teams.data) : data?.teams}
          kind="donut" centerLabel="participants" empty="No participants are registered for this hackathon yet." stacked />}
      </div>}
    </div>}
    <div className={styles.grid}>
      {isAdmin && <>
        {canViewTeams && <AnalyticsChart title="Team workflow" description="Registration status for visible teams."
          source={data && mapData(data.teams, (rows) => teamWorkflow(rows, adminChartColors))} kind="columns" />}
        {canViewTeams && <AnalyticsChart title="Project tracks" description="Teams by project category."
          source={data && mapData(data.teams, (rows) => countBy(rows, (team) => team.category?.trim() || "Uncategorised"))}
          kind="donut" centerLabel="teams" palette={adminChartColors} />}
        {canViewClasses && <AnalyticsChart title="Students by class" description="Portal-wide profiles with a recorded class."
          source={data && mapData(data.classes, (rows) => rows.map((row) => ({ label: row.classLevel, value: row.students })))}
          kind="columns" palette={adminChartColors} />}
        {canViewPitches && <AnalyticsChart title="Pitch slots" description="Visible slots for the current cycle."
          source={data && mapData(data.pitches, (rows) => countBy(rows, (pitch) => stageName(pitch.status)))}
          kind="donut" centerLabel="slots" palette={adminChartColors} />}
        {canViewPitches && <AnalyticsChart title="Pitch schedule by date" description="Number of visible pitch slots on each scheduled day."
          source={data && mapData(data.pitches, pitchSlotsByDate)} kind="columns" palette={adminChartColors} wide />}
      </>}
      <AnalyticsCard title="Hackathon schedule">
        {event?.schedule.length ? <ol className={styles.timeline}>
          {event.schedule.map((item) => <li key={item.id}>
            <strong>{stageName(item.stage)}{item.stage === event.currentStage ? " · Current" : ""}</strong>
            <span>{date(item.startDate)} – {date(item.endDate)}</span>
          </li>)}
        </ol> : <p className={styles.empty}>{data ? "No schedule is available." : "Loading schedule…"}</p>}
      </AnalyticsCard>
      {links.length > 0 && <AnalyticsCard title="Quick actions">
        <div className={styles.quickLinks}>
          {links.map((link) => <button className="dashboard-quick-link" key={link.id} type="button" onClick={() => setPage(link.id)}>
            <span className="dashboard-quick-link-icon"><PortalIcon name={link.icon} /></span>
            <span><strong>{link.label}</strong><small>{link.subtitle}</small></span>
            <span className="dashboard-quick-link-arrow" aria-hidden="true">→</span>
          </button>)}
        </div>
      </AnalyticsCard>}
      {isAdmin && canViewAudit && <AnalyticsCard title="Recent activity">
        {audit.length ? <ol className={styles.timeline}>
          {audit.map(({ id, activity, createdAt }) => <li key={id}>
            <strong>{stageName(activity.replaceAll(".", "_"))}</strong><span>{date(createdAt)}</span>
          </li>)}
        </ol> : <p className={styles.empty}>{!data ? "Loading activity…" : data.audit.status === "ready"
          ? "No recent activity." : "Recent activity is unavailable."}</p>}
        {navItems.some((item) => item.id === "audit") && <button type="button" className="btn small"
          onClick={() => setPage("audit")}>View audit log</button>}
      </AnalyticsCard>}
    </div>
  </article>;
}
