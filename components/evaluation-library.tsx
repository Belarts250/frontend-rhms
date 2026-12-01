"use client";

import { confirmAction } from "./confirm-action";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { gatewayRequest } from "./auth-client";
import { usePortal } from "./portal-context";
import { PortalIcon } from "./portal-icons";
import { TablePagination, useTablePagination } from "./table-pagination";

type Template = { id: string; name: string; stage: string; active: boolean };
type Team = { id: string; name: string; projectName: string; stage: string };
type RubricItem = { id: string; name: string; maxPoints: number; section: string; grades: Array<{ gradeLetter: string; points: number }> };
type Stage = "IDEATION" | "PROTOTYPE" | "FINAL";
const stageLabels: Record<string, string> = { IDEATION: "Ideation to first prototype", PROTOTYPE: "Second prototype", FINAL: "Final evaluation" };

export function EvaluationLibrary() {
  const { has, setPage, addToast, uploadEvaluationTemplate } = usePortal();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [currentStage, setCurrentStage] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Template | null>(null);
  const [rubricItems, setRubricItems] = useState<RubricItem[]>([]);
  const [rubricLoading, setRubricLoading] = useState(false);
  const [rubricError, setRubricError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [stage, setStage] = useState<Stage>("IDEATION");
  const [uploading, setUploading] = useState(false);
  const [activating, setActivating] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [teamsError, setTeamsError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const canViewTemplates = has("scoring.view");
  const canManageTemplates = has("evaluation_templates.manage");
  const canViewTeams = has("teams.view");
  const filteredTemplates = templates.filter(template => filter === "all" || (filter === "active" ? template.active : !template.active));
  const filteredTeams = teams.filter(team => `${team.name} ${team.projectName}`.toLowerCase().includes(search.toLowerCase().trim()));
  const teamPage = useTablePagination("evaluationLibraryTeams", filteredTeams, 5);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true); setError(""); setTeamsError("");
    try {
      const response = await gatewayRequest("/api/events/current", { signal, suppressErrorToast: true });
      if (response.status === 404) { if (!signal?.aborted) { setTemplates([]); setTeams([]); setCurrentStage(""); } return; }
      if (!response.ok) throw new Error("Unable to load the current hackathon.");
      const event = await response.json() as { id: string; currentStage: string };
      const [templateResponse, teamResponse] = await Promise.all([
        canViewTemplates ? gatewayRequest(`/api/evaluation-templates?eventId=${encodeURIComponent(event.id)}`, { signal, suppressErrorToast: true }) : null,
        canViewTeams ? gatewayRequest(`/api/teams?eventId=${encodeURIComponent(event.id)}`, { signal, suppressErrorToast: true }) : null,
      ]);
      if (templateResponse && !templateResponse.ok) throw new Error("Unable to load evaluation templates. Please try again.");
      const loadedTemplates = templateResponse ? await templateResponse.json() as Template[] : [];
      const loadedTeams = teamResponse?.ok ? await teamResponse.json() as Team[] : [];
      if (!signal?.aborted) {
        setCurrentStage(event.currentStage); setTemplates(loadedTemplates); setTeams(loadedTeams);
        if (teamResponse && !teamResponse.ok) setTeamsError("Unable to load teams. Please refresh and try again.");
      }
    } catch (failure) { if (!signal?.aborted) setError(failure instanceof Error ? failure.message : "Unable to load the library."); }
    finally { if (!signal?.aborted) setLoading(false); }
  }, [canViewTeams, canViewTemplates]);

  useEffect(() => { const controller = new AbortController(); const timer = window.setTimeout(() => void load(controller.signal), 0); return () => { window.clearTimeout(timer); controller.abort(); }; }, [load]);

  useEffect(() => {
    if (!selected) return;
    const controller = new AbortController();
    async function read<T>(path: string): Promise<T> { const response = await gatewayRequest(path, { signal: controller.signal, suppressErrorToast: true }); if (!response.ok) throw new Error("Unable to load rubric criteria."); return response.json() as Promise<T>; }
    const timer = window.setTimeout(() => {
      setRubricLoading(true); setRubricError(""); setRubricItems([]);
      void (async () => {
        try {
          const sections = await read<Array<{ id: string; name: string }>>(`/api/rubric/sections?templateId=${encodeURIComponent(selected!.id)}`);
          const items = (await Promise.all(sections.map(async section => {
            const groups = await read<Array<{ id: string; name: string }>>(`/api/rubric/groups?sectionId=${encodeURIComponent(section.id)}`);
            return (await Promise.all(groups.map(async group => {
              const criteria = await read<Array<{ id: string; name: string; maxPoints: number }>>(`/api/scoring-items?groupId=${encodeURIComponent(group.id)}`);
              return Promise.all(criteria.map(async item => ({ ...item, section: `${section.name} / ${group.name}`, grades: await read<RubricItem["grades"]>(`/api/scoring-item-grades?scoringItemId=${encodeURIComponent(item.id)}`) })));
            }))).flat();
          }))).flat();
          if (!controller.signal.aborted) setRubricItems(items);
        } catch (failure) { if (!controller.signal.aborted) setRubricError(failure instanceof Error ? failure.message : "Unable to load rubric criteria."); }
        finally { if (!controller.signal.aborted) setRubricLoading(false); }
      })();
    }, 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [selected]);

  async function upload() {
    if (!file || uploading || !canManageTemplates) return;
    if (!await confirmAction(`Upload ${file.name} as an evaluation template?`)) return;
    setUploading(true);
    try {
      const result = await uploadEvaluationTemplate(file, stage);
      if (!result.success) { addToast("Template not uploaded", result.message || "Please try again.", "error"); return; }
      setFile(null); if (input.current) input.current.value = "";
      await load();
    } finally { setUploading(false); }
  }

  async function activate(template: Template) {
    if (!canManageTemplates || activating || !await confirmAction(`Activate ${template.name} for ${stageLabels[template.stage] || template.stage}? This replaces the current active rubric for that stage.`)) return;
    setActivating(template.id);
    try {
      const response = await gatewayRequest(`/api/evaluation-templates/${encodeURIComponent(template.id)}/activate`, { method: "PATCH", suppressErrorToast: true });
      if (!response.ok) { const message = await response.text(); throw new Error(message || "Unable to activate the rubric."); }
      addToast("Template activated", `${template.name} is active for its stage.`); await load();
    } catch (failure) { addToast("Template not activated", failure instanceof Error ? failure.message : "Please try again.", "error"); }
    finally { setActivating(null); }
  }

  function downloadSample() {
    const csv = "section,group,criterion,max_points,A,B,C,D,E\r\nInnovation,Originality,Novelty,10,10,8,6,4,2\r\nInnovation,Originality,Impact,10,10,8,6,4,2\r\n";
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "evaluation-rubric-example.csv"; document.body.appendChild(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className="evaluation-library">
    <header className="evaluation-banner"><span className="evaluation-kicker">Evaluation templates</span><h2>Evaluation Template Library</h2><p>Manage evaluation rubrics for each stage of the hackathon.</p></header>
    {canManageTemplates && <section className="evaluation-upload" onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); if (!uploading && event.dataTransfer.files[0]) setFile(event.dataTransfer.files[0]); }}>
      <div className="evaluation-upload-copy"><span className="evaluation-icon"><PortalIcon name="upload" /></span><div><h3>Upload a new evaluation template</h3><p>Choose a rubric and select its evaluation stage. Criteria must include points for grades A–E.</p><div className="evaluation-formats"><span>XLSX</span><span>XLS</span><span>DOCX</span><span>CSV</span></div><button className="btn small" type="button" onClick={downloadSample}>Download sample CSV</button></div></div>
      <div className="evaluation-upload-actions"><label htmlFor="evaluation-upload-stage">Evaluation stage</label><select id="evaluation-upload-stage" className="select" value={stage} disabled={uploading} onChange={event => setStage(event.target.value as Stage)}>{Object.entries(stageLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
        <input ref={input} className="evaluation-file-input" type="file" accept=".xlsx,.xls,.csv,.docx" aria-label="Choose evaluation template file" onChange={event => setFile(event.target.files?.[0] ?? null)} />
        <button className="btn" type="button" disabled={uploading} onClick={() => input.current?.click()}><PortalIcon name="upload" /> Choose file</button><small>or drag and drop a file</small>
      </div>
      {file && <div className="evaluation-upload-selection"><span title={file.name}>{file.name}</span><button className="btn small" type="button" disabled={uploading} onClick={() => { setFile(null); if (input.current) input.current.value = ""; }}>Remove</button><button className="btn primary small" type="button" disabled={uploading} onClick={() => void upload()}>{uploading ? "Uploading…" : "Upload template"}</button></div>}
    </section>}
    <section aria-labelledby="evaluation-templates-heading"><div className="evaluation-section-heading"><div><h3 id="evaluation-templates-heading">Available evaluation templates</h3><p>Rubrics for this hackathon.</p></div><div className="evaluation-filters" aria-label="Filter templates">{(["all", "active", "inactive"] as const).map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div></div>
      {error ? <p className="notice" role="alert">{error} <button type="button" className="btn small" onClick={() => void load()}>Retry</button></p> : !canViewTemplates ? <p className="notice">You need permission to view evaluation templates.</p> : loading ? <p className="notice" role="status">Loading templates…</p> : filteredTemplates.length ? <div className="evaluation-template-grid">{filteredTemplates.map(template => <article key={template.id} className="evaluation-template-card"><div className="evaluation-template-top"><span className="evaluation-icon"><PortalIcon name="file" /></span><span className={`badge ${template.active ? "success" : "neutral"}`}>{template.active ? "Active" : "Inactive"}</span></div><h4>{template.name}</h4><p>{stageLabels[template.stage] || template.stage}</p><div className="evaluation-template-actions"><button className="btn small" type="button" onClick={() => setSelected(template)}>View details</button>{canManageTemplates && !template.active && <button className="btn primary small" type="button" disabled={activating !== null} onClick={() => void activate(template)}>{activating === template.id ? "Activating…" : "Activate"}</button>}{has("scoring.view") && <button className="btn small" type="button" onClick={() => setPage("scoring")}>View evaluations <PortalIcon name="arrowRight" /></button>}</div></article>)}</div> : <p className="notice">No {filter === "all" ? "" : `${filter} `}templates are available for this hackathon.</p>}
    </section>
    {canViewTeams && <section className="card evaluation-team-card"><div className="evaluation-section-heading evaluation-team-heading"><div><h3>Teams in this hackathon</h3><p>Registered teams and their projects.</p></div><input className="input evaluation-search" type="search" aria-label="Search teams" placeholder="Search teams or projects…" value={search} onChange={event => setSearch(event.target.value)} /></div>
      {teamsError ? <p className="notice" role="alert">{teamsError}</p> : <><div className="table-scroll" tabIndex={0} role="region" aria-label="Hackathon teams"><table><thead><tr><th>Team name</th><th>Project title</th><th>Current evaluation stage</th><th>Registration status</th></tr></thead><tbody>{teamPage.items.map(team => <tr key={team.id}><td><strong>{team.name}</strong></td><td>{team.projectName || "—"}</td><td>{stageLabels[currentStage] || currentStage || "—"}</td><td><span className="badge neutral">{team.stage.replaceAll("_", " ")}</span></td></tr>)}{!teamPage.items.length && <tr><td colSpan={4}><div className="empty"><strong>{loading ? "Loading teams…" : search ? "No matching teams" : "No teams are registered for this hackathon."}</strong></div></td></tr>}</tbody></table></div><TablePagination pagination={teamPage} itemLabel="teams" /></>}
    </section>}
    {selected && <div className="modal-backdrop open" role="dialog" aria-modal="true" aria-label="Template details" onClick={event => { if (event.target === event.currentTarget) setSelected(null); }}><div className="modal"><div className="modal-head"><div><h3>{selected.name}</h3><p>Evaluation template</p></div><button className="icon-btn" type="button" aria-label="Close template details" onClick={() => setSelected(null)}><PortalIcon name="x" /></button></div><div className="modal-body"><p><strong>Stage:</strong> {stageLabels[selected.stage] || selected.stage}</p><p><strong>Status:</strong> {selected.active ? "Active" : "Inactive"}</p><h4>Rubric criteria</h4>{rubricLoading ? <p role="status">Loading criteria…</p> : rubricError ? <p role="alert">{rubricError}</p> : rubricItems.length ? <div className="rubric-preview-scroll" role="region" aria-label="Rubric criteria" tabIndex={0}><table className="rubric-preview-table"><thead><tr><th>Criterion</th><th>Maximum</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody>{Array.from(new Set(rubricItems.map(item => item.section))).map(section => <React.Fragment key={section}><tr className="rubric-preview-group"><th colSpan={7}>{section}</th></tr>{rubricItems.filter(item => item.section === section).map(item => <tr key={item.id}><td>{item.name}</td><td>{item.maxPoints}</td>{["A", "B", "C", "D", "E"].map(letter => <td key={letter}>{item.grades.find(grade => grade.gradeLetter === letter)?.points ?? "—"}</td>)}</tr>)}</React.Fragment>)}</tbody></table></div> : <p>No criteria are available for this rubric.</p>}</div><div className="modal-foot"><button className="btn" type="button" onClick={() => setSelected(null)}>Close</button></div></div></div>}
  </div>;
}
