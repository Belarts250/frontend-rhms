"use client";

import { confirmAction } from "./confirm-action";

import { useEffect, useState } from "react";
import { gatewayRequest } from "./auth-client";
import { usePortal } from "./portal-context";
import { memberClassLabel, type RosterMember } from "./team-roster";
import { TablePagination, useTablePagination } from "./table-pagination";

type Event = { id: string; currentStage: string };
type Team = { id: string; eventId: string; name: string; projectName: string; projectSummary: string; category: string; stage: string; mentorUserId: string | null; leadUserId: string; memberUserIds: string[]; roster?: RosterMember[] };
type Person = { id: string; name: string; email: string };
type Score = { id: string; teamId: string; templateId: string; submitted: boolean; totalPoints: number; version: number; itemValues: { scoringItemId: string; gradeLetter: string }[] };
type Template = { id: string; name: string; active: boolean; stage: string };
type Item = { id: string; name: string; maxPoints: number; sectionId: string; section: string; groupId: string; group: string; options: { gradeLetter: string; points: number }[] };

async function read<T>(path: string, signal?: AbortSignal, empty?: T): Promise<T> {
  const response = await gatewayRequest(path, { signal, suppressErrorToast: true });
  if (response.status === 404 && empty !== undefined) return empty;
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message || `Unable to load this information (${response.status}).`);
  }
  return response.json();
}

function Heading({ title, description }: { title: string; description: string }) {
  return <div className="page-head"><div><h2>{title}</h2><p>{description}</p></div></div>;
}
function Notice({ loading, error, empty }: { loading: boolean; error: string; empty: string }) {
  return <div className="empty" role={error ? "alert" : "status"}><strong>{loading ? "Loading…" : error || empty}</strong></div>;
}

function useOwnTeam() {
  const { currentUser } = usePortal();
  const [state, setState] = useState<{ team: Team | null; people: Person[]; loading: boolean; error: string }>({ team: null, people: [], loading: true, error: "" });
  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const event = await read<Event | null>("/api/events/current", controller.signal, null);
        const team = event ? await read<Team | null>(`/api/teams/mine?eventId=${event.id}&includeRoster=true`, controller.signal, null) : null;
        const params = new URLSearchParams();
        team?.memberUserIds.forEach(id => params.append("ids", id));
        const people = team && team.memberUserIds.length ? await read<Person[]>(`/api/auth/team-members?${params}`, controller.signal) : [];
        if (!controller.signal.aborted) setState({ team, people, loading: false, error: "" });
      } catch (error) {
        if (!controller.signal.aborted) setState({ team: null, people: [], loading: false, error: error instanceof Error ? error.message : "Unable to load your team." });
      }
    })();
    return () => controller.abort();
  }, [currentUser.id]);
  return state;
}

export function MyTeamView() {
  const { team, people, loading, error } = useOwnTeam();
  const { setPage } = usePortal();
  return <><Heading title="My Team" description="Your registered project and team roster." />
    {!team ? <section className="card"><Notice loading={loading} error={error} empty="You have not registered a team for the active hackathon." />
      {!loading && !error && <div className="card-pad"><button className="btn primary" onClick={() => setPage("teamRegistration")}>Register a team</button></div>}</section> :
      <section className="card"><div className="card-head"><div><h3>{team.name}</h3><p>{team.projectName}</p></div><span className="badge neutral">{team.stage.replaceAll("_", " ")}</span></div>
        <div className="card-pad"><p>{team.projectSummary || "No project summary added."}</p><p className="subtle">Category: {team.category || "Not specified"}</p></div>
        <div className="table-scroll"><table><thead><tr><th>Member</th><th>Email</th><th>Class group</th><th>Role</th></tr></thead><tbody>{[...new Set([team.leadUserId, ...team.memberUserIds])].map(id => {
          const person = people.find(p => p.id === id);
          const member = team.roster?.find(item => item.id === id);
          return <tr key={id}><td>{member?.name || person?.name || "Account unavailable"}</td><td>{person?.email || "—"}</td><td>{memberClassLabel(member?.classLevel)}</td><td>{id === team.leadUserId ? "Team lead" : "Member"}</td></tr>;
        })}</tbody></table></div></section>}
  </>;
}

