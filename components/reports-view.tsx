"use client";

import { useEffect, useState } from "react";
import { usePortal } from "./portal-context";
import { PortalIcon } from "./portal-icons";
import { AnalyticsChart, MetricGrid } from "./analytics-charts";
import {
  countBy, eventSource, mapData, pitchSlotsByDate, readAnalytics, stageName, teamWorkflow,
  type AnalyticsEvent, type AnalyticsPitch, type AnalyticsTeam, type ChartRow, type DataSource,
} from "./analytics-data";
import styles from "./analytics.module.css";
import { ReportsOverview } from "./reports-overview";

const tabs = [
  ["reports", "Overview"], ["reportStudents", "Students"],
  ["reportMentors", "Mentorship"], ["reportEvaluators", "Evaluation"],
] as const;

type ReportTab = typeof tabs[number][0];
export type ReportScore = { evaluatorUserId: string; stage: string; score: { teamId: string; submitted: boolean; submittedAt: string | null } };
export type ReportResult = { teamId: string; finalScore: number; rank: number; publishedAt: string; shortlisted: boolean; stage: string };
export type ReportData = {
  event: DataSource<AnalyticsEvent | null>;
  teams: DataSource<AnalyticsTeam[]>;
  pitches: DataSource<AnalyticsPitch[]>;
  classes: DataSource<Array<{ classLevel: string; students: number }>>;
  panels: DataSource<Array<{ name: string; evaluatorIds: string[] }>>;
  results: DataSource<ReportResult[]>;
  scores: DataSource<ReportScore[]>;
  support: DataSource<ChartRow[]>;
};

type ReportChart = {
  title: string;
  description: string;
  source: DataSource<ChartRow[]> | undefined;
  kind?: "donut" | "columns";
  wide?: boolean;
  centerLabel?: string;
  empty?: string;
  ringImage?: string;
};

const sampleTeams: AnalyticsTeam[] = Array.from({ length: 24 }, (_, index) => ({
  id: String(index),
  name: `Team ${index + 1}`,
  projectName: `Project ${index + 1}`,
  createdAt: `2026-11-${String(Math.min(28, index + 1)).padStart(2, "0")}T09:00:00`,
  stage: index < 12 ? "READY" : index < 19 ? "NEEDS_REVIEW" : "DRAFT",
  category: ["Software", "Education", "Health", "Climate", "Fintech"][index % 5],
  mentorUserId: index < 18 ? "mentor-" + index % 6 : null,
  memberUserIds: Array.from({ length: 4 }, (_, member) => [index, member].join("-")),
}));

const ready = <T,>(data: T): DataSource<T> => ({ status: "ready", data });
const demo: ReportData = {
  event: ready({ id: "demo", name: "Sample RCA Hackathon", currentStage: "IDEATION", schedule: [] }),
  teams: ready(sampleTeams),
  pitches: ready(Array.from({ length: 12 }, (_, index) => ({
    id: String(index), status: index < 8 ? "PUBLISHED" : "DRAFT",
    date: index < 5 ? "2026-11-24" : index < 8 ? "2026-11-25" : "2026-11-26",
  }))),
  classes: ready([
    { classLevel: "Year 1 A", students: 28 }, { classLevel: "Year 1 B", students: 24 },
    { classLevel: "Year 2 A", students: 20 }, { classLevel: "Year 2 B", students: 16 },
    { classLevel: "Year 3", students: 8 },
  ]),
  panels: ready([
    { name: "Panel A", evaluatorIds: ["1", "2", "3"] },
    { name: "Panel B", evaluatorIds: ["4", "5", "6"] },
    { name: "Panel C", evaluatorIds: ["7", "8"] },
  ]),
  results: ready(Array.from({ length: 12 }, (_, index) => ({ teamId: String(index), finalScore: 94 - index * 2,
    rank: index + 1, publishedAt: "2026-11-28T12:00:00", shortlisted: index < 8, stage: "FINAL" }))),
  scores: ready(Array.from({ length: 24 }, (_, index) => ({ evaluatorUserId: `evaluator-${index}`,
    stage: "IDEATION", score: { teamId: String(index), submitted: index < 18, submittedAt: index < 18 ? "2026-11-27T09:00:00" : null } }))),
  support: ready([{ label: "Open", value: 4 }, { label: "Answered", value: 13 }]),
};

