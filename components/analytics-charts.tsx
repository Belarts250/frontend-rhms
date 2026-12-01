"use client";

import type { ReactNode } from "react";
import { PortalIcon } from "./portal-icons";
import { chartColors, registrationClasses, type ChartRow, type DataSource, type RegistrationDay } from "./analytics-data";
import styles from "./analytics.module.css";

const number = new Intl.NumberFormat();
const shortDate = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", timeZone: "UTC" });

export function AnalyticsCard({ title, description, children, wide = false }: {
  title: string;
  description?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return <section className={wide ? `${styles.card} ${styles.wide}` : styles.card}>
    <header><h3>{title}</h3>{description && <p>{description}</p>}</header>
    {children}
  </section>;
}

export function MetricGrid({ metrics }: {
  metrics: Array<{ label: string; value: number | string | null; icon: string; note: string; onClick?: () => void }>;
}) {
  return <dl className={styles.metrics}>
    {metrics.map(({ label, value, icon, note, onClick }) => (
      <div key={label} className={styles.metric} role={onClick ? "link" : undefined} tabIndex={onClick ? 0 : undefined} onClick={onClick} onKeyDown={onClick ? e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined} style={onClick ? { cursor: "pointer" } : undefined}>
        <dt><span className={styles.metricIcon}>
          <PortalIcon name={icon} />
        </span>{label}</dt>
        <dd>{typeof value === "number" ? number.format(value) : value ?? "—"}</dd>
        <p>{note}</p>
      </div>
    ))}
  </dl>;
}

export function RegistrationTrendsChart({ source }: { source?: DataSource<RegistrationDay[]> }) {
  const days = source?.status === "ready" ? source.data : [];
  const observed = new Set(days.flatMap((day) => day.classes.map((row) => row.label)));
  const legend = registrationClasses.flatMap((label, index) => observed.has(label) ? [{ label, color: chartColors[index] }] : []);
  const step = Math.max(1, Math.ceil(Math.max(0, ...days.flatMap((day) => day.classes.map((row) => row.value))) / 4));
  const message = !source ? "Loading registrations…" : source.status === "unavailable" ? "Registration trends are temporarily unavailable."
    : source.status === "restricted" ? "This data requires additional access." : "No team members have registered for this hackathon yet.";
  return <AnalyticsCard title="Registration Trends" description="Participants by class on the 10 most recent registration dates.">
    {days.length === 0 ? <p className={styles.empty}>{message}</p> : <>
      <ul className={styles.chartLegend} aria-label="Class legend">
        {legend.map(({ label, color }) => <li key={label}><i style={{ backgroundColor: color }} aria-hidden="true" />{label}</li>)}
      </ul>
      <div className={`${styles.columnChart} ${styles.registrationChart}`}>
        <div className={styles.columnAxis} aria-hidden="true">
          {[4, 3, 2, 1, 0].map((tick) => <span key={tick}>{number.format(tick * step)}</span>)}
        </div>
        <div className={styles.columnScroll} tabIndex={0} role="region" aria-label="Registrations by date and class">
          <ul className={`${styles.columns} ${styles.groupedColumns}`}>
            {days.map(({ date, classes }) => {
              const dateLabel = date === "Date unavailable" ? date : shortDate.format(new Date(`${date}T00:00:00Z`));
              const counts = new Map(classes.map((row) => [row.label, row.value]));
              return <li key={date} style={{ flexBasis: Math.max(72, legend.length * 12 + 12) }}>
                <div className={`${styles.columnTrack} ${styles.groupedTrack}`} aria-hidden="true">
                  {legend.map(({ label, color }) => {
                    const value = counts.get(label) ?? 0;
                    return <span key={label} className={styles.columnBar} style={{ height: `${value / (step * 4) * 100}%`, backgroundColor: color }}
                      title={`${label} · ${dateLabel} · ${number.format(value)} participants`} />;
                  })}
                </div>
                <span className={styles.columnLabel}>{dateLabel}</span>
                <span className={styles.srOnly}>{classes.map(({ label, value }) => `${label}, ${number.format(value)} participants`).join(". ")}</span>
              </li>;
            })}
          </ul>
        </div>
      </div>
    </>}
  </AnalyticsCard>;
}

export function AnalyticsChart({ title, description, source, kind = "bars", empty = "No activity recorded yet.", centerLabel = "total", centerValue, stacked, ringImage, wide, palette = chartColors, showZero = false, percentage = false, fitColumns = false }: {
  title: string;
  description?: string;
  source: DataSource<ChartRow[]> | undefined;
  kind?: "bars" | "columns" | "donut";
  empty?: string;
  centerLabel?: string;
  centerValue?: string;
  stacked?: boolean;
  ringImage?: string;
  wide?: boolean;
  palette?: string[];
  showZero?: boolean;
  percentage?: boolean;
  fitColumns?: boolean;
}) {
  const rows = source?.status === "ready" ? source.data : [];
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const peak = Math.max(1, ...rows.map((row) => row.value));
  const step = Math.max(1, Math.ceil(peak / 4));
  const ceiling = step * 4;
  const colorAt = (row: ChartRow, index: number) => row.color ?? palette[index % palette.length];
  let position = 0;
  const segments = kind === "donut" && !ringImage ? rows.flatMap((row, index) => {
    if (row.value === 0) return [];
    const start = position;
    const length = row.value / total * 100;
    position += length;
    return [<circle key={row.label} cx="50" cy="50" r="43" pathLength="100"
      stroke={colorAt(row, index)} strokeDasharray={`${length} ${100 - length}`} strokeDashoffset={-start} />];
  }) : [];
  const message = !source ? "Loading chart…" : source.status === "restricted" ? "This data requires additional access."
    : source.status === "unavailable" ? "This data is temporarily unavailable." : empty;

  return <AnalyticsCard title={title} description={description} wide={wide}>
    {total === 0 && !(showZero && source?.status === "ready" && rows.length > 0) ? <p className={styles.empty}>{message}</p> :
      kind === "columns" ? (
        <div className={styles.columnChart}>
          <div className={styles.columnAxis} aria-hidden="true">
            {[4, 3, 2, 1, 0].map((tick) => <span key={tick}>{number.format(tick * step)}</span>)}
          </div>
          <div className={fitColumns ? styles.columnFit : styles.columnScroll} tabIndex={fitColumns ? undefined : 0} role="region" aria-label={title}>
            <ul className={`${styles.columns} ${fitColumns ? styles.fittedColumns : ""}`}>
              {rows.map((row, index) => (
                <li key={row.label} aria-label={`${row.label}: ${number.format(row.value)}`}>
                  <div className={styles.columnTrack} aria-hidden="true">
                    <div className={styles.columnBar} style={{ height: `${row.value / ceiling * 100}%`, backgroundColor: colorAt(row, index) }}>
                      <strong>{number.format(row.value)}</strong>
                    </div>
                  </div>
                  <span className={styles.columnLabel}>{row.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) :
      <div className={kind === "donut" ? `${styles.donutLayout}${stacked ? ` ${styles.stackedDonut}` : ""}` : undefined}>
        {kind === "donut" && <div className={styles.donut} aria-hidden="true"
          style={ringImage ? { backgroundImage: `url("${ringImage}")` } : undefined}>
          {!ringImage && <svg viewBox="0 0 100 100" fill="none" strokeWidth="14">
            {total === 0 && <circle cx="50" cy="50" r="43" stroke="var(--line, #e7e9ee)" />}{segments}
          </svg>}
          <div><strong>{centerValue ?? number.format(total)}</strong><span>{centerLabel}</span></div>
        </div>}
        <ul className={styles.chartList} aria-label={title}>
          {rows.map((row, index) => <li key={row.label}>
            <div className={styles.chartLabel}>
              <span><i style={{ backgroundColor: colorAt(row, index) }} aria-hidden="true" />{row.label}</span>
              <strong>{number.format(row.value)}{percentage && total > 0 ? ` (${Math.round(row.value / total * 100)}%)` : ""}</strong>
            </div>
            {kind === "bars" && <div className={styles.barTrack} aria-hidden="true">
              <span style={{ width: `${row.value / peak * 100}%`, backgroundColor: colorAt(row, index) }} />
            </div>}
          </li>)}
        </ul>
      </div>}
  </AnalyticsCard>;
}