export function MentorInfoView() {
  const { has, setPage } = usePortal();
  return has("my_team.view") ? <StudentMentorInfo /> : <><Heading title="Mentor Info" description="Review the teams assigned to your account." /><section className="card card-pad"><button className="btn" onClick={() => setPage("assignedTeams")}>View my teams</button></section></>;
}
function StudentMentorInfo() {
  const { team, loading, error } = useOwnTeam();
  const { setPage } = usePortal();
  return <><Heading title="Mentor Info" description="Mentor assignment for your registered team." /><section className="card">
    {loading || error || !team?.mentorUserId ? <Notice loading={loading} error={error} empty={team ? "A mentor has not been assigned yet." : "Register a team to receive a mentor assignment."} /> :
      <div className="card-pad"><h3>{team.name}</h3><p>A mentor is assigned to this team.</p><p className="subtle">Mentor account: {team.mentorUserId}</p><button className="btn" onClick={() => setPage("support")}>Contact support</button></div>}
  </section></>;
}

export function AssignedTeamsView() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const event = await read<Event | null>("/api/events/current", controller.signal, null);
        const assignments = await read<{ teamId: string }[]>("/api/mentor-assignments/me", controller.signal);
        const details = await Promise.all(assignments.map(a => read<Team>(`/api/teams/${a.teamId}`, controller.signal)));
        if (!controller.signal.aborted) setTeams(details.filter(t => t.eventId === event?.id));
      } catch (error) { if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Unable to load assignments."); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    })();
    return () => controller.abort();
  }, []);
  return <><Heading title="My Teams" description="Teams assigned to you for the active hackathon." /><section className="card">
    {!teams.length ? <Notice loading={loading} error={error} empty="No teams are assigned to you yet." /> : <div className="table-scroll"><table><thead><tr><th>Team</th><th>Project</th><th>Category</th><th>Stage</th></tr></thead><tbody>{teams.map(team => <tr key={team.id}><td>{team.name}</td><td>{team.projectName}</td><td>{team.category}</td><td>{team.stage}</td></tr>)}</tbody></table></div>}
  </section></>;
}

