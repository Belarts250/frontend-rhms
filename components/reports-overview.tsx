"use client";

import { useState } from "react";
import { usePortal } from "./portal-context";
import { AnalyticsCard, AnalyticsChart, MetricGrid } from "./analytics-charts";
import { countBy, mapData, type AnalyticsTeam } from "./analytics-data";
import type { ReportData } from "./reports-view";
import { PortalIcon } from "./portal-icons";
import styles from "./analytics.module.css";
import layout from "./reports-overview.module.css";

type Section = "tracks" | "trend" | "rankings" | "completion";
export type Point = { date: string; value: number };
const sectionLabels: Record<Section, string> = { tracks: "Teams by Project Track", trend: "Registration Trend", rankings: "Top Performing Teams", completion: "Evaluation Completion" };
const sections = Object.keys(sectionLabels) as Section[];
const shortDate = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", timeZone: "UTC" });
const fmt = (value: string) => shortDate.format(new Date(`${value}T00:00:00Z`));
const csvCell = (value: string | number) => {
  const text = String(value);
  const safe = typeof value === "string" && /^[\s\u0000-\u001f]*[=+@-]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
};

function startOfWeek(date: string) {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() - (value.getUTCDay() + 6) % 7);
  return value.toISOString().slice(0, 10);
}