function csvCell(value: string | number) {
  const text = String(value);
  const safeText = typeof value === "string" && /^[\s\u0000-\u001f]*[=+@-]/.test(text) ? "'" + text : text;
  return '"' + safeText.replaceAll('"', '""') + '"';
}

export function ReportsView({ activeSubpage }: { activeSubpage: ReportTab }) {
  const { currentUser, has, navItems, setPage } = usePortal();
  const canView = has("reports.view");
  const canExport = canView && has("reports.export");
  const canViewTeams = has("teams.view");
  const canViewPitches = has("pitch_schedule.view");
  const canViewPanels = has("scoring_setup.manage");
  const canViewResults = has("results.publish");
  const canViewScores = has("scoring.view");
  const canViewSupport = has("support.view") && has("support.reply");
  const [live, setLive] = useState<ReportData>();
  const [loading, setLoading] = useState(true);
  const [sample, setSample] = useState(false);
  const [revision, setRevision] = useState(0);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!canView) return;
    const controller = new AbortController();
    const signal = controller.signal;
    void (async () => {
      const [event, classes, openSupport, answeredSupport] = await Promise.all([
        readAnalytics<AnalyticsEvent | null>("/api/events/current", signal, { data: null }),
        readAnalytics<Array<{ classLevel: string; students: number }>>("/api/auth/dashboard/students-by-class", signal),
        readAnalytics<{ total: number }>(canViewSupport ? "/api/support/requests?status=OPEN&size=1" : null, signal),
        readAnalytics<{ total: number }>(canViewSupport ? "/api/support/requests?status=ANSWERED&size=1" : null, signal),
      ]);
      const support = openSupport.status !== "ready" ? openSupport : answeredSupport.status !== "ready" ? answeredSupport :
        ready([{ label: "Open", value: openSupport.data.total }, { label: "Answered", value: answeredSupport.data.total }]);
      const [teams, pitches, panels, results, scores] = await Promise.all([
        eventSource<AnalyticsTeam>(event, canViewTeams, (query) => readAnalytics(`/api/teams?${query}`, signal)),
        eventSource<AnalyticsPitch>(event, canViewPitches, (query) => readAnalytics(`/api/pitches?${query}`, signal)),
        eventSource<{ name: string; evaluatorIds: string[] }>(event, canViewPanels, (query) => readAnalytics(`/api/evaluator-panels?${query}`, signal)),
        eventSource<ReportResult>(event, canViewResults,
          (query) => readAnalytics(`/api/results?${query}`, signal, { data: [] })),
        eventSource<ReportScore>(event, canViewScores, (query) => readAnalytics(`/api/scores/overview?${query}`, signal)),
      ]);
      if (!signal.aborted) {
        setLive({ event, classes, teams, pitches, panels, results, scores, support });
        setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [canView, canViewTeams, canViewPitches, canViewPanels, canViewResults, canViewScores, canViewSupport, currentUser.id, revision]);

  if (!canView) return <div className={styles.empty}>You need permission to view reports.</div>;
  const data = sample ? demo : live;
  const event = data?.event.status === "ready" ? data.event.data : null;
  const teams = data?.teams.status === "ready" ? data.teams.data : undefined;
  const pitches = data?.pitches.status === "ready" ? data.pitches.data : undefined;
  const classes = data?.classes.status === "ready" ? data.classes.data : undefined;
  const panels = data?.panels.status === "ready" ? data.panels.data : undefined;
  const mentoredTeams = teams?.filter((team) => team.mentorUserId);
  const countMembers = teams && new Set(teams.flatMap((team) => [
    ...(team.memberUserIds ?? []), ...(team.leadUserId ? [team.leadUserId] : []),
  ])).size;
  const publishedPitchCount = pitches?.filter((pitch) => pitch.status === "PUBLISHED").length;
  const classTotal = classes?.reduce((sum, row) => sum + row.students, 0);
  const panelMembers = panels && new Set(panels.flatMap((panel) => panel.evaluatorIds)).size;
  const mentors = mentoredTeams && new Set(mentoredTeams.map((team) => team.mentorUserId)).size;
  const tabLabel = tabs.find(([id]) => id === activeSubpage)?.[1] ?? "Overview";
  const metric = (label: string, value: number | undefined, icon: string, note: string) =>
    ({ label, value: value ?? null, icon, note });

  const workflow: ReportChart = {
    title: "Team readiness", description: "Registration and review status for this cycle.",
    source: data && mapData(data.teams, teamWorkflow), kind: "donut", centerLabel: "teams",
    ringImage: sample ? "/report-demo-readiness.svg" : undefined,
  };
  const categories: ReportChart = {
    title: "Projects by category", description: "Project tracks represented by registered teams.",
    source: data && mapData(data.teams, (rows) => countBy(rows, (team) => team.category?.trim() || "Uncategorised")),
    kind: "columns",
  };
  const participation: ReportChart = {
    title: "Student profiles by class", description: "Portal-wide profiles with a recorded class.",
    source: data && mapData(data.classes, (rows) => rows.map((row) => ({ label: row.classLevel, value: row.students }))),
    kind: "columns",
  };
  const mentorship: ReportChart = {
    title: "Mentorship coverage", description: "Teams with and without an assigned mentor.",
    source: data && mapData(data.teams, (rows) => [
      { label: "Mentor assigned", value: rows.filter((team) => team.mentorUserId).length },
      { label: "Awaiting assignment", value: rows.filter((team) => !team.mentorUserId).length },
    ]), kind: "donut", centerLabel: "teams",
  };
  const schedule: ReportChart = {
    title: "Pitch slots by status", description: "Slots visible in the active cycle.",
    source: data && mapData(data.pitches, (rows) => countBy(rows, (pitch) => stageName(pitch.status))),
    kind: "donut", centerLabel: "slots",
  };
  const evaluation: ReportChart = {
    title: "Evaluator panels", description: "Evaluator seats per panel. Evaluators can serve on multiple panels.",
    source: data && mapData(data.panels, (rows) => rows.map((panel) => ({ label: panel.name, value: panel.evaluatorIds.length }))),
    kind: "columns",
  };
  const scheduleByDay: ReportChart = {
    title: "Pitch schedule by date", description: "Number of visible pitch slots on each scheduled day.",
    source: data && mapData(data.pitches, pitchSlotsByDate), kind: "columns", wide: true,
  };
  const outcomes: ReportChart = {
    title: "Published outcomes", description: "Shortlist status in the latest published stage.",
    source: data && mapData(data.results, (rows) => countBy(rows, (row) => row.shortlisted ? "Shortlisted" : "Other ranked teams")),
  };
  const support: ReportChart = {
    title: "Support requests", description: "Open and answered requests in the portal-wide responder queue.",
    source: data?.support,
  };

  const report = {
    reports: {
      metrics: [
        metric("Registered teams", teams?.length, "team", "Active cycle"),
        metric("Student team members", countMembers, "users", "Distinct team members"),
        metric("Teams with mentors", mentoredTeams?.length, "user", "Active cycle"),
        metric("Published pitches", publishedPitchCount, "calendar", "Visible pitch slots"),
      ],
      charts: [categories, workflow, scheduleByDay, participation, mentorship, schedule, evaluation, outcomes, support],
    },
    reportStudents: {
      metrics: [metric("Student team members", countMembers, "users", "Active cycle"),
        metric("Profiles with a class", classTotal, "user", "Portal-wide"),
        metric("Teams ready", teams?.filter((team) => team.stage === "READY").length, "check", "Active cycle")],
      charts: [participation, workflow, categories],
    },
    reportMentors: {
      metrics: [metric("Assigned mentors", mentors, "user", "Distinct mentors this cycle"),
        metric("Teams with mentors", mentoredTeams?.length, "team", "Active cycle"),
        metric("Teams awaiting mentors", teams?.filter((team) => !team.mentorUserId).length, "clock", "Active cycle")],
      charts: [mentorship],
    },
    reportEvaluators: {
      metrics: [metric("Evaluator panels", panels?.length, "team", "Active cycle"),
        metric("Panel evaluators", panelMembers, "users", "Distinct panel members"),
        metric("Published pitches", publishedPitchCount, "calendar", "Active cycle")],
      charts: [evaluation, schedule, scheduleByDay, outcomes],
    },
  }[activeSubpage];
  const busy = !sample && loading;
  if (activeSubpage === "reports") return <ReportsOverview data={data} busy={busy} sample={sample} canExport={canExport}
    onToggleSample={() => { setSample(value => !value); setDownloaded(false); }} onRefresh={() => {
      setLoading(true); setLive(undefined); setDownloaded(false); setRevision(value => value + 1);
    }} />;
  const hasData = report.metrics.some((item) => item.value !== null) ||
    report.charts.some((chart) => chart.source?.status === "ready");

  function exportCsv() {
    if (!canExport || busy || !hasData) return;
    const rows: Array<Array<string | number>> = [
      ["Report", "Source", "Cycle", "Generated UTC", "Section", "Metric", "Value", "Status"],
    ];
    const metadata = [tabLabel, sample ? "Demo" : "Live", event?.name ?? "No active cycle", new Date().toISOString()];
    for (const item of report.metrics) {
      rows.push([...metadata, "Summary", item.label, item.value ?? "", item.value === null ? "Unavailable" : "Available"]);
    }
    for (const chart of report.charts) {
      if (chart.source?.status === "ready" && chart.source.data.length) {
        for (const item of chart.source.data) rows.push([...metadata, chart.title, item.label, item.value, "Available"]);
      } else {
        rows.push([...metadata, chart.title, "", "", chart.source?.status === "ready" ? "No data" : chart.source?.status ?? "Unavailable"]);
      }
    }
    const content = "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `rca-${sample ? "demo-" : ""}${tabLabel.toLowerCase()}-${metadata[3].slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
  }

  return <article className={`${styles.workspace} ${styles.reportPage} ${styles.printReport}`} aria-busy={busy}>
    <header className={styles.dashboardWelcome}>
      <div className={styles.dashboardWelcomeCopy}><h2>Reports</h2>
        <p>{event?.name ?? (busy ? "Loading current cycle…" : "No active cycle selected")}</p>
      </div>
      <div className={styles.dashboardWelcomeActions}>
        <span className={styles.source}><i />{sample ? "Demo data" : "Live data"}</span>
        <span>{tabLabel}{event ? ` · ${stageName(event.currentStage)}` : ""}</span>
      </div>
    </header>
    <div className={styles.toolbar}>
      <nav aria-label="Report sections">
        {tabs.map(([id, label]) => <button key={id} type="button" aria-current={activeSubpage === id ? "page" : undefined}
          onClick={() => { setDownloaded(false); setPage(id); }}>{label}</button>)}
        {navItems.some((item) => item.id === "hackathonHistory") &&
          <button type="button" onClick={() => setPage("hackathonHistory")}>Past cycles</button>}
      </nav>
      <div className={styles.actions}>
        <button type="button" className="btn small" aria-pressed={sample}
          onClick={() => { setSample(!sample); setDownloaded(false); }}>{sample ? "Show live data" : "Show demo data"}</button>
        {!sample && <button type="button" className="btn small" disabled={loading} onClick={() => {
          setLoading(true); setLive(undefined); setDownloaded(false); setRevision((value) => value + 1);
        }}><PortalIcon name="refresh" /> Refresh</button>}
        {canExport && <>
          <button type="button" className="btn small" disabled={busy || !hasData} onClick={() => window.print()}>Print / Save PDF</button>
          <button type="button" className="btn primary small" disabled={busy || !hasData} onClick={exportCsv}>
            <PortalIcon name="download" /> Export CSV
          </button>
        </>}
      </div>
    </div>
    <p className={styles.srOnly} role="status">{downloaded ? "CSV download started." : ""}</p>
    {sample && <p className={styles.notice}>Sample figures are used throughout this report and its exports.</p>}
    {!sample && !busy && !event && <p className={styles.notice}>{data?.event.status === "ready"
      ? "Create an event in Event Setup to see cycle metrics. Student class totals cover the portal."
      : "The current cycle could not be loaded. Refresh to try again."}</p>}
    <MetricGrid metrics={report.metrics} />
    <div className={styles.grid}>
      {report.charts.map((chart) => <AnalyticsChart key={chart.title} {...chart} />)}
    </div>
  </article>;
}