export function ScoringView({ assigned = false }: { assigned?: boolean }) {
  const { has } = usePortal();
  const [teams, setTeams] = useState<Team[]>([]);
  const [scores, setScores] = useState<Score[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [pitchSlots, setPitchSlots] = useState<Array<{ teamId: string; date: string; time: string }>>([]);
  const [selected, setSelected] = useState<Team>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const canScore = has("scoring.submit");
  const canViewPitch = has("pitch_schedule.view");
  const matchingTeams = teams.filter(team => {
    const score = scores.find(item => item.teamId === team.id && templates.some(template => template.id === item.templateId));
    const state = score?.submitted ? "submitted" : score ? "draft" : "pending";
    return `${team.name} ${team.projectName}`.toLowerCase().includes(search.trim().toLowerCase()) && (status === "all" || status === state);
  });
  const teamPage = useTablePagination(assigned ? "assignedEvaluations" : "scoringWorkspace", matchingTeams, 5);
  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const event = await read<Event | null>("/api/events/current", controller.signal, null);
        if (!event) return;
        const [ids, mine, available, pitches] = await Promise.all([
          read<string[]>("/api/evaluator-assignments/mine", controller.signal),
          read<Score[]>("/api/scores/mine", controller.signal),
          read<Template[]>(`/api/evaluation-templates?eventId=${event.id}`, controller.signal),
          canViewPitch ? read<Array<{ teamId: string; date: string; time: string }>>(`/api/pitches?eventId=${event.id}`, controller.signal).catch(() => []) : Promise.resolve([]),
        ]);
        const details = await Promise.all(ids.map(id => read<Team>(`/api/teams/${id}`, controller.signal)));
        if (!controller.signal.aborted) {
          setTeams(details.filter(t => t.eventId === event.id)); setScores(mine);
          setTemplates(available.filter(t => t.active && t.stage === event.currentStage));
          setPitchSlots(pitches);
        }
      } catch (error) { if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Unable to load evaluations."); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    })();
    return () => controller.abort();
  }, [canViewPitch]);
  const submittedScores = scores.filter(score => score.submitted && templates.some(template => template.id === score.templateId) && teams.some(team => team.id === score.teamId));
  const average = submittedScores.length ? submittedScores.reduce((sum, score) => sum + Number(score.totalPoints), 0) / submittedScores.length : null;
  return <div className="evaluation-library"><Heading title={assigned ? "Assigned Evaluations" : "Evaluate Teams"}
    description="Review teams and submit evaluations for the current hackathon." />
    <section className="scoring-summary" aria-label="Evaluation summary">
      <div className="card card-pad"><strong>{teams.length}</strong><p>Assigned evaluations</p></div>
      <div className="card card-pad"><strong>{submittedScores.length}</strong><p>Submitted scores</p></div>
      <div className="card card-pad"><strong>{average === null ? "—" : average.toFixed(1)}</strong><p>Average submitted score</p></div>
    </section>
    <section className="card evaluation-team-card"><div className="evaluation-section-heading evaluation-team-heading"><div><h3>Teams to evaluate</h3><p>Your assigned projects and evaluation progress.</p></div><div className="evaluation-table-filters"><input className="input evaluation-search" type="search" aria-label="Search assigned teams" placeholder="Search teams or projects…" value={search} onChange={event => setSearch(event.target.value)} /><select className="select" aria-label="Filter evaluation status" value={status} onChange={event => setStatus(event.target.value)}><option value="all">All statuses</option><option value="pending">Pending</option><option value="draft">Draft</option><option value="submitted">Submitted</option></select></div></div>{!teams.length ? <Notice loading={loading} error={error} empty="No evaluations are assigned to you for the active hackathon." /> : <><div className="table-scroll" tabIndex={0} role="region" aria-label="Assigned evaluation teams"><table><thead><tr><th>Team name</th><th>Project title</th><th>Pitch</th><th>Your score</th><th>Status</th><th>Action</th></tr></thead><tbody>{teamPage.items.map(team => {
      const score = scores.find(s => s.teamId === team.id && templates.some(t => t.id === s.templateId));
      const pitch = pitchSlots.find(slot => slot.teamId === team.id);
      return <tr key={team.id}><td><strong>{team.name}</strong></td><td>{team.projectName}</td><td>{pitch ? `${pitch.date} · ${pitch.time}` : "—"}</td><td>{score?.totalPoints ?? "—"}</td><td><span className={`badge ${score?.submitted ? "success" : "neutral"}`}>{score?.submitted ? "Submitted" : score ? "Draft" : "Pending"}</span></td><td><button className="btn small primary" type="button" disabled={!canScore || !templates.length} onClick={() => setSelected(team)}>{score?.submitted ? "Review" : "Evaluate"}</button></td></tr>;
    })}{!teamPage.items.length && <tr><td colSpan={6}><div className="empty"><strong>No matching evaluations</strong></div></td></tr>}</tbody></table></div><TablePagination pagination={teamPage} itemLabel="teams" /></>}{!!teams.length && !templates.length && <div className="card-pad">An administrator must activate a rubric for the current stage before scoring.</div>}</section>
    {selected && <div className="modal-backdrop open scoring-backdrop" role="presentation"><div className="scoring-dialog" role="dialog" aria-modal="true" aria-label={`Evaluate ${selected.name}`}><RubricEditor key={selected.id} team={selected} templates={templates} scores={scores} onClose={() => setSelected(undefined)} onSaved={score => setScores(previous => [...previous.filter(s => s.id !== score.id), score])} /></div></div>}
  </div>;
}