export function registrationPoints(teams: AnalyticsTeam[], from = "", to = "", interval: "daily" | "weekly" = "daily") {
  const dated = teams.flatMap(team => team.createdAt && Number.isFinite(Date.parse(team.createdAt)) ? [team.createdAt.slice(0, 10)] : []);
  const missing = teams.length - dated.length;
  const filtered = dated.filter(day => (!from || day >= from) && (!to || day <= to)).sort();
  const counts = new Map<string, number>();
  for (const day of filtered) {
    const key = interval === "weekly" ? startOfWeek(day) : day;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  let cumulative = 0;
  return { points: [...counts].map(([date, value]) => ({ date, value: cumulative += value })), missing };
}

export function TrendChart({ points, missing, busy, error }: { points: Point[]; missing: number; busy: boolean; error: boolean }) {
  const peak = Math.max(1, ...points.map(point => point.value));
  const step = Math.max(1, Math.ceil(peak / 4));
  const max = Math.ceil(peak / step) * step;
  const x = (index: number) => points.length === 1 ? 300 : 40 + index * 520 / (points.length - 1);
  const y = (value: number) => 155 - value / max * 125;
  const path = points.length === 1 ? `M40,${y(points[0].value)} L560,${y(points[0].value)}` : points.map((point, index) => `${index ? "L" : "M"}${x(index)},${y(point.value)}`).join(" ");
  const area = points.length === 1 ? `${path} L560,155 L40,155 Z` : `${path} L${x(points.length - 1)},155 L${x(0)},155 Z`;
  const ticks = [...new Set([0, Math.floor((points.length - 1) / 2), points.length - 1])].filter(index => index >= 0);
  return <AnalyticsCard title="Registration Trend" description="Cumulative teams registered in the selected period.">
    {points.length > 0 ? <>
      <div className={layout.trendScroll} role="region" tabIndex={0} aria-label="Registration trend chart">
        <svg className={layout.trendSvg} viewBox="0 0 600 190" role="img" aria-label="Cumulative registered teams by date">
          {Array.from({ length: max / step + 1 }, (_, index) => index * step).map(value => <g key={value}>
            <line x1="40" x2="560" y1={y(value)} y2={y(value)} stroke="var(--line, #e7e9ee)" />
            <text x="32" y={y(value) + 4} textAnchor="end">{value}</text>
          </g>)}
          <path d={area} fill="var(--accent, #21456f)" fillOpacity="0.12" />
          <path d={path} fill="none" stroke="var(--accent, #21456f)" strokeWidth="3" strokeLinejoin="round" />
          {points.map((point, index) => <circle key={point.date} cx={x(index)} cy={y(point.value)} r="4" fill="var(--accent, #21456f)">
            <title>{fmt(point.date)} · {point.value} teams</title>
          </circle>)}
          {ticks.map(index => <text key={points[index].date} x={x(index)} y="178" textAnchor="middle">{fmt(points[index].date)}</text>)}
        </svg>
      </div>
      <ul className={styles.srOnly}>{points.map(point => <li key={point.date}>{fmt(point.date)}: {point.value} teams</li>)}</ul>
    </> : <p className={styles.empty}>{busy ? "Loading registration data…" : error ? "Registration data is unavailable." : "No registrations with dates in this period."}</p>}
    {missing > 0 && <p className={layout.note}>{missing} team{missing === 1 ? " has" : "s have"} no registration date.</p>}
  </AnalyticsCard>;
}

export function ReportsOverview({ data, busy, sample, canExport, onToggleSample, onRefresh }: {
  data?: ReportData; busy: boolean; sample: boolean; canExport: boolean; onToggleSample: () => void; onRefresh: () => void;
}) {
  const { setPage, navItems } = usePortal();
  const go = (page: string) => navItems.some(item => item.id === page) ? () => setPage(page) : undefined;
  const [selected, setSelected] = useState<Section[]>(sections);
  const [customizing, setCustomizing] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [interval, setInterval] = useState<"daily" | "weekly">("daily");
  const [downloaded, setDownloaded] = useState(false);
  const event = data?.event.status === "ready" ? data.event.data : null;
  const teams = data?.teams.status === "ready" ? data.teams.data : undefined;
  const pitches = data?.pitches.status === "ready" ? data.pitches.data : undefined;
  const scores = data?.scores.status === "ready" ? data.scores.data : undefined;
  const results = data?.results.status === "ready" ? data.results.data : undefined;
  const completed = scores?.filter(row => row.score.submitted).length;
  const drafts = scores?.filter(row => !row.score.submitted).length;
  const winners = results?.some(result => result.stage === "FINAL") ? results.filter(result => result.stage === "FINAL" && result.rank <= 3).length : undefined;
  const metrics = [
    { label: "Registered Teams", value: teams?.length ?? null, icon: "team", note: "Current cycle", onClick: go("teams") },
    { label: "Completed Evaluations", value: completed ?? null, icon: "check", note: "Submitted evaluations", onClick: go("scoring") },
    { label: "Pitch Sessions", value: pitches?.length ?? null, icon: "calendar", note: "Scheduled slots", onClick: go("schedule") },
    { label: "Winners", value: winners ?? null, icon: "trophy", note: "Published final results", onClick: go("results") },
  ];
  const tracks = data && mapData(data.teams, rows => countBy(rows, team => team.category?.trim() || "Uncategorised"));
  const completion = data && mapData(data.scores, rows => [
    { label: "Completed", value: rows.filter(row => row.score.submitted).length },
    { label: "In progress", value: rows.filter(row => !row.score.submitted).length },
  ]);
  const byTeam = new Map(teams?.map(team => [team.id, team]) ?? []);
  const rankings = results?.slice().sort((a, b) => a.rank - b.rank || a.teamId.localeCompare(b.teamId)).slice(0, 5);
  const { points, missing } = registrationPoints(teams ?? [], from, to, interval);
  const totalEvaluations = (completed ?? 0) + (drafts ?? 0);
  const percent = totalEvaluations ? Math.round((completed ?? 0) / totalEvaluations * 100) : 0;
  const canDownload = canExport && !busy && Boolean(data);

  function download() {
    if (!canDownload) return;
    const rows: Array<Array<string | number>> = [["Report", "Source", "Cycle", "Section", "Label", "Value", "Details"]];
    const prefix = ["Overview", sample ? "Demo" : "Live", event?.name ?? "No active cycle"];
    metrics.forEach(metric => rows.push([...prefix, "Summary", metric.label, metric.value ?? "", metric.value === null ? "Unavailable" : metric.note]));
    function addRows(title: string, source: typeof tracks) {
      if (source?.status === "ready" && source.data.length) source.data.forEach(row => rows.push([...prefix, title, row.label, row.value, ""]));
      else rows.push([...prefix, title, "", "", source?.status === "ready" ? "No data" : source?.status ?? "Unavailable"]);
    }
    if (selected.includes("tracks")) addRows(sectionLabels.tracks, tracks);
    if (selected.includes("completion")) addRows(sectionLabels.completion, completion);
    if (selected.includes("trend")) {
      points.forEach(point => rows.push([...prefix, sectionLabels.trend, point.date, point.value, `${interval}; from ${from || "start"} to ${to || "end"}`]));
      if (!points.length) rows.push([...prefix, sectionLabels.trend, "", "", data?.teams.status === "ready" ? "No dated registrations in this period" : data?.teams.status ?? "Unavailable"]);
      if (missing) rows.push([...prefix, sectionLabels.trend, "Teams without a registration date", missing, "Excluded from trend"]);
    }
    if (selected.includes("rankings")) rankings?.forEach(result => {
      const team = byTeam.get(result.teamId);
      rows.push([...prefix, sectionLabels.rankings, team?.name || result.teamId, result.finalScore,
        `Rank ${result.rank}; ${team?.projectName || "Project unavailable"}; ${team?.category || "Uncategorised"}`]);
    });
    if (selected.includes("rankings") && !rankings?.length) rows.push([...prefix, sectionLabels.rankings, "", "",
      data?.results.status === "ready" ? "No published results" : data?.results.status ?? "Unavailable"]);
    const file = new Blob(["\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `rca-${sample ? "demo-" : ""}overview-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
  }

  return <article className={`${styles.workspace} ${styles.reportPage} ${styles.printReport} ${layout.overview}`} aria-busy={busy}>
    <header className={layout.header}>
      <div><h2>Reports</h2><p>Analytics and insights for {event?.name ?? "the current hackathon"}.</p></div>
      <div className={layout.headerActions}>
        <button type="button" className="btn small" aria-pressed={sample} onClick={onToggleSample}>{sample ? "Show live data" : "Show demo data"}</button>
        {!sample && <button type="button" className="btn small" disabled={busy} onClick={onRefresh}><PortalIcon name="refresh" /> Refresh</button>}
        {canExport && <><button type="button" className="btn small" disabled={!canDownload} onClick={() => window.print()}>Print / Save PDF</button>
          <button type="button" className="btn small" disabled={!canDownload} onClick={download}><PortalIcon name="download" /> Download report</button>
          <button type="button" className="btn primary small" aria-expanded={customizing} onClick={() => setCustomizing(value => !value)}><PortalIcon name="sliders" /> Generate custom report</button></>}
      </div>
    </header>
    {sample && <p className={styles.notice}>Sample figures are used throughout this report and its exports.</p>}
    {!sample && !busy && !event && <p className={styles.notice}>{data?.event.status === "ready" ? "No active hackathon is available." : "The current hackathon could not be loaded."}</p>}
    {customizing && <section className={layout.customize}>
      <strong>Choose report sections</strong>
      <div>{sections.map(section => <label key={section}><input type="checkbox" checked={selected.includes(section)} onChange={event => setSelected(current => event.target.checked ? [...current, section] : current.filter(item => item !== section))} /> {sectionLabels[section]}</label>)}</div>
      <p>Selected sections appear in the report and its exports.</p>
    </section>}
    <MetricGrid metrics={metrics} />
    <div className={layout.grid}>
      {selected.includes("tracks") && <AnalyticsChart title="Teams by Project Track" description="Registered teams in each project category."
        source={tracks} kind="bars" percentage />}
      {selected.includes("trend") && <section className={layout.trendCard}>
        <div className={layout.trendControls}>
          <label>From <input type="date" value={from} max={to || undefined} onChange={event => setFrom(event.target.value)} /></label>
          <label>To <input type="date" value={to} min={from || undefined} onChange={event => setTo(event.target.value)} /></label>
          <label>Interval <select value={interval} onChange={event => setInterval(event.target.value as "daily" | "weekly")}><option value="daily">Daily</option><option value="weekly">Weekly</option></select></label>
        </div>
        <TrendChart points={points} missing={missing} busy={busy} error={data?.teams.status === "unavailable" || data?.teams.status === "restricted"} />
      </section>}
      {selected.includes("rankings") && <AnalyticsCard title="Top Performing Teams" description="Latest published ranking.">
        {rankings?.length ? <div className={layout.tableScroll} tabIndex={0} role="region" aria-label="Top performing teams">
          <table><thead><tr><th>Rank</th><th>Team</th><th>Project</th><th>Score</th><th>Track</th></tr></thead><tbody>
            {rankings.map(result => { const team = byTeam.get(result.teamId); return <tr key={result.teamId}>
              <td>{result.rank}</td><td>{team?.name ?? "Team unavailable"}</td><td>{team?.projectName ?? "—"}</td>
              <td>{Number(result.finalScore).toLocaleString(undefined, { maximumFractionDigits: 2 })}</td><td>{team?.category ?? "—"}</td>
            </tr>; })}
          </tbody></table></div> : <p className={styles.empty}>{busy ? "Loading results…" : data?.results.status === "restricted" ? "You do not have access to published rankings." : data?.results.status === "unavailable" ? "Published rankings are unavailable." : "No results have been published."}</p>}
      </AnalyticsCard>}
      {selected.includes("completion") && <div className={layout.completion}>
        <AnalyticsChart title="Evaluation Completion" description="Status of recorded evaluations."
          source={completion} kind="donut" centerLabel="completed" centerValue={`${percent}%`} percentage />
        {totalEvaluations > 0 && <p className={layout.completionNote}>{percent}% of recorded evaluations are submitted.</p>}
      </div>}
    </div>
    <p className={styles.srOnly} role="status">{downloaded ? "CSV download started." : ""}</p>
  </article>;
}
