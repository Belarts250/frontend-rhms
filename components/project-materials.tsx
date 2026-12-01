"use client";

import { confirmAction } from "./confirm-action";

import { useCallback, useEffect, useRef, useState } from "react";
import { gatewayRequest } from "./auth-client";
import { usePortal } from "./portal-context";
import { TablePagination, useTablePagination } from "./table-pagination";

const subjectPrefix = "Project materials: ";
type Material = { id: number; name: string; quantity: string; unit: string };
type Team = { id: string; name: string; projectName?: string };
type MaterialRequest = { id: number; subject: string; message: string; status: "OPEN" | "ANSWERED"; reply?: string; createdAt: string };

export function ProjectMaterialsView() {
  const { currentUser, has, addToast } = usePortal();
  const [team, setTeam] = useState<Team | null>(null);
  const [requests, setRequests] = useState<MaterialRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [materials, setMaterials] = useState<Material[]>([{ id: 0, name: "", quantity: "1", unit: "pieces" }]);
  const [purpose, setPurpose] = useState("");
  const [neededBy, setNeededBy] = useState("");
  const [selected, setSelected] = useState<MaterialRequest | null>(null);
  const nextId = useRef(1);
  const submitting = useRef(false);
  const allowed = currentUser.role === "student" && has("support.view");
  const canSubmit = allowed && has("support.create");
  const history = useTablePagination("projectMaterials", requests);
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      const eventResponse = await gatewayRequest("/api/events/current", { signal });
      if (eventResponse.status === 404) { setTeam(null); setRequests([]); return; }
      if (!eventResponse.ok) throw new Error("Unable to load the active hackathon.");
      const event = await eventResponse.json() as { id: string };
      const teamResponse = await gatewayRequest(`/api/teams/mine?eventId=${encodeURIComponent(event.id)}`, { signal });
      if (teamResponse.status === 404) { setTeam(null); setRequests([]); return; }
      if (!teamResponse.ok) throw new Error("Unable to load your project team.");
      const ownTeam = await teamResponse.json() as Team;
      if (signal?.aborted) return;
      setTeam(ownTeam);
      const response = await gatewayRequest(`/api/support/requests?teamId=${encodeURIComponent(ownTeam.id)}&page=0&size=100`, { signal });
      if (!response.ok) throw new Error("Unable to load material requests. Refresh to try again.");
      const data = await response.json() as { entries: MaterialRequest[] };
      if (!signal?.aborted) {
        const recent = data.entries.filter(request => request.subject.startsWith(subjectPrefix));
        setRequests(recent);
        setSelected(previous => previous ? recent.find(request => request.id === previous.id) ?? previous : null);
      }
    } catch (failure) {
      if (!signal?.aborted) setError(failure instanceof Error ? failure.message : "Unable to load project materials.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!allowed) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => { void load(controller.signal); }, 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [allowed, load]);

  function updateMaterial(id: number, field: keyof Omit<Material, "id">, value: string) {
    setMaterials(previous => previous.map(item => item.id === id ? { ...item, [field]: value } : item));
  }

  function addMaterial() {
    const id = nextId.current++;
    setMaterials(previous => previous.length < 10 ? [...previous, { id, name: "", quantity: "1", unit: "pieces" }] : previous);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || !team || submitting.current) return;
    if (!purpose.trim() || materials.some(item => !item.name.trim() || !Number.isInteger(Number(item.quantity)) || Number(item.quantity) < 1 || Number(item.quantity) > 100000) || neededBy && neededBy < today) {
      addToast("Check the request", "Enter each material, a valid quantity, and the project purpose. Choose today or a future date.", "error");
      return;
    }
    if (!await confirmAction("Submit this project materials request?")) return;
    const message = [
      `Project: ${team.projectName || team.name}`,
      `Team: ${team.name}`,
      `Needed by: ${neededBy || "Not specified"}`,
      "", "Materials requested:",
      ...materials.map((item, index) => `${index + 1}. ${item.name.trim()} — ${item.quantity} ${item.unit}`),
      "", "Project purpose:", purpose.trim(),
    ].join("\n");
    submitting.current = true;
    setSaving(true);
    try {
      const response = await gatewayRequest("/api/support/requests", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamId: team.id, subject: (subjectPrefix + (team.projectName || team.name)).slice(0, 200), message }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null) as { message?: string } | null;
        throw new Error(body?.message || "Unable to submit the material request.");
      }
      const created = await response.json() as MaterialRequest;
      setSelected(created);
      setMaterials([{ id: nextId.current++, name: "", quantity: "1", unit: "pieces" }]);
      setPurpose(""); setNeededBy("");
      addToast("Material request submitted", "Your request has been sent to project support. You can track the response below.");
      await load();
    } catch (failure) {
      addToast("Request not submitted", failure instanceof Error ? failure.message : "Please try again.", "error");
    } finally { submitting.current = false; setSaving(false); }
  }

  if (!allowed) return <p className="notice">You need permission to view student project material requests.</p>;

  return <>
    <div className="page-head"><div><h2>Project Materials</h2><p>Request the equipment, supplies, or software your project needs.</p></div>
      <button className="btn" type="button" disabled={loading || saving} onClick={() => void load()}>Refresh</button></div>
    {error && <p className="notice" role="alert">{error}</p>}
    {loading && <p className="notice" role="status">Loading your project and material requests…</p>}
    {!loading && !error && !team && <p className="notice">Join or register a team in the active hackathon to request project materials.</p>}
    {team && canSubmit && <section className="card materials-form-card">
      <div className="card-head"><div><h3>Submit a material request</h3><p>{team.name}{team.projectName ? ` · ${team.projectName}` : ""}</p></div></div>
      <form className="card-pad" onSubmit={event => void submit(event)}>
        <fieldset disabled={saving} className="materials-fieldset">
          <legend>Materials needed</legend>
          <div className="materials-items">{materials.map((item, index) => <div className="materials-item" key={item.id}>
            <div className="form-field"><label htmlFor={`material-${item.id}`}>Material {index + 1}</label><input id={`material-${item.id}`} className="input" required maxLength={150} placeholder="e.g. Arduino Uno" value={item.name} onChange={event => updateMaterial(item.id, "name", event.target.value)} /></div>
            <div className="form-field"><label htmlFor={`quantity-${item.id}`}>Quantity</label><input id={`quantity-${item.id}`} className="input" type="number" inputMode="numeric" required min={1} max={100000} step={1} value={item.quantity} onChange={event => updateMaterial(item.id, "quantity", event.target.value)} /></div>
            <div className="form-field"><label htmlFor={`unit-${item.id}`}>Unit</label><select id={`unit-${item.id}`} className="select" value={item.unit} onChange={event => updateMaterial(item.id, "unit", event.target.value)}>{["pieces", "sets", "packs", "meters", "licenses", "hours"].map(unit => <option key={unit}>{unit}</option>)}</select></div>
            <button className="btn small" type="button" aria-label={`Remove material ${index + 1}`} disabled={materials.length === 1} onClick={() => setMaterials(previous => previous.filter(row => row.id !== item.id))}>Remove</button>
          </div>)}</div>
          <button className="btn small" type="button" disabled={materials.length >= 10} onClick={addMaterial}>Add material</button>
          <div className="form-grid materials-details">
            <div className="form-field"><label htmlFor="materials-needed-by">Needed by (optional)</label><input id="materials-needed-by" className="input" type="date" min={today} value={neededBy} onChange={event => setNeededBy(event.target.value)} /></div>
            <div className="form-field full"><label htmlFor="materials-purpose">How will these materials help your project?</label><textarea id="materials-purpose" className="textarea" required maxLength={3000} value={purpose} onChange={event => setPurpose(event.target.value)} /></div>
          </div>
          <p className="subtle">Your request goes to project support. A response does not guarantee the materials are available.</p>
          <button className="btn primary" type="submit">{saving ? "Submitting…" : "Submit material request"}</button>
        </fieldset>
      </form>
    </section>}
    {team && !canSubmit && <p className="notice">You can view requests. Submitting a request requires the Create support request permission.</p>}
    {team && <section className="card materials-history">
      <div className="card-head"><div><h3>Recent project requests</h3><p>Track material requests and support responses for your team.</p></div></div>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Material request history"><table><thead><tr><th>Request</th><th>Submitted</th><th>Status</th><th>Details</th></tr></thead><tbody>
        {history.items.map(request => <tr key={request.id}><td>{request.subject.slice(subjectPrefix.length)}</td><td>{new Date(request.createdAt).toLocaleDateString()}</td><td><span className="status">{request.status === "ANSWERED" ? "Answered" : "Open"}</span></td><td><button className="btn small" type="button" onClick={() => setSelected(request)}>View request</button></td></tr>)}
        {!loading && !requests.length && <tr><td colSpan={4}><div className="empty"><strong>No material requests yet</strong><span>Your submitted requests will appear here.</span></div></td></tr>}
      </tbody></table></div>
      <TablePagination pagination={history} itemLabel="material requests" />
    </section>}
    {selected && <section className="card materials-history" aria-label="Material request details"><div className="card-head"><div><h3>{selected.subject}</h3><p>{selected.status === "ANSWERED" ? "Answered" : "Awaiting response"}</p></div><button className="btn small" type="button" onClick={() => setSelected(null)}>Close details</button></div><div className="card-pad"><p className="materials-request-text">{selected.message}</p>{selected.reply && <div className="notice"><strong>Support response</strong><p className="materials-request-text">{selected.reply}</p></div>}</div></section>}
  </>;
}