function RubricEditor({ team, templates, scores, onClose, onSaved }: { team: Team; templates: Template[]; scores: Score[]; onClose: () => void; onSaved: (score: Score) => void }) {
  const [templateId, setTemplateId] = useState(templates[0]?.id || "");
  const [items, setItems] = useState<Item[]>([]);
  const [grades, setGrades] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const existing = scores.find(s => s.teamId === team.id && s.templateId === templateId);
  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const sections = await read<{ id: string; name: string }[]>(`/api/rubric/sections?templateId=${templateId}`, controller.signal);
        const items = (await Promise.all(sections.map(async section => {
          const groups = await read<{ id: string; name: string }[]>(`/api/rubric/groups?sectionId=${section.id}`, controller.signal);
          return (await Promise.all(groups.map(async group => {
            const entries = await read<Pick<Item, "id" | "name" | "maxPoints">[]>(`/api/scoring-items?groupId=${group.id}`, controller.signal);
            return Promise.all(entries.map(async item => ({ ...item, sectionId: section.id, section: section.name, groupId: group.id, group: group.name, options: await read<Item["options"]>(`/api/scoring-item-grades?scoringItemId=${item.id}`, controller.signal) })));
          }))).flat();
        }))).flat();
        if (!controller.signal.aborted) { setItems(items); setGrades(Object.fromEntries((existing?.itemValues || []).map(v => [v.scoringItemId, v.gradeLetter]))); }
      } catch (error) { if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Unable to load rubric."); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    })();
    return () => controller.abort();
  }, [templateId, existing]);
  async function save(submit: boolean) {
    if (!await confirmAction(submit ? "Submit this evaluation?" : "Save this evaluation as a draft?")) return;
    setSaving(true); setError("");
    try {
      const response = await gatewayRequest(`/api/scores/${submit ? "submit-rubric" : "draft"}`, { method: "POST", suppressErrorToast: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ teamId: team.id, templateId, expectedVersion: existing?.version, itemGrades: items.filter(item => grades[item.id]).map(item => ({ scoringItemId: item.id, gradeLetter: grades[item.id] })) }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Your evaluation could not be saved.");
      onSaved(result); onClose();
    } catch (error) { setError(error instanceof Error ? error.message : "Unable to save evaluation."); }
    finally { setSaving(false); }
  }
  const sections = Array.from(new Map(items.map(item => [item.sectionId, item.section])).entries());
  const pointsFor = (item: Item) => Number(item.options.find(option => option.gradeLetter === grades[item.id])?.points ?? 0);
  const scored = items.filter(item => grades[item.id]).length;
  const total = items.reduce((sum, item) => sum + pointsFor(item), 0);
  const maximum = items.reduce((sum, item) => sum + Number(item.maxPoints), 0);
  return <div className="rubric-page">
    <div className="page-head rubric-page-head"><div><h2>Evaluate {team.name}</h2><p>{team.projectName} · Score each criterion using the active template.</p></div><button className="btn" type="button" disabled={saving} onClick={onClose}>Back to teams</button></div>
    <div className="rubric-page-toolbar"><label htmlFor="rubric-template">Evaluation template</label><select id="rubric-template" className="select" value={templateId} disabled={saving} onChange={e => { setLoading(true); setItems([]); setError(""); setTemplateId(e.target.value); }}>{templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select>{existing?.submitted && <span className="badge success">Submitted · read only</span>}</div>
    {error && <p className="notice" role="alert">{error}</p>}{loading && <p role="status">Loading rubric…</p>}
    {!loading && !items.length && <p className="notice">This rubric has no scoring items. An administrator can upload or activate a template in Scoring Setup.</p>}
    <div className="rubric-page-layout"><div className="rubric-page-sections">{sections.map(([sectionId, name]) => {
      const sectionItems = items.filter(item => item.sectionId === sectionId);
      const groups = Array.from(new Map(sectionItems.map(item => [item.groupId, item.group])).entries());
      return <section className="evaluation-section" key={sectionId}><div className="evaluation-section-head"><div><strong>{name}</strong><span>Section maximum: {sectionItems.reduce((sum, item) => sum + Number(item.maxPoints), 0)} points</span></div><div className="evaluation-section-total">{sectionItems.reduce((sum, item) => sum + pointsFor(item), 0)} / {sectionItems.reduce((sum, item) => sum + Number(item.maxPoints), 0)}</div></div>
        <div className="rubric-table-scroll" tabIndex={0} role="region" aria-label={`${name} scoring criteria`}><table className="rubric-table"><thead><tr><th>Evaluation criterion</th><th>Max</th><th>Grade / mark</th><th>Awarded</th></tr></thead><tbody>{groups.map(([groupId, group]) => <RubricGroup key={groupId} name={group} items={sectionItems.filter(item => item.groupId === groupId)} grades={grades} disabled={saving || !!existing?.submitted} onGrade={(id, grade) => setGrades(previous => ({ ...previous, [id]: grade }))} />)}</tbody></table></div>
      </section>;
    })}</div>{items.length > 0 && <aside className="card rubric-page-summary"><h3>Evaluation summary</h3><p className="subtle">{scored} of {items.length} criteria scored</p><progress value={scored} max={items.length} /><div className="evaluation-summary-row"><span>Total score</span><strong>{total} / {maximum}</strong></div><p className="subtle">{existing?.submitted ? "This evaluation is submitted and locked." : "Save a draft at any time after scoring a criterion. Score every criterion before submitting."}</p></aside>}</div>
    <div className="rubric-page-actions"><button className="btn" type="button" disabled={saving} onClick={onClose}>Cancel</button>{!existing?.submitted && <><button className="btn" type="button" disabled={saving || loading || !scored} onClick={() => void save(false)}>Save draft</button><button className="btn primary" type="button" disabled={saving || loading || !items.length || scored !== items.length} onClick={() => void save(true)}>Submit evaluation</button></>}</div>
  </div>;
}

function RubricGroup({ name, items, grades, disabled, onGrade }: { name: string; items: Item[]; grades: Record<string, string>; disabled: boolean; onGrade: (id: string, grade: string) => void }) {
  return <><tr className="rubric-group-row"><td colSpan={4}>{name}</td></tr>{items.map(item => { const selected = item.options.find(option => option.gradeLetter === grades[item.id]); return <tr key={item.id}><td className="criterion-name">{item.name}</td><td className="criterion-max">{item.maxPoints}</td><td><div className="grade-options" role="group" aria-label={`Grade for ${item.name}`}>{item.options.map(option => <button key={option.gradeLetter} type="button" className={`grade-choice${selected?.gradeLetter === option.gradeLetter ? " selected" : ""}`} aria-label={`${option.gradeLetter}: ${option.points} points`} aria-pressed={selected?.gradeLetter === option.gradeLetter} disabled={disabled} onClick={() => onGrade(item.id, option.gradeLetter)}><b>{option.gradeLetter}</b><small>{option.points}</small></button>)}</div></td><td className="criterion-awarded"><strong>{selected ? selected.points : "—"}</strong> / {item.maxPoints}</td></tr>; })}</>;
}

type Certificate = { id: string; type: string; details: { recipientName: string; teamName: string; eventName: string; issuedAt: string } };
type LivePitch = { id: string; teamId: string; teamName: string; date: string; time: string; room: string; pitchStatus: string; status: string };
export function HandoffView() {
  const { currentUser, has } = usePortal();
  const canViewOwn = has("my_team.view");
  const canSubmit = has("handoff.submit");
  const [pitches, setPitches] = useState<LivePitch[]>([]);
  const [ownTeam, setOwnTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const event = await read<Event | null>("/api/events/current", controller.signal, null);
        const [pitches, team] = event ? await Promise.all([
          read<LivePitch[]>(`/api/pitches?eventId=${event.id}`, controller.signal),
          canViewOwn ? read<Team | null>(`/api/teams/mine?eventId=${event.id}`, controller.signal, null) : null,
        ]) : [[], null];
        if (!controller.signal.aborted) { setPitches(pitches.filter(p => p.status === "PUBLISHED")); setOwnTeam(team); }
      } catch (error) { if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Unable to load pitch progress."); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    })();
    return () => controller.abort();
  }, [canViewOwn, revision]);
  async function handoff(id: string) {
    if (!await confirmAction("Start the handoff for this pitch?")) return;
    setSaving(id); setError("");
    try {
      const response = await gatewayRequest(`/api/pitches/${id}/handoff`, { method: "POST", suppressErrorToast: true });
      if (!response.ok) throw new Error((await response.json()).message || "Handoff could not be submitted.");
      const updated = await response.json() as LivePitch;
      setPitches(previous => previous.map(pitch => pitch.id === id ? updated : pitch));
    } catch (error) { setError(error instanceof Error ? error.message : "Handoff failed."); }
    finally { setSaving(""); }
  }
  return <><Heading title="Live Handoff Feed" description="Published pitch progress from the active hackathon." /><section className="card"><div className="card-head"><h3>Pitch progress</h3><button className="btn" onClick={() => { setLoading(true); setError(""); setRevision(value => value + 1); }}>Refresh</button></div>
    {!pitches.length ? <Notice loading={loading} error={error} empty="No published pitches are available yet." /> : <div className="card-pad">{error && <p role="alert">{error}</p>}{pitches.map(pitch => <article key={pitch.id} style={{ marginBottom: 20 }}><h3>{pitch.teamName}</h3><p>{pitch.date} · {pitch.time} · {pitch.room}</p><span className="badge neutral">{pitch.pitchStatus.replaceAll("_", " ")}</span>{canSubmit && ownTeam?.id === pitch.teamId && ownTeam.leadUserId === currentUser.id && pitch.pitchStatus !== "DONE" && <button className="btn" style={{ marginLeft: 12 }} disabled={!!saving} onClick={() => void handoff(pitch.id)}>Mark pitch complete</button>}</article>)}</div>}
  </section></>;
}

export function CertificateView() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    void read<Certificate[]>("/api/certificates/mine", controller.signal).then(data => { if (!controller.signal.aborted) setCertificates(data); }).catch(error => { if (!controller.signal.aborted) setError(error.message); }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  async function download(id: string) {
    try {
      const response = await gatewayRequest(`/api/certificates/${id}/download`);
      if (!response.ok) throw new Error("The certificate could not be downloaded.");
      const url = URL.createObjectURL(await response.blob()); const link = document.createElement("a");
      link.href = url; link.download = `certificate-${id}.pdf`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) { setError(error instanceof Error ? error.message : "Download failed."); }
  }
  return <><Heading title="Certificate of Participation" description="Official certificates issued to your account." /><section className="card">{!certificates.length ? <Notice loading={loading} error={error} empty="No certificate has been issued yet. Certificates appear after results are published and generation completes." /> : <div className="card-pad">{error && <p role="alert">{error}</p>}{certificates.map(certificate => <article key={certificate.id} style={{ marginBottom: 24 }}><h3>{certificate.details.eventName}</h3><p>{certificate.details.recipientName} · {certificate.details.teamName}</p><p className="subtle">{certificate.type} · {certificate.details.issuedAt?.slice(0, 10)}</p><button className="btn primary" onClick={() => void download(certificate.id)}>Download PDF</button></article>)}</div>}</section></>;
}
