"use client";

import { confirmAction } from "./confirm-action";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { usePortal } from "./portal-context";
import { CLASS_GROUPS, ClassGroupSelect, isClassGroup } from "./class-group-select";
import { ReportsView } from "./reports-view";
import { DashboardView } from "./dashboard-view";
import { EvaluationLibrary } from "./evaluation-library";
import { ProjectMaterialsView } from "./project-materials";
import { MyTeamView, MentorInfoView, AssignedTeamsView, ScoringView, CertificateView, HandoffView } from "./live-workspace";
import { PortalIcon } from "./portal-icons";
import { gatewayRequest } from "./auth-client";
import { memberClassLabel, type RosterMember } from "./team-roster";
import { TablePagination, useTablePagination } from "./table-pagination";
import {
  roleNames,
  PERMISSION_CATALOG,
  studentProfileDefaults,
} from "./portal-data";

export function PortalViewRouter() {
  const { page } = usePortal();

  switch (page) {
    case "dashboard":
      return <DashboardView />;
    case "teamRegistration":
      return <TeamRegistrationView />;
    case "myTeam":
      return <MyTeamView />;
    case "projectMaterials":
      return <ProjectMaterialsView />;
    case "mentorInfo":
      return <MentorInfoView />;
    case "teams":
      return <TeamsView key="teams" />;
    case "submittedTeams":
      return <TeamsView key="submittedTeams" submitted />;
    case "assignedTeams":
      return <AssignedTeamsView />;
    case "schedule":
      return <ScheduleView />;
    case "handoff":
      return <HandoffView />;
    case "messages":
      return <MessagesView />;
    case "support":
      return <SupportView />;
    case "announcements":
      return <AnnouncementsView />;
    case "evaluationTeam":
      return <EvaluationTeamView />;
    case "assignedEvaluations":
      return <ScoringView assigned />;
    case "scoring":
      return <ScoringView />;
    case "results":
      return <ResultsView />;
    case "certificate":
      return <CertificateView />;
    case "userManagement":
      return <UserManagementView />;
    case "studentProfiles":
      return <StudentProfilesView />;
    case "studentProfile":
      return <StudentProfileView />;
    case "roles":
      return <RolesView />;
    case "eventSetup":
      return <EventSetupView />;
    case "scoringSetup":
      return <EvaluationLibrary />;
    case "mentorAssignment":
      return <MentorAssignmentView />;
    case "settings":
      return <SettingsView />;
    case "audit":
      return <AuditView />;
    case "reports":
    case "reportStudents":
    case "reportMentors":
    case "reportEvaluators":
      return <ReportsView activeSubpage="reports" />;
    case "hackathonHistory":
      return <HackathonHistoryView />;
    case "profile":
      return <ProfileView />;
    default:
      return <DashboardView />;
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function PageHead({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-head">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {children && <div className="page-actions">{children}</div>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Ready: "success",
    Published: "success",
    Answered: "success",
    Submitted: "success",
    Qualified: "success",
    Shortlisted: "success",
    Open: "warning",
    Pending: "warning",
    Waitlist: "warning",
    "Needs review": "warning",
    Active: "accent",
    Upcoming: "neutral",
    Complete: "success",
    Draft: "neutral",
    Inactive: "neutral",
  };
  return <span className={`badge ${map[status] || "neutral"}`}>{status}</span>;
}

// ─── 1. Dashboard ─────────────────────────────────────────────────────────────

type DashboardEvent = {
  id: string;
  name: string;
  startDate?: string;
  currentStage: string;
  schedule: Array<{ id: string; stage: string; startDate: string; endDate: string }>;
};

type DashboardTeam = { id: string; name?: string; projectName?: string; category?: string; stage: string };
type DashboardActivity = { icon: string; title: string; detail: string; occurredAt: string };
type DashboardUser = { id: string; name: string; email: string; role: string };
type DashboardAuditEntry = { actorUserId?: string; activity: string; details?: string; createdAt: string };

function dashboardDate(value?: string) {
  if (!value) return "Date not set";
  return new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
}

function stageLabel(value?: string) {
  return value ? value.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase()) : "Not configured";
}

function detailValue(details: string | undefined, key: string) {
  return details?.match(new RegExp(`(?:^|[,;\\s])${key}=([^,;]+)`, "i"))?.[1]?.trim();
}

function humanizeAuditActivity(entry: DashboardAuditEntry, teams: DashboardTeam[], users: DashboardUser[], event: DashboardEvent | null): DashboardActivity {
  const activity = entry.activity.trim();
  const normalized = activity.toLowerCase();
  const teamId = detailValue(entry.details, "teamId");
  const userId = detailValue(entry.details, "userId") || detailValue(entry.details, "evaluatorId");
  const recordedName = detailValue(entry.details, "name");
  const role = detailValue(entry.details, "role");
  const teamName = teams.find((team) => team.id === teamId)?.name;
  const userName = users.find((user) => user.id === userId)?.name;

  if (normalized === "team.admin_created" || normalized === "team.created") {
    return {
      icon: "team",
      title: "New team registered",
      detail: teamName ? `${teamName} joined ${event?.name || "the hackathon"}.` : `A team joined ${event?.name || "the hackathon"}.`,
      occurredAt: entry.createdAt,
    };
  }

  if (normalized === "scoring.evaluator_assigned" || normalized === "evaluator.assigned") {
    return {
      icon: "score",
      title: "Evaluator assigned",
      detail: teamName
        ? `${userName || "An evaluator"} was assigned to evaluate ${teamName}.`
        : "An evaluator was assigned to a registered team.",
      occurredAt: entry.createdAt,
    };
  }

  if (normalized === "user_invited" || normalized === "user.invited") {
    const roleLabel = role ? stageLabel(role) : "portal member";
    return {
      icon: "users",
      title: "User invited",
      detail: userName ? `${userName} was invited as ${roleLabel}.` : `A ${roleLabel.toLowerCase()} was invited to the portal.`,
      occurredAt: entry.createdAt,
    };
  }

  if (normalized === "user_deleted" || normalized === "user.deactivated") {
    return {
      icon: "users",
      title: "User removed",
      detail: recordedName ? `${recordedName} was removed from the portal.` : "A user was removed from the portal.",
      occurredAt: entry.createdAt,
    };
  }

  if (normalized.includes("announcement")) {
    return { icon: "bell", title: "Announcement updated", detail: "An announcement was published or updated.", occurredAt: entry.createdAt };
  }

  return {
    icon: "clock",
    title: activity.replaceAll("_", " ").replaceAll(".", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
    detail: "Administrative activity was recorded.",
    occurredAt: entry.createdAt,
  };
}

// ─── 2. Team Registration ─────────────────────────────────────────────────────

function TeamRegistrationView() {
  type LiveEvent = { id: string; name: string };
  type LiveTeam = {
    id: string;
    eventId: string;
    name: string;
    projectName: string;
    projectSummary: string;
    category: string;
    leadUserId: string;
    stage: string;
    memberUserIds: string[];
    roster?: RosterMember[];
    sdgTags: number[];
  };
  type TeamMember = { id: string; name: string; email: string; classLevel?: string | null };
  type Profile = { classLevel?: string | null; interests?: string | null; skills?: string | null; bio?: string | null; helpNeeded?: string | null };
  type MemberRow = { email: string; resolved?: TeamMember; error?: string };

  const { currentUser, addToast, has } = usePortal();
  const [event, setEvent] = useState<LiveEvent | null>(null);
  const [existingTeam, setExistingTeam] = useState<LiveTeam | null>(null);
  const [teamName, setTeamName] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectSummary, setProjectSummary] = useState("");
  const [category, setCategory] = useState("Software");
  const [sdgTags, setSdgTags] = useState<number[]>([]);
  const [classLevel, setClassLevel] = useState("");
  const [profile, setProfile] = useState<Profile>({});
  const [members, setMembers] = useState<MemberRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const sdgOptions = [
    [1, "No Poverty"], [2, "Zero Hunger"], [3, "Good Health and Well-being"], [4, "Quality Education"],
    [5, "Gender Equality"], [6, "Clean Water and Sanitation"], [7, "Affordable and Clean Energy"],
    [8, "Decent Work and Economic Growth"], [9, "Industry, Innovation and Infrastructure"],
    [10, "Reduced Inequalities"], [11, "Sustainable Cities and Communities"], [12, "Responsible Consumption and Production"],
    [13, "Climate Action"], [14, "Life Below Water"], [15, "Life on Land"], [16, "Peace, Justice and Strong Institutions"],
    [17, "Partnerships for the Goals"],
  ] as const;
  const categories = ["Software", "AI / ML", "Embedded / IoT", "HealthTech", "Climate", "FinTech", "Education", "Other"];

  const loadRegistration = useCallback(async () => {
    setLoading(true);
    try {
      const [eventResponse, profileResponse] = await Promise.all([
        gatewayRequest("/api/events/current"),
        gatewayRequest("/api/auth/student-profiles/me"),
      ]);
      if (!eventResponse.ok) throw new Error("No current hackathon is available for team registration.");
      const currentEvent = await eventResponse.json() as LiveEvent;
      setEvent(currentEvent);
      if (profileResponse.ok) {
        const currentProfile = await profileResponse.json() as Profile;
        setProfile(currentProfile);
        setClassLevel(currentProfile.classLevel || "");
      }
      const teamResponse = await gatewayRequest(`/api/teams/mine?eventId=${encodeURIComponent(currentEvent.id)}&includeRoster=true`);
      if (teamResponse.status === 404) {
        setExistingTeam(null);
        setMembers([]);
        return;
      }
      if (!teamResponse.ok) throw new Error("Unable to load your team registration.");
      const team = await teamResponse.json() as LiveTeam;
      setExistingTeam(team);
      setTeamName(team.name);
      setProjectName(team.projectName);
      setProjectSummary(team.projectSummary);
      setCategory(team.category || "Other");
      setSdgTags(team.sdgTags || []);
      setMembers([]);
    } catch (error) {
      console.error("Unable to load team registration.", error);
      addToast("Registration unavailable", error instanceof Error ? error.message : "Unable to load team registration.", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadRegistration(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadRegistration]);

  const canSaveTeam = !existingTeam || existingTeam.leadUserId === currentUser.id;

  async function resolveMember(index: number) {
    const email = members[index]?.email.trim().toLowerCase();
    if (!email) {
      setMembers((rows) => rows.map((row, position) => position === index ? { ...row, error: "Enter a student email first." } : row));
      return;
    }
    if (email === currentUser.email.toLowerCase()) {
      setMembers((rows) => rows.map((row, position) => position === index ? { ...row, error: "You are already the team lead." } : row));
      return;
    }
    try {
      const response = await gatewayRequest(`/api/auth/team-members?email=${encodeURIComponent(email)}`, { suppressErrorToast: true });
      if (!response.ok) throw new Error("Student lookup unavailable");
      const entries = await response.json() as TeamMember[];
      const person = entries[0];
      const alreadySelected = person && members.some((member, position) => position !== index && member.resolved?.id === person.id);
      setMembers((rows) => rows.map((row, position) => position === index
        && row.email.trim().toLowerCase() === email
        ? person && !alreadySelected ? { email: person.email, resolved: person } : { ...row, error: alreadySelected ? "This student is already in the team." : "No active student account was found for that email." }
        : row));
    } catch (error) {
      console.error("Unable to resolve team member.", error);
      setMembers((rows) => rows.map((row, position) => position === index ? { ...row, error: "Unable to look up that student." } : row));
    }
  }

  async function saveRegistration() {
    if (!event || !canSaveTeam || saving) return;
    if (!isClassGroup(classLevel)) {
      addToast("Class group required", "Save your class or year before registering a team.", "error");
      return;
    }
    if (!teamName.trim() || !projectName.trim() || !projectSummary.trim() || !category || sdgTags.length === 0) {
      addToast("Registration incomplete", "Add a team name, project details, category, and at least one SDG goal.", "error");
      return;
    }
    if (!existingTeam && (members.length === 0 || members.some((member) => !member.resolved))) {
      addToast("Resolve team members", "Each team member must be selected from an active student account before saving.", "error");
      return;
    }
    const roster = existingTeam?.roster ?? members.map(member => member.resolved!);
    const missingClass = roster.find(member => member.id !== currentUser.id && !isClassGroup(member.classLevel || ""));
    if (missingClass) {
      addToast("Class group required", `${missingClass.name || "A team member"} needs to select a class in their student profile.`, "error");
      return;
    }
    const savePrompt = existingTeam && existingTeam.stage !== "DRAFT"
      ? `Save changes to ${teamName.trim()}? The team will return to draft and must be submitted again.`
      : `${existingTeam ? "Save changes to" : "Register"} ${teamName.trim()}?`;
    if (!await confirmAction(savePrompt)) return;
    setSaving(true);
    try {
      const profileResponse = await gatewayRequest("/api/auth/student-profiles/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classLevel: classLevel.trim(),
          interests: profile.interests || null,
          skills: profile.skills || null,
          bio: profile.bio || null,
          helpNeeded: profile.helpNeeded || null,
        }),
      });
      if (!profileResponse.ok) throw new Error("Your class group could not be saved.");
      const payload = {
        name: teamName.trim(),
        projectName: projectName.trim(),
        projectSummary: projectSummary.trim(),
        category,
        sdgTags,
      };
      const response = await gatewayRequest(existingTeam ? `/api/teams/${existingTeam.id}` : "/api/teams", {
        method: existingTeam ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(existingTeam ? payload : {
          ...payload,
          eventId: event.id,
          leadUserId: currentUser.id,
          memberUserIds: [currentUser.id, ...members.map((member) => member.resolved!.id)],
        }),
      });
      if (!response.ok) throw new Error(await response.text() || "Team Service rejected the registration.");
      addToast(existingTeam ? "Team updated" : "Team registered", `${teamName.trim()} was saved.`);
      await loadRegistration();
    } catch (error) {
      console.error("Unable to save team registration.", error);
      addToast("Registration failed", error instanceof Error ? error.message : "Unable to save the team registration.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function submitRegistration() {
    if (!existingTeam || existingTeam.stage !== "DRAFT" || !canSaveTeam || saving) return;
    const savedTags = [...(existingTeam.sdgTags || [])].sort((left, right) => left - right).join(",");
    const selectedTags = [...sdgTags].sort((left, right) => left - right).join(",");
    if (teamName.trim() !== existingTeam.name || projectName.trim() !== existingTeam.projectName ||
        projectSummary.trim() !== existingTeam.projectSummary || category !== existingTeam.category ||
        classLevel !== (profile.classLevel || "") || savedTags !== selectedTags) {
      addToast("Save your changes", "Update the registration before submitting it for review.", "error");
      return;
    }
    if (!await confirmAction(`Submit ${existingTeam.name} for administrator review?`)) return;
    setSaving(true);
    try {
      const response = await gatewayRequest(`/api/teams/${encodeURIComponent(existingTeam.id)}/submit`, {
        method: "POST", suppressErrorToast: true,
      });
      if (!response.ok) throw new Error(await response.text() || "The team could not be submitted.");
      await loadRegistration();
      addToast("Team submitted", "Your project is now waiting for administrator review.");
    } catch (failure) {
      addToast("Submission failed", failure instanceof Error ? failure.message : "The team could not be submitted.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHead
        title="Team Registration"
        description="Register your project with active student accounts. Every member needs a class group."
      />

      <div className="grid two-col">
        <section className="card">
          <div className="card-head">
            <div>
              <h3>Project Details</h3>
              <p>Core information used during mentor review and evaluation.</p>
            </div>
            <StatusBadge status={existingTeam ? stageLabel(existingTeam.stage) : "Draft"} />
          </div>
          <div className="registration-card-pad">
            {loading ? <div className="empty"><strong>Loading team registration…</strong></div> : <>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="registration-class">Your class</label>
                <ClassGroupSelect id="registration-class" value={classLevel} onChange={setClassLevel} />
                <small className="subtle">Saved to your student profile and used in participation reporting.</small>
              </div>
              <div className="form-field">
                <label>Project Track</label>
                <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>Project Name</label>
                <input className="input" value={projectName} onChange={(e) => setProjectName(e.target.value)} />
              </div>
              <div className="form-field">
                <label>Team Name</label>
                <input className="input" value={teamName} onChange={(e) => setTeamName(e.target.value)} />
              </div>
              <div className="form-field full">
                <label>Project Summary</label>
                <textarea className="textarea" value={projectSummary} onChange={(e) => setProjectSummary(e.target.value)} placeholder="Describe the problem, your solution, and who it helps." />
              </div>
              <div className="form-field full">
                <label>SDG Goals</label>
                <div className="sdg-picker">
                  <div className="sdg-selected">
                    {sdgTags.map((tag) => (
                      <span key={tag} className="sdg-chip">
                        SDG {tag}: {sdgOptions.find(([id]) => id === tag)?.[1]}
                        <button
                          type="button"
                          onClick={() => setSdgTags((prev) => prev.filter((id) => id !== tag))}
                        >
                          <PortalIcon name="x" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="sdg-options">
                    {sdgOptions.map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={`sdg-option ${sdgTags.includes(id) ? "selected" : ""}`}
                        onClick={() => {
                          if (sdgTags.includes(id)) {
                            setSdgTags((prev) => prev.filter((tag) => tag !== id));
                          } else if (sdgTags.length < 3) {
                            setSdgTags((prev) => [...prev, id]);
                          }
                        }}
                      >
                        SDG {id}: {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="registration-members">
              <div className="registration-section-head">
                <div>
                  <h4>Team Members</h4>
                  <p>{existingTeam ? "Registered students and their class groups." : "Add students by email after they select a class in their profile."}</p>
                </div>
                {!existingTeam && <button className="btn soft small" type="button" disabled={members.length >= 5} onClick={() => setMembers((prev) => [...prev, { email: "" }])}><PortalIcon name="plus" /> Add Member</button>}
              </div>
              <div className="registration-member-list">
                {existingTeam ? (existingTeam.roster ?? []).map(member => (
                  <div key={member.id} className="registration-member-row"><div><strong>{member.name || "Student account"}{member.id === existingTeam.leadUserId && " (Team lead)"}</strong>
                    <div className="subtle">{memberClassLabel(member.id === currentUser.id && isClassGroup(classLevel) ? classLevel : member.classLevel)}</div></div></div>
                )) : <div className="registration-member-row"><div><strong>{currentUser.name} <span className="subtle">(Team lead)</span></strong><div className="subtle">{currentUser.email} · {memberClassLabel(classLevel)}</div></div></div>}
                {!existingTeam && members.map((member, index) => (
                  <div key={`${member.resolved?.id || member.email}-${index}`} className="registration-member-row">
                      <input className="input" placeholder="Student email" value={member.email} onChange={(e) => setMembers((rows) => rows.map((row, position) => position === index ? { email: e.target.value } : row))} onBlur={() => void resolveMember(index)} />
                      <button className="btn small" type="button" onClick={() => void resolveMember(index)}>Find student</button>
                      <button className="remove-member-btn" type="button" onClick={() => setMembers((rows) => rows.filter((_, position) => position !== index))}><PortalIcon name="trash" /></button>
                      {member.resolved && <div className="subtle">{member.resolved.name} · {memberClassLabel(member.resolved.classLevel)}</div>}
                      {member.error && <div className="form-error">{member.error}</div>}
                  </div>
                ))}
                {!existingTeam && members.length === 0 && <div className="subtle">Add up to five additional students. Your account is added automatically as the team lead.</div>}
              </div>
            </div>
            </>}
          </div>
        </section>

        <section className="card registration-summary-card">
          <div className="card-head">
            <div>
              <h3>Registration Status</h3>
              <p>Your submission readiness.</p>
            </div>
          </div>
          <div className="card-pad">
            <div className="score-total">
              <strong>Team Members</strong>
              <b>{existingTeam ? existingTeam.roster?.length ?? existingTeam.memberUserIds.length : members.length + 1}</b>
            </div>
            <div className="score-total">
              <strong>Your Class Group</strong>
              <b>{classLevel.trim() || "Required"}</b>
            </div>
            <div className="score-total">
              <strong>Readiness</strong>
              <b>{existingTeam ? stageLabel(existingTeam.stage) : "Draft"}</b>
            </div>
            <p className="subtle" style={{ marginTop: 12 }}>Mentors are assigned through the mentor workflow after registration. This form does not create a fake assignment.</p>
            <button
              className="btn primary"
              style={{ width: "100%", marginTop: 14 }}
              type="button"
              disabled={loading || saving || !canSaveTeam || !has("team_registration.manage")}
              onClick={() => void saveRegistration()}
            >
              <PortalIcon name="save" /> {saving ? "Saving…" : existingTeam ? "Update Registration" : "Register Team"}
            </button>
            {existingTeam?.stage === "DRAFT" && <button className="btn" type="button" style={{ width: "100%", marginTop: 8 }}
              disabled={loading || saving || !canSaveTeam || !has("team_registration.manage")}
              onClick={() => void submitRegistration()}><PortalIcon name="send" /> Submit for review</button>}
          </div>
        </section>
      </div>
    </>
  );
}

// ─── 3. My Team ───────────────────────────────────────────────────────────────

function TeamsView({ submitted = false }: { submitted?: boolean }) {
  type TeamRecord = {
    id: string;
    eventId: string;
    name: string;
    projectName: string;
    projectSummary: string;
    category: string;
    leadUserId: string;
    mentorUserId: string | null;
    stage: string;
    memberUserIds: string[];
    sdgTags: number[];
    roster?: RosterMember[];
  };
  const { has, users, setPaginationPage, filters, setFilter, setPage } = usePortal();
  const [teams, setTeams] = useState<TeamRecord[]>([]);
  const [search, setSearch] = useState("");
  const stageFilter = submitted ? "NEEDS REVIEW" : filters.teamStage || "all";
  const pageId = submitted ? "submittedTeams" : "teams";
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<TeamRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [teamMemberEmail, setTeamMemberEmail] = useState("");
  const [findingMember, setFindingMember] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState<RosterMember[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<TeamRecord | null>(null);
  const [draft, setDraft] = useState({ name: "", projectName: "", projectSummary: "", category: "", leadUserId: "", memberUserIds: [] as string[], sdgTags: [] as number[] });

  const loadTeams = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const eventResponse = await gatewayRequest("/api/events/current");
      if (!eventResponse.ok) throw new Error("No active event is available.");
      const event = await eventResponse.json() as { id: string };
      const teamsResponse = await gatewayRequest(`/api/teams?eventId=${encodeURIComponent(event.id)}&includeRoster=true`);
      if (!teamsResponse.ok) throw new Error("Team Service could not load the registered teams.");
      setTeams(await teamsResponse.json() as TeamRecord[]);
    } catch (loadError) {
      setTeams([]);
      setError(loadError instanceof Error ? loadError.message : "Unable to load teams.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadTeams(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadTeams]);

  const nameFor = useCallback((userId: string | null) => {
    if (!userId) return "Unassigned";
    return users.find((user) => user.id === userId)?.name || "Account unavailable";
  }, [users]);
  function openForm(team?: TeamRecord) {
    setTeamMemberEmail("");
    setSelectedStudents(team?.roster ?? []);
    setEditing(team || null);
    setDraft(team ? {
      name: team.name,
      projectName: team.projectName,
      projectSummary: team.projectSummary,
      category: team.category,
      leadUserId: team.leadUserId,
      memberUserIds: team.memberUserIds,
      sdgTags: team.sdgTags,
    } : { name: "", projectName: "", projectSummary: "", category: "", leadUserId: "", memberUserIds: [], sdgTags: [] });
    setError("");
    setFormOpen(true);
  }

  async function addTeamMember() {
    const email = teamMemberEmail.trim();
    if (!email || findingMember || saving) return;
    setFindingMember(true);
    setError("");
    try {
      const response = await gatewayRequest(`/api/auth/team-members?email=${encodeURIComponent(email)}`, { suppressErrorToast: true });
      if (!response.ok) throw new Error("Unable to look up that student.");
      const [student] = await response.json() as RosterMember[];
      if (!student) throw new Error("No active student account was found for that email.");
      if (selectedStudents.some(member => member.id === student.id)) throw new Error("That student is already on the roster.");
      if (!isClassGroup(student.classLevel || "")) throw new Error(`${student.name || "That student"} needs a class group before joining the team.`);
      setSelectedStudents(previous => [...previous, student]);
      setDraft(current => ({ ...current, leadUserId: current.leadUserId || student.id, memberUserIds: [...current.memberUserIds, student.id] }));
      setTeamMemberEmail("");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Unable to look up that student.");
    } finally {
      setFindingMember(false);
    }
  }

  function removeTeamMember(userId: string) {
    setSelectedStudents(current => current.filter(member => member.id !== userId));
    setDraft(current => ({ ...current, memberUserIds: current.memberUserIds.filter(id => id !== userId) }));
  }

  function toggleSdg(sdg: number) {
    setDraft((current) => ({ ...current, sdgTags: current.sdgTags.includes(sdg) ? current.sdgTags.filter((item) => item !== sdg) : current.sdgTags.length < 3 ? [...current.sdgTags, sdg] : current.sdgTags }));
  }

  async function saveTeam() {
    const memberUserIds = [...new Set([...draft.memberUserIds, draft.leadUserId].filter(Boolean))];
    if (!draft.name.trim() || !draft.projectName.trim() || !draft.projectSummary.trim() || !draft.category.trim() || !draft.leadUserId || memberUserIds.length === 0 || draft.sdgTags.length === 0) {
      setError("Complete the team details, choose a lead and at least one SDG.");
      return;
    }
    if (!await confirmAction(`${editing ? "Save changes to" : "Create"} ${draft.name.trim()}?`)) return;
    setSaving(true);
    setError("");
    try {
      const eventId = editing?.eventId || (await gatewayRequest("/api/events/current").then(async (response) => {
        if (!response.ok) throw new Error("No active event is available.");
        return (await response.json() as { id: string }).id;
      }));
      const response = await gatewayRequest(editing ? `/api/admin/teams/${editing.id}` : "/api/admin/teams", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId, ...draft, memberUserIds }),
      });
      if (!response.ok) {
        throw new Error(await response.text() || "Team Service rejected the team details.");
      }
      setFormOpen(false);
      await loadTeams();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save the team.");
    } finally {
      setSaving(false);
    }
  }

  async function withdrawTeam(team: TeamRecord) {
    if (!await confirmAction(`Withdraw ${team.name}? This removes it from the active hackathon.`)) return;
    const response = await gatewayRequest(`/api/admin/teams/${team.id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Team Service could not withdraw this team.");
      return;
    }
    await loadTeams();
  }

  const filtered = teams.filter((t) => {
    const matchesSearch =
      !search ||
      [t.name, t.projectName, t.category, nameFor(t.leadUserId), nameFor(t.mentorUserId)].join(" ").toLowerCase().includes(search.toLowerCase());
    const matchesStage = stageFilter === "all" || t.stage.replaceAll("_", " ").toLowerCase() === stageFilter.toLowerCase();
    return matchesSearch && matchesStage;
  });
  const teamPage = useTablePagination(pageId, filtered);

  return (
    <>
      <PageHead
        title={submitted ? "Submitted Teams" : "Team Management"}
        description={submitted ? "Review teams that have submitted their registrations." : "Browse registered hackathon teams and their current project status."}
      >
        {has("teams.manage") && !submitted && (
          <button className="btn primary" type="button" onClick={() => openForm()}>
            <PortalIcon name="plus" /> New Team
          </button>
        )}
      </PageHead>

      <section className="card">
        <div className="table-tools figma-tools">
          <div className="search-wrap">
            <PortalIcon name="search" />
            <input
              className="input"
              placeholder="Search team, lead or project…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPaginationPage(pageId, 1); }}
            />
          </div>
          {!submitted && <><select className="select" aria-label="Team stage" value={stageFilter} onChange={(e) => { setFilter("teamStage", e.target.value); setPaginationPage(pageId, 1); }}>
            <option value="all">All Stages</option>
            <option value="READY">Ready</option>
            <option value="NEEDS REVIEW">Needs review</option>
            <option value="DRAFT">Draft</option>
          </select>
          <button className="btn small" type="button" onClick={() => { setPaginationPage("submittedTeams", 1); setPage("submittedTeams"); }}>Submitted teams ({teams.filter(team => team.stage === "NEEDS_REVIEW").length})</button></>}
        </div>

        {error && <p className="form-error">{error}</p>}

        {formOpen && (
          <div className="card-pad">
            <div className="form-grid">
              <div className="form-field"><label>Team name</label><input className="input" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></div>
              <div className="form-field"><label>Project name</label><input className="input" value={draft.projectName} onChange={(event) => setDraft({ ...draft, projectName: event.target.value })} /></div>
              <div className="form-field"><label>Category</label><input className="input" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} placeholder="e.g. FinTech" /></div>
              <div className="form-field"><label htmlFor="admin-team-lead">Team lead</label><select id="admin-team-lead" className="select" value={draft.leadUserId} onChange={(event) => setDraft({ ...draft, leadUserId: event.target.value })}><option value="">Choose a student from the roster</option>{selectedStudents.map(student => <option key={student.id} value={student.id}>{student.name || "Student account"} · {memberClassLabel(student.classLevel)}</option>)}</select></div>
              <div className="form-field full"><label>Project summary</label><textarea className="textarea" value={draft.projectSummary} onChange={(event) => setDraft({ ...draft, projectSummary: event.target.value })} /></div>
              <div className="form-field full">
                <label htmlFor="admin-team-member-email">Add a student by email</label>
                <div className="row-actions">
                  <input id="admin-team-member-email" className="input" type="email" value={teamMemberEmail} onChange={event => setTeamMemberEmail(event.target.value)} />
                  <button className="btn small" type="button" disabled={findingMember || saving || !teamMemberEmail.trim()} onClick={() => void addTeamMember()}>{findingMember ? "Looking up…" : "Add student"}</button>
                </div>
                {selectedStudents.length > 0 && <ul className="team-roster-list" aria-label="Selected students">{selectedStudents.map(student => <li key={student.id}>
                  <span>{student.name || "Student account"} · {memberClassLabel(student.classLevel)}</span>{draft.leadUserId === student.id ? <strong>Team lead</strong> :
                    <button className="btn small" type="button" disabled={saving || findingMember} onClick={() => removeTeamMember(student.id)}>Remove</button>}
                </li>)}</ul>}
              </div>
              <div className="form-field full"><label>UN Sustainable Development Goals (choose up to 3)</label><div className="sdg-options">{Array.from({ length: 17 }, (_, index) => index + 1).map((sdg) => <button key={sdg} type="button" className={`sdg-option ${draft.sdgTags.includes(sdg) ? "selected" : ""}`} onClick={() => toggleSdg(sdg)}>SDG {sdg}</button>)}</div></div>
            </div>
            <div className="row-actions" style={{ marginTop: 14 }}><button className="btn" type="button" disabled={saving || findingMember} onClick={() => setFormOpen(false)}>Cancel</button><button className="btn primary" type="button" disabled={saving || findingMember} onClick={() => void saveTeam()}>{saving ? "Saving…" : editing ? "Update Team" : "Create Team"}</button></div>
          </div>
        )}

        <div className="table-scroll">
          <table className="team-management-table">
            <thead>
              <tr>
                <th>Team</th>
                <th>Project</th>
                <th>Category</th>
                <th>Mentor</th>
                <th>Stage</th>
                <th>Members</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teamPage.items.map((t) => (
                <tr key={t.id}>
                  <td>
                    <strong>{t.name}</strong>
                    <div className="subtle">Lead: {t.roster?.find(member => member.id === t.leadUserId)?.name || nameFor(t.leadUserId)}</div>
                  </td>
                  <td>{t.projectName}</td>
                  <td>{t.category}</td>
                  <td>{nameFor(t.mentorUserId)}</td>
                  <td><StatusBadge status={stageLabel(t.stage)} /></td>
                  <td>{t.roster ? <details>
                    <summary>View roster ({t.roster.length})</summary>
                    <ul className="team-roster-list">{t.roster.map(member => <li key={member.id}><strong>{member.name || "Student account"}</strong><span>{memberClassLabel(member.classLevel)}</span></li>)}</ul>
                  </details> : t.memberUserIds.length}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn small" type="button" onClick={() => setSelectedTeam(t)}>View details</button>
                      {has("teams.manage") && (
                        <>
                          <button
                            className="ghost-action"
                            type="button"
                            onClick={() => openForm(t)}
                          >
                            <PortalIcon name="edit" />
                          </button>
                          <button
                            className="ghost-action danger-icon"
                            type="button"
                            onClick={() => void withdrawTeam(t)}
                          >
                            <PortalIcon name="trash" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && teamPage.items.length === 0 && <tr><td colSpan={7}><div className="empty"><strong>No registered teams</strong><span>Create a team using Team Service, or wait for student registration.</span></div></td></tr>}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={teamPage} itemLabel="teams" />
      </section>
      {selectedTeam && <div className="modal-backdrop open" role="presentation" onClick={event => { if (event.target === event.currentTarget) setSelectedTeam(null); }}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="team-detail-title" onKeyDown={event => { if (event.key === "Escape") setSelectedTeam(null); }}>
          <div className="modal-head"><div><h3 id="team-detail-title">{selectedTeam.name}</h3><p>{stageLabel(selectedTeam.stage)}</p></div>
            <button className="icon-btn" type="button" aria-label="Close team details" autoFocus onClick={() => setSelectedTeam(null)}><PortalIcon name="x" /></button></div>
          <div className="modal-body"><dl className="detail-list">
            <div className="detail-row"><dt>Project</dt><dd>{selectedTeam.projectName}</dd></div>
            <div className="detail-row"><dt>Category</dt><dd>{selectedTeam.category}</dd></div>
            <div className="detail-row"><dt>Project summary</dt><dd>{selectedTeam.projectSummary || "No summary available"}</dd></div>
            <div className="detail-row"><dt>SDG goals</dt><dd>{selectedTeam.sdgTags?.map(tag => `SDG ${tag}`).join(", ") || "None"}</dd></div>
          </dl><h4>Team members</h4><ul className="team-roster-list">{selectedTeam.roster?.map(member => <li key={member.id}><strong>{member.name || "Student account"}{member.id === selectedTeam.leadUserId ? " · Lead" : ""}</strong><span>{memberClassLabel(member.classLevel)}</span></li>)}</ul></div>
          <div className="modal-foot"><button className="btn" type="button" onClick={() => setSelectedTeam(null)}>Close</button></div>
        </section>
      </div>}
    </>
  );
}

function ScheduleView() {
  type LivePitch = {
    id: string;
    teamId: string;
    date: string;
    time: string;
    room: string;
    panel: string;
    status: "DRAFT" | "PUBLISHED";
    teamName?: string;
    startsAt?: string;
    endsAt?: string;
  };
  type SchedulePreview = {
    previewId: string;
    expiresAt: string;
    summary: { eligibleTeams: number; scheduledTeams: number; unscheduledTeams: number; roomsUsed: number; conflicts: number };
    slots: Array<{ teamId: string; teamName: string; room: string; startsAt: string; endsAt: string }>;
    warnings: string[];
    conflicts: Array<{ message: string }>;
  };

  const { has, addToast } = usePortal();
  const [event, setEvent] = useState<DashboardEvent | null>(null);
  const [pitches, setPitches] = useState<LivePitch[]>([]);
  const [teams, setTeams] = useState<DashboardTeam[]>([]);
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [selectedTrack, setSelectedTrack] = useState("");
  const [scheduleError, setScheduleError] = useState("");
  const [teamsError, setTeamsError] = useState("");
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<SchedulePreview | null>(null);
  const [autoPage, setAutoPage] = useState(false);
  const [editingSlot, setEditingSlot] = useState<{ teamId: string; room: string; startsAt: string } | null>(null);
  const [scheduleHelp, setScheduleHelp] = useState("");
  const [generating, setGenerating] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [creatingManual, setCreatingManual] = useState(false);
  const [manualSlot, setManualSlot] = useState({ teamId: "", date: "", time: "", room: "", panel: "" });

  const [publishingSchedule, setPublishingSchedule] = useState(false);
  const canPublish = has("pitch_schedule.publish");
  const canConfigure = has("pitch_schedule.configure");
  const canManage = has("pitch_schedule.create") || has("pitch_schedule.edit") || canConfigure;
  const canListTeams = has("teams.view");

  const loadSchedule = useCallback(async () => {
    setLoading(true);
    setScheduleError(""); setTeamsError("");
    try {
      const eventResponse = await gatewayRequest("/api/events/current");
      if (!eventResponse.ok) throw new Error("No active hackathon is available.");
      const currentEvent = await eventResponse.json() as DashboardEvent;
      const [scheduleResponse, teamsResponse] = await Promise.all([
        gatewayRequest(`/api/pitches/events/${encodeURIComponent(currentEvent.id)}/schedule`),
        canListTeams ? gatewayRequest(`/api/teams?eventId=${encodeURIComponent(currentEvent.id)}`) : null,
      ]);
      if (!scheduleResponse.ok) throw new Error("The pitch schedule could not be loaded.");
      if (teamsResponse && !teamsResponse.ok) setTeamsError("Registered teams could not be loaded. Unassigned teams are unavailable.");
      const schedule = await scheduleResponse.json() as LivePitch[];
      const registeredTeams = teamsResponse?.ok ? await teamsResponse.json() as DashboardTeam[] : [];
      setEvent(currentEvent);
      setPitches(schedule);
      setTeams(registeredTeams);
    } catch (error) {
      console.error("Unable to load pitch schedule.", error);
      setEvent(null);
      setPitches([]);
      setTeams([]);
      setSelectedDay("");
      setScheduleError(error instanceof Error ? error.message : "The pitch schedule could not be loaded.");
      addToast("Schedule unavailable", error instanceof Error ? error.message : "The pitch schedule could not be loaded.", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast, canListTeams]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadSchedule(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadSchedule]);

  const filteredPitches = pitches.filter(pitch => (!selectedDay || pitch.date === selectedDay) && (!selectedRoom || pitch.room === selectedRoom) && (!selectedTrack || teams.find(team => team.id === pitch.teamId)?.category === selectedTrack)).sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  const unscheduledTeams = teams.filter((team) => !pitches.some((pitch) => pitch.teamId === team.id));
  const formatDate = (date: string) => new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(new Date(`${date}T00:00:00`));
  const formatTime = (pitch: LivePitch) => pitch.startsAt
    ? new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date(pitch.startsAt))
    : pitch.time;

  const generatePreview = async () => {
    if (!event || !await confirmAction("Generate an automatic schedule for the unscheduled teams?")) return;
    setScheduleHelp("");
    setGenerating(true);
    try {
      const settingsResponse = await gatewayRequest(`/api/pitches/events/${encodeURIComponent(event.id)}/schedule-settings`, { suppressErrorToast: true });
      if (!settingsResponse.ok) {
        if (settingsResponse.status === 404) throw new Error("Configure rooms, evaluator panels, and presentation windows before generating a schedule.");
        if (settingsResponse.status === 403) throw new Error("Your account cannot access the automatic schedule settings.");
        throw new Error("Schedule settings could not be loaded. Check that the pitch service is available and try again.");
      }
      const response = await gatewayRequest(`/api/pitches/events/${encodeURIComponent(event.id)}/schedule-preview`, { method: "POST", suppressErrorToast: true });
      const body = await response.json().catch(() => null) as SchedulePreview | { message?: string } | null;
      if (!response.ok) throw new Error(body && "message" in body ? body.message || "Schedule preview could not be generated." : "Schedule preview could not be generated.");
      setPreview(body as SchedulePreview);
      addToast("Schedule preview ready", "Review the generated slots before confirming them.", "success");
    } catch (error) {
      setScheduleHelp(error instanceof Error ? error.message : "Schedule preview could not be generated.");
    } finally {
      setGenerating(false);
    }
  };

  const confirmPreview = async () => {
    if (!event || !preview) return;
    if (!await confirmAction(`Confirm this schedule and save ${preview.summary.scheduledTeams} proposed pitch slots as drafts?`)) return;
    setConfirming(true);
    try {
      const response = await gatewayRequest(`/api/pitches/events/${encodeURIComponent(event.id)}/schedule-confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        suppressErrorToast: true,
        body: JSON.stringify({ previewId: preview.previewId }),
      });
      const body = await response.json().catch(() => null) as { draftSlots?: number; message?: string } | null;
      if (!response.ok) throw new Error(body?.message || "Schedule confirmation failed.");
      setPreview(null);
      setAutoPage(false);
      await loadSchedule();
      addToast("Schedule confirmed", `${body?.draftSlots ?? 0} pitch slot${body?.draftSlots === 1 ? "" : "s"} saved as drafts. Publish when ready.`, "success");
    } catch (error) {
      addToast("Schedule not confirmed", error instanceof Error ? error.message : "Schedule confirmation failed.", "error");
    } finally {
      setConfirming(false);
    }
  };

  async function saveSlotAdjustment() {
    if (!event || !preview || !editingSlot) return;
    const date = new Date(editingSlot.startsAt);
    if (Number.isNaN(date.getTime())) { setScheduleHelp("Enter a valid date and time."); return; }
    try {
      const response = await gatewayRequest(`/api/pitches/events/${encodeURIComponent(event.id)}/schedule-preview/${encodeURIComponent(preview.previewId)}/slots`, {
        method: "POST", headers: { "Content-Type": "application/json" }, suppressErrorToast: true,
        body: JSON.stringify([{ ...editingSlot, startsAt: date.toISOString() }]),
      });
      const body = await response.json().catch(() => null) as SchedulePreview | { message?: string } | null;
      if (!response.ok) throw new Error(body && "message" in body ? body.message || "Could not update slot." : "Could not update slot.");
      setPreview(body as SchedulePreview); setEditingSlot(null); setScheduleHelp("");
    } catch (error) { setScheduleHelp(error instanceof Error ? error.message : "Could not update slot."); }
  }

  async function publishSchedule() {
    if (!event || !canPublish || !await confirmAction("Publish the draft pitch slots for participants?")) return;
    setPublishingSchedule(true);
    try {
      const response = await gatewayRequest(`/api/pitches/events/${encodeURIComponent(event.id)}/publish`, { method: "POST" });
      if (!response.ok) return;
      await loadSchedule();
      addToast("Schedule published", "Participants can now see the pitch slots.", "success");
    } catch {
      // The request helper displays connection errors.
    } finally {
      setPublishingSchedule(false);
    }
  }

  const openManualSchedule = (teamId?: string) => {
    const eventDate = selectedDay || event?.startDate || event?.schedule[0]?.startDate || "";
    setManualSlot({
      teamId: teamId || unscheduledTeams[0]?.id || "",
      date: eventDate,
      time: "",
      room: "",
      panel: "",
    });
    setManualOpen(true);
  };

  const createManualSlot = async (formEvent: React.FormEvent<HTMLFormElement>) => {
    formEvent.preventDefault();
    if (!event) return;
    if (!await confirmAction(`Save this draft pitch slot on ${manualSlot.date} at ${manualSlot.time}?`)) return;
    setCreatingManual(true);
    try {
      const response = await gatewayRequest("/api/pitches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        suppressErrorToast: true,
        body: JSON.stringify({
          eventId: event.id,
          teamId: manualSlot.teamId,
          date: manualSlot.date,
          time: manualSlot.time,
          room: manualSlot.room.trim(),
          panel: manualSlot.panel.trim() || null,
        }),
      });
      const body = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) throw new Error(body?.message || "The manual pitch slot could not be saved.");
      setManualOpen(false);
      await loadSchedule();
      addToast("Pitch slot saved", "The draft slot is now stored in the Pitch Service.", "success");
    } catch (error) {
      addToast("Pitch slot not saved", error instanceof Error ? error.message : "The manual pitch slot could not be saved.", "error");
    } finally {
      setCreatingManual(false);
    }
  };

  if (autoPage) return <>
    <div className="pitch-builder-head"><div><h2>Automatic Schedule</h2><p>Generate and review slots for registered teams.</p></div><div className="pitch-top-actions"><button className="btn" type="button" onClick={() => { setAutoPage(false); setPreview(null); setScheduleHelp(""); }}>Back to pitch schedule</button><button className="btn primary" type="button" disabled={generating || !event} onClick={() => void generatePreview()}>{generating ? "Generating…" : "Generate schedule"}</button></div></div>
    {scheduleHelp && <p role="alert" className="notice">{scheduleHelp}</p>}
    <p>{unscheduledTeams.length} registered team{unscheduledTeams.length === 1 ? " is" : "s are"} currently unscheduled.</p>
    {!preview && <section className="card card-pad"><h3>Teams to schedule</h3>{teamsError ? <p role="alert">{teamsError}</p> : unscheduledTeams.length ? <div className="table-scroll"><table><thead><tr><th>Team</th><th>Project</th><th>Track</th></tr></thead><tbody>{unscheduledTeams.map(team => <tr key={team.id}><td>{team.name || "Unnamed team"}</td><td>{team.projectName || "—"}</td><td>{team.category || "—"}</td></tr>)}</tbody></table></div> : <p>{loading ? "Loading teams…" : "No unscheduled teams found."}</p>}</section>}
      {preview && (
        <section className="card" style={{ marginBottom: 20 }}>
          <div className="card-head">
            <div>
              <h3>Automatic schedule preview</h3>
              <p>{preview.summary.scheduledTeams} of {preview.summary.eligibleTeams} eligible teams can be scheduled across {preview.summary.roomsUsed} room{preview.summary.roomsUsed === 1 ? "" : "s"}.</p>
            </div>
            <div className="page-actions">
              <button className="btn" type="button" disabled={confirming} onClick={() => setPreview(null)}>Discard</button>
              <button className="btn primary" type="button" disabled={confirming || preview.summary.conflicts > 0 || preview.summary.unscheduledTeams > 0} onClick={() => void confirmPreview()}>
                {confirming ? "Confirming…" : "Confirm schedule"}
              </button>
            </div>
          </div>
          <div className="card-pad">
            {(preview.conflicts.length > 0 || preview.warnings.length > 0 || preview.summary.unscheduledTeams > 0) && (
              <div className="empty" style={{ marginBottom: 16 }}>
                <strong>Resolve schedule issues before confirming</strong>
                <span>{[...new Set([...preview.warnings, ...preview.conflicts.map((conflict) => conflict.message), preview.summary.unscheduledTeams ? `${preview.summary.unscheduledTeams} team(s) have no valid slot.` : ""].filter(Boolean))].join(" ")}</span>
              </div>
            )}
            {editingSlot && <div className="form-grid"><label>Room<input className="input" value={editingSlot.room} onChange={e => setEditingSlot({ ...editingSlot, room: e.target.value })} /></label><label>Start<input className="input" type="datetime-local" value={editingSlot.startsAt} onChange={e => setEditingSlot({ ...editingSlot, startsAt: e.target.value })} /></label><div className="page-actions"><button className="btn" type="button" onClick={() => setEditingSlot(null)}>Cancel edit</button><button className="btn primary" type="button" onClick={() => void saveSlotAdjustment()}>Validate change</button></div></div>}
            <div className="table-scroll"><table><thead><tr><th>Team</th><th>Room</th><th>Starts</th><th>Ends</th><th>Action</th></tr></thead><tbody>
              {preview.slots.map((slot) => <tr key={`${slot.teamName}-${slot.startsAt}`}><td><strong>{slot.teamName}</strong></td><td>{slot.room}</td><td>{new Date(slot.startsAt).toLocaleString()}</td><td>{new Date(slot.endsAt).toLocaleString()}</td><td><button className="btn small" type="button" onClick={() => { const d = new Date(slot.startsAt); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); setEditingSlot({ teamId: slot.teamId, room: slot.room, startsAt: d.toISOString().slice(0, 16) }); }}>Edit</button></td></tr>)}
            </tbody></table></div>
          </div>
        </section>
      )}

  </>;

  return (
    <>
      <div className="pitch-builder-head">
        <div>
          <h2>{canManage ? "Pitch Schedule Builder" : "Pitch Schedule"}</h2>
          <p>Presentation timeline, rooms and assigned evaluator panels.</p>
        </div>
        <div className="pitch-top-actions">
          {has("pitch_schedule.create") && <button className="btn" type="button" disabled={!event || unscheduledTeams.length === 0} onClick={() => openManualSchedule()}>
            <PortalIcon name="plus" /> Add Pitch Slot
          </button>}
          {canPublish && <button className="btn primary" type="button"
            disabled={publishingSchedule || !event}
            onClick={() => void publishSchedule()}>
            {publishingSchedule ? "Publishing…" : "Publish Schedule"}
          </button>}
          {canConfigure && <button className="btn primary" type="button" disabled={generating || !event} onClick={() => setAutoPage(true)}>
            <PortalIcon name="sliders" /> Auto Schedule
          </button>}
        </div>
      </div>
      {scheduleError && <p role="alert" className="notice">{scheduleError} <button className="btn small" type="button" onClick={() => void loadSchedule()}>Retry</button></p>}

      {manualOpen && (
        <section className="card" style={{ marginBottom: 20 }}>
          <div className="card-head">
            <div>
              <h3>Add a manual pitch slot</h3>
              <p>Use this for an individual team. It saves a real draft slot; automatic scheduling remains available after its configuration is complete.</p>
            </div>
            <button className="icon-btn" type="button" aria-label="Close manual pitch slot form" onClick={() => setManualOpen(false)}><PortalIcon name="x" /></button>
          </div>
          <form className="card-pad form-grid" onSubmit={(formEvent) => void createManualSlot(formEvent)}>
            <div className="form-field full">
              <label>Team</label>
              <select className="select" required value={manualSlot.teamId} onChange={(e) => setManualSlot((current) => ({ ...current, teamId: e.target.value }))}>
                <option value="" disabled>Select an unscheduled team</option>
                {unscheduledTeams.map((team) => <option key={team.id} value={team.id}>{team.name || "Unnamed team"}{team.projectName ? ` — ${team.projectName}` : ""}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="pitch-slot-date">Date</label>
              <input id="pitch-slot-date" className="input" required type="date" value={manualSlot.date} onChange={(e) => setManualSlot((current) => ({ ...current, date: e.target.value }))} />
            </div>
            <div className="form-field">
              <label>Start time</label>
              <input className="input" required type="time" value={manualSlot.time} onChange={(e) => setManualSlot((current) => ({ ...current, time: e.target.value }))} />
            </div>
            <div className="form-field">
              <label>Room</label>
              <input className="input" required maxLength={100} placeholder="e.g. Main Hall" value={manualSlot.room} onChange={(e) => setManualSlot((current) => ({ ...current, room: e.target.value }))} />
            </div>
            <div className="form-field">
              <label>Evaluator panel <span className="subtle">(optional)</span></label>
              <input className="input" maxLength={150} placeholder="e.g. Panel A" value={manualSlot.panel} onChange={(e) => setManualSlot((current) => ({ ...current, panel: e.target.value }))} />
            </div>
            <div className="page-actions form-field full">
              <button className="btn" type="button" disabled={creatingManual} onClick={() => setManualOpen(false)}>Cancel</button>
              <button className="btn primary" type="submit" disabled={creatingManual || !manualSlot.teamId}>{creatingManual ? "Saving…" : "Save Draft Slot"}</button>
            </div>
          </form>
        </section>
      )}

      <section className="card pitch-filter-card">
        <div className="pitch-filter-block"><label htmlFor="pitch-filter-day">Pitch date</label><select id="pitch-filter-day" value={selectedDay} onChange={e => setSelectedDay(e.target.value)}><option value="">All dates</option>{[...new Set(pitches.map(pitch => pitch.date).filter(Boolean))].sort().map(date => <option key={date} value={date}>{formatDate(date)}</option>)}</select></div>
        <div className="pitch-filter-block"><label htmlFor="pitch-filter-room">Venue</label><select id="pitch-filter-room" value={selectedRoom} onChange={e => setSelectedRoom(e.target.value)}><option value="">All venues</option>{[...new Set(pitches.map(pitch => pitch.room).filter(Boolean))].map(room => <option key={room}>{room}</option>)}</select></div>
        {canListTeams && <div className="pitch-filter-block"><label htmlFor="pitch-filter-track">Track</label><select id="pitch-filter-track" value={selectedTrack} onChange={e => setSelectedTrack(e.target.value)}><option value="">All tracks</option>{[...new Set(teams.map(team => team.category).filter((category): category is string => !!category))].map(category => <option key={category}>{category}</option>)}</select></div>}
        <span className="slots-filled">{filteredPitches.length} slots scheduled</span>
      </section>

      <div className="pitch-builder-grid"><section className="card timeline-card">
        <div className="timeline-head">
          <strong><PortalIcon name="calendar" /> Pitch Timeline</strong>
          <span className="timeline-hint">{canManage ? "Draft and published slots" : "Published presentation order"}</span>
        </div>
        {filteredPitches.map((p) => (
          <div key={p.id} className="pitch-slot-row">
            <div className="slot-time">
              <strong>{formatTime(p)}</strong>
            </div>
            <div className="slot-team">
              <div className="slot-profile">
                <PortalIcon name="team" />
              </div>
              <div className="slot-copy">
                <strong>{p.teamName || "Team"}</strong>
                <span>{[teams.find(team => team.id === p.teamId)?.projectName, teams.find(team => team.id === p.teamId)?.category, formatDate(p.date), p.room, p.panel].filter(Boolean).join(" · ")}</span>
              </div>
              <span className={`slot-status ${p.status === "PUBLISHED" ? "ready" : "incomplete"}`}>
                {p.status === "PUBLISHED" ? "Published" : "Draft"}
              </span>
            </div>
          </div>
        ))}
        {!loading && !scheduleError && filteredPitches.length === 0 && <div className="empty"><strong>No pitch slots found</strong><span>Clear the filters or add a pitch slot for a registered team.</span></div>}
        {loading && <div className="empty"><strong>Loading pitch schedule…</strong></div>}
      </section>{canListTeams && <aside className="card card-pad pitch-unassigned"><h3>Unassigned Teams ({unscheduledTeams.length})</h3>{teamsError ? <p role="alert">{teamsError}</p> : unscheduledTeams.length ? <ul>{unscheduledTeams.map(team => <li key={team.id}><span><strong>{team.name || "Unnamed team"}</strong><small>{team.projectName || "Project not specified"}</small></span>{has("pitch_schedule.create") && <button className="btn small" type="button" onClick={() => openManualSchedule(team.id)}>Assign</button>}</li>)}</ul> : <p>{loading ? "Loading teams…" : "All registered teams are scheduled."}</p>}</aside>}</div>
    </>
  );
}

// ─── 7. Handoff Feed ──────────────────────────────────────────────────────────

type LiveMessage = {
  id: number; fromUserId: string; toUserId: string | null; toTeamId: string | null;
  subject: string; body: string; isRead: boolean; createdAt: string; updatedAt: string;
};
type LiveMessagePage = { entries: LiveMessage[]; page: number; size: number; total: number };
function messageTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Recently" : new Intl.DateTimeFormat(undefined, {
    day: "numeric", month: "short", hour: "numeric", minute: "2-digit",
  }).format(date);
}

function MessagesView() {
  const { currentUser, openModal, has, addToast } = usePortal();
  const [folder, setFolder] = useState<"inbox" | "sent">("inbox");
  const [inbox, setInbox] = useState<LiveMessage[]>([]);
  const [sent, setSent] = useState<LiveMessage[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sendingReply, setSendingReply] = useState(false);

  const loadMessages = useCallback(async () => {
    try {
      const [inboxResponse, sentResponse] = await Promise.all([
        gatewayRequest("/api/messages/inbox?page=0&size=100"),
        gatewayRequest("/api/messages/sent?page=0&size=100"),
      ]);
      if (inboxResponse.ok) {
        const page = await inboxResponse.json() as LiveMessagePage;
        setInbox(page.entries);
      }
      if (sentResponse.ok) {
        const page = await sentResponse.json() as LiveMessagePage;
        setSent(page.entries);
      }
    } catch {
      // gatewayRequest has already shown a service error toast.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialLoad = window.setTimeout(() => void loadMessages(), 0);
    const refresh = () => void loadMessages();
    window.addEventListener("rca:messages-changed", refresh);
    return () => {
      window.clearTimeout(initialLoad);
      window.removeEventListener("rca:messages-changed", refresh);
    };
  }, [loadMessages]);

  const activeMessages = folder === "inbox" ? inbox : sent;
  const selectedMessage = activeMessages.find((message) => message.id === selectedId) || activeMessages[0] || null;

  async function selectMessage(message: LiveMessage) {
    setSelectedId(message.id);
    if (folder !== "inbox" || message.isRead) return;

    const response = await gatewayRequest(`/api/messages/${message.id}/read`, { method: "PATCH" });
    if (!response.ok) return;
    const updated = await response.json() as LiveMessage;
    setInbox((current) => current.map((entry) => entry.id === updated.id ? updated : entry));
  }

  async function sendReply() {
    if (!selectedMessage || !replyText.trim()) return;
    if (!await confirmAction("Send this reply?")) return;
    setSendingReply(true);
    try {
      const response = await gatewayRequest("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toUserId: selectedMessage.fromUserId,
          subject: `Re: ${selectedMessage.subject}`.slice(0, 200),
          body: replyText.trim(),
        }),
      });
      if (!response.ok) return;
      setReplyText("");
      addToast("Reply sent", "Your reply was delivered to the sender.");
      await loadMessages();
    } catch {
      // gatewayRequest has already shown a service error toast.
    } finally {
      setSendingReply(false);
    }
  }

  return (
    <>
      <PageHead
        title="Messages"
        description="Direct and role-based communication across your hackathon workspace."
      >
        {has("messages.send") && (
          <button className="btn primary" type="button" onClick={() => openModal("message")}>
            <PortalIcon name="plus" /> New Conversation
          </button>
        )}
      </PageHead>

      <section className="card chat-shell">
        <aside className="chat-list">
          <div className="chat-list-head">
            <strong>Messages</strong>
            <button className="ghost-action" type="button" aria-label="Refresh messages" title="Refresh messages" onClick={() => void loadMessages()}>
              <PortalIcon name="refresh" />
            </button>
          </div>
          <div className="chat-thread-list">
            <button
              className={`chat-thread ${folder === "inbox" ? "active" : ""}`}
              type="button"
              onClick={() => {
                setFolder("inbox");
                setSelectedId(null);
              }}
            >
              <div className="mini-avatar"><PortalIcon name="inbox" /></div>
              <div className="chat-thread-copy"><strong>Inbox</strong><span>{inbox.length} received message{inbox.length === 1 ? "" : "s"}</span></div>
            </button>
            <button
              className={`chat-thread ${folder === "sent" ? "active" : ""}`}
              type="button"
              onClick={() => {
                setFolder("sent");
                setSelectedId(null);
              }}
            >
              <div className="mini-avatar"><PortalIcon name="send" /></div>
              <div className="chat-thread-copy"><strong>Sent</strong><span>{sent.length} sent message{sent.length === 1 ? "" : "s"}</span></div>
            </button>
          </div>
          <div className="chat-list-head"><strong>{folder === "inbox" ? "Received" : "Sent"}</strong></div>
          <div className="chat-thread-list">
            {activeMessages.map((message) => (
              <button
                key={message.id}
                className={`chat-thread ${selectedMessage?.id === message.id ? "active" : ""}`}
                type="button"
                onClick={() => void selectMessage(message)}
              >
                <div className="mini-avatar">
                  <PortalIcon name={folder === "inbox" ? "inbox" : "send"} />
                </div>
                <div className="chat-thread-copy">
                  <strong>{message.subject}</strong>
                  <span>{message.body.length > 54 ? `${message.body.slice(0, 54)}…` : message.body}</span>
                </div>
                {folder === "inbox" && !message.isRead && <span className="unread-dot" aria-label="Unread" />}
              </button>
            ))}
            {!loading && activeMessages.length === 0 && <div className="empty"><strong>No {folder} messages</strong><span>Messages from the Communication Service will appear here.</span></div>}
          </div>
        </aside>

        <div className="chat-panel">
          <div className="chat-header">
            <strong>{selectedMessage?.subject || (loading ? "Loading messages…" : "Select a message")}</strong>
          </div>
          <div className="chat-body" style={{ minHeight: 260 }}>
            {selectedMessage ? (
              <div className={`bubble-row ${selectedMessage.fromUserId === currentUser.id ? "outgoing" : "incoming"}`}>
                <div className="bubble">
                  <p>{selectedMessage.body}</p>
                  <div className="bubble-meta">
                    {selectedMessage.fromUserId === currentUser.id ? "Sent by you" : "Received"} · {messageTime(selectedMessage.createdAt)}
                    {folder === "inbox" && !selectedMessage.isRead ? " · Unread" : ""}
                  </div>
                </div>
              </div>
            ) : (
              <div className="chat-empty"><div><PortalIcon name="message" /><strong>No message selected</strong><div className="subtle">Choose an item from your real {folder}.</div></div></div>
            )}
          </div>
          {selectedMessage && folder === "inbox" && has("messages.send") && (
            <div className="chat-composer">
              <input
                className="input"
                placeholder="Reply to sender…"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void sendReply();
                  }
                }}
              />
              <button className="btn primary chat-send" type="button" disabled={sendingReply || !replyText.trim()} onClick={() => void sendReply()}>
                <PortalIcon name="send" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// ─── 9. Support View ──────────────────────────────────────────────────────────

function SupportView() {
  type SupportRequest = {
    id: number;
    teamId?: string | null;
    createdBy: string;
    subject: string;
    message: string;
    status: "OPEN" | "ANSWERED";
    reply?: string | null;
    repliedBy?: string | null;
    createdAt: string;
    updatedAt: string;
  };
  type LiveTeam = { id: string; name: string };
  const { has, addToast, setPaginationPage } = usePortal();
  const [filter, setFilter] = useState("all");
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [teams, setTeams] = useState<LiveTeam[]>([]);
  const [loading, setLoading] = useState(true);
  const [composerOpen, setComposerOpen] = useState(false);
  const [selected, setSelected] = useState<SupportRequest | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [teamId, setTeamId] = useState("");
  const [reply, setReply] = useState("");
  const [saving, setSaving] = useState(false);

  const loadSupport = useCallback(async () => {
    setLoading(true);
    try {
      const [requestsResponse, eventResponse] = await Promise.all([
        gatewayRequest("/api/support/requests?page=0&size=100"),
        gatewayRequest("/api/events/current"),
      ]);
      if (!requestsResponse.ok) throw new Error("Unable to load support requests.");
      const payload = await requestsResponse.json() as { entries?: SupportRequest[] };
      setRequests(payload.entries || []);

      if (!eventResponse.ok) {
        setTeams([]);
        return;
      }
      const currentEvent = await eventResponse.json() as { id: string };
      const teamsResponse = has("teams.view")
        ? await gatewayRequest(`/api/teams?eventId=${encodeURIComponent(currentEvent.id)}`)
        : await gatewayRequest(`/api/teams/mine?eventId=${encodeURIComponent(currentEvent.id)}`);
      if (teamsResponse.ok) {
        const loadedTeams = await teamsResponse.json() as LiveTeam[] | LiveTeam;
        setTeams(Array.isArray(loadedTeams) ? loadedTeams : [loadedTeams]);
      } else {
        setTeams([]);
      }
    } catch (error) {
      console.error("Unable to load support requests.", error);
      setRequests([]);
      setTeams([]);
    } finally {
      setLoading(false);
    }
  }, [has]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadSupport(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadSupport]);

  const teamNames = useMemo(() => new Map(teams.map((team) => [team.id, team.name])), [teams]);
  const filtered = requests.filter((request) => filter === "all" || request.status === filter);
  const supportPage = useTablePagination("support", filtered);

  function displayStatus(status: SupportRequest["status"]) {
    return status === "ANSWERED" ? "Answered" : "Open";
  }

  async function createRequest() {
    if (!subject.trim() || !message.trim()) return;
    if (!await confirmAction("Submit this support request?")) return;
    setSaving(true);
    try {
      const response = await gatewayRequest("/api/support/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamId: teamId || null, subject: subject.trim(), message: message.trim() }),
      });
      const result = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) throw new Error(result?.message || "Unable to send the support request.");
      setComposerOpen(false);
      setSubject("");
      setMessage("");
      setTeamId("");
      addToast("Question sent", "Your support request is now in the live queue.");
      await loadSupport();
    } catch (error) {
      console.error("Unable to create support request.", error);
      addToast("Question not sent", error instanceof Error ? error.message : "Unable to send the support request.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function sendReply() {
    if (!selected || !reply.trim()) return;
    if (!await confirmAction("Send this support reply?")) return;
    setSaving(true);
    try {
      const response = await gatewayRequest(`/api/support/requests/${selected.id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: reply.trim(), expectedUpdatedAt: selected.updatedAt }),
      });
      const result = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) throw new Error(result?.message || "Unable to send the support reply.");
      setReply("");
      addToast("Reply sent", "The response was saved and the requester was notified.");
      await loadSupport();
    } catch (error) {
      console.error("Unable to reply to support request.", error);
      addToast("Reply not sent", error instanceof Error ? error.message : "Unable to send the support reply.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHead
        title="Support &amp; Questions"
        description="A shared question queue. Teams can ask for assistance and receive official responses."
      >
        {has("support.create") && (
          <button className="btn primary" type="button" onClick={() => { setComposerOpen(true); setSelected(null); }}>
            <PortalIcon name="plus" /> Ask Question
          </button>
        )}
      </PageHead>

      {composerOpen && (
        <section className="card" style={{ marginBottom: 16 }}>
          <div className="card-pad">
            <div className="card-head"><div><h3>Ask for support</h3><p>This is sent to the real support queue; use a team only when the question concerns that team.</p></div></div>
            <div className="form-grid" style={{ marginTop: 14 }}>
              <div className="form-field"><label>Related team (optional)</label><select className="select" value={teamId} onChange={(event) => setTeamId(event.target.value)}><option value="">General question</option>{teams.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}</select></div>
              <div className="form-field"><label>Subject</label><input className="input" value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={200} /></div>
              <div className="form-field full"><label>Your question</label><textarea className="textarea" value={message} onChange={(event) => setMessage(event.target.value)} maxLength={10000} /></div>
            </div>
            <div className="row-actions" style={{ marginTop: 14 }}><button className="btn" type="button" onClick={() => setComposerOpen(false)}>Cancel</button><button className="btn primary" type="button" disabled={saving || !subject.trim() || !message.trim()} onClick={() => void createRequest()}>{saving ? "Sending…" : "Send question"}</button></div>
          </div>
        </section>
      )}

      <section className="card">
        <div className="table-tools figma-tools">
          <select className="select" value={filter} onChange={(e) => { setFilter(e.target.value); setPaginationPage("support", 1); }}>
            <option value="all">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="ANSWERED">Answered</option>
          </select>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Team</th>
                <th>Created</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {supportPage.items.map((request) => (
                <tr key={request.id}>
                  <td>
                    <strong>{request.subject}</strong>
                    <div className="subtle">{request.message.length > 60 ? `${request.message.slice(0, 60)}…` : request.message}</div>
                  </td>
                  <td>{request.teamId ? teamNames.get(request.teamId) || "Your team" : "General"}</td>
                  <td>{dashboardDate(request.createdAt)}</td>
                  <td><StatusBadge status={displayStatus(request.status)} /></td>
                  <td>
                    <button
                      className="btn small"
                      type="button"
                      onClick={() => { setSelected(request); setReply(""); setComposerOpen(false); }}
                    >
                      {request.status === "OPEN" && has("support.reply") ? "Reply" : "View"}
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && supportPage.items.length === 0 && <tr><td colSpan={5}><div className="empty"><strong>No support requests yet</strong><span>Questions submitted through this page will appear here from the Communication Service.</span></div></td></tr>}
              {loading && <tr><td colSpan={5}><div className="empty"><strong>Loading live support requests…</strong></div></td></tr>}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={supportPage} itemLabel="requests" />
      </section>

      {selected && (
        <section className="card" style={{ marginTop: 16 }}>
          <div className="card-pad">
            <div className="card-head"><div><h3>{selected.subject}</h3><p>{selected.teamId ? teamNames.get(selected.teamId) || "Your team" : "General question"} · {dashboardDate(selected.createdAt)}</p></div><StatusBadge status={displayStatus(selected.status)} /></div>
            <p style={{ whiteSpace: "pre-wrap" }}>{selected.message}</p>
            {selected.reply && <div className="card" style={{ marginTop: 14 }}><div className="card-pad"><strong>Official response</strong><p style={{ whiteSpace: "pre-wrap", marginBottom: 0 }}>{selected.reply}</p></div></div>}
            {selected.status === "OPEN" && has("support.reply") && <div className="form-field" style={{ marginTop: 16 }}><label>Reply</label><textarea className="textarea" value={reply} onChange={(event) => setReply(event.target.value)} maxLength={10000} /><div className="row-actions" style={{ marginTop: 10 }}><button className="btn primary" type="button" disabled={saving || !reply.trim()} onClick={() => void sendReply()}>{saving ? "Sending…" : "Send reply"}</button></div></div>}
          </div>
        </section>
      )}
    </>
  );
}

// ─── 10. Announcements View ───────────────────────────────────────────────────

function AnnouncementsView() {
  type LiveAnnouncement = {
    id: number;
    eventId: string;
    title: string;
    body: string;
    audience: string;
    createdAt: string;
  };
  const { has } = usePortal();
  const [announcements, setAnnouncements] = useState<LiveAnnouncement[]>([]);
  const [loading, setLoading] = useState(true);
  const [composerOpen, setComposerOpen] = useState(false);
  const [editing, setEditing] = useState<LiveAnnouncement | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("ALL");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    try {
      const response = await gatewayRequest("/api/announcements");
      setAnnouncements(response.ok ? await response.json() as LiveAnnouncement[] : []);
    } catch (loadError) {
      console.error("Unable to load live announcements.", loadError);
      setAnnouncements([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadAnnouncements(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadAnnouncements]);

  function openComposer(item?: LiveAnnouncement) {
    setEditing(item || null);
    setTitle(item?.title || "");
    setBody(item?.body || "");
    setAudience(item?.audience || "ALL");
    setError("");
    setComposerOpen(true);
  }

  async function saveAnnouncement() {
    if (!title.trim() || !body.trim()) return;
    if (!await confirmAction(`${editing ? "Update" : "Publish"} the announcement “${title.trim()}”?`)) return;
    setSaving(true);
    setError("");
    try {
      let eventId = editing?.eventId;
      if (!eventId) {
        const eventResponse = await gatewayRequest("/api/events/current");
        if (!eventResponse.ok) throw new Error("No active event is available.");
        eventId = (await eventResponse.json() as { id: string }).id;
      }
      const response = await gatewayRequest(editing ? `/api/announcements/${editing.id}` : "/api/announcements", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId, title: title.trim(), body: body.trim(), audience }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null) as { message?: string } | null;
        throw new Error(payload?.message || "Event Service rejected the announcement.");
      }
      setComposerOpen(false);
      await loadAnnouncements();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save the announcement.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteAnnouncement(id: number) {
    if (!await confirmAction("Delete this announcement? This cannot be undone.")) return;
    const response = await gatewayRequest(`/api/announcements/${id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Unable to delete the announcement.");
      return;
    }
    await loadAnnouncements();
  }

  return (
    <>
      <PageHead
        title="Announcements"
        description="Important hackathon news, room changes and stage milestones."
      >
        {has("announcements.manage") && <button className="btn primary" type="button" onClick={() => openComposer()}><PortalIcon name="plus" /> Create Announcement</button>}
      </PageHead>

      {composerOpen && (
        <section className="card" style={{ marginBottom: 18 }}>
          <form className="card-pad" onSubmit={event => { event.preventDefault(); if (!saving) void saveAnnouncement(); }}>
            <h3>{editing ? "Edit announcement" : "Create an announcement"}</h3>
            <div className="form-grid">
              <div className="form-field"><label htmlFor="announcement-title">Title</label><input id="announcement-title" className="input" required maxLength={200} value={title} onChange={(event) => setTitle(event.target.value)} /></div>
              <div className="form-field"><label htmlFor="announcement-audience">Audience</label><select id="announcement-audience" className="select" value={audience} onChange={(event) => setAudience(event.target.value)}><option value="ALL">All participants</option><option value="STUDENTS">Students</option><option value="TEACHERS">Teachers</option><option value="EVALUATORS">Evaluators</option></select></div>
              <div className="form-field full"><label htmlFor="announcement-body">Announcement</label><textarea id="announcement-body" className="textarea" required value={body} onChange={(event) => setBody(event.target.value)} /></div>
            </div>
            {error && <p className="form-error">{error}</p>}
            <div className="row-actions" style={{ marginTop: 14 }}><button className="btn" type="button" onClick={() => setComposerOpen(false)}>Cancel</button><button className="btn primary" type="submit" disabled={saving || !title.trim() || !body.trim()}>{saving ? "Saving…" : editing ? "Update Announcement" : "Publish Announcement"}</button></div>
          </form>
        </section>
      )}

      <section className="card">
        <div className="activity-list">
          {announcements.map((a) => (
            <div key={a.id} className="activity">
              <div className="activity-dot">
                <PortalIcon name="bell" />
              </div>
              <div style={{ flex: 1 }}>
                <strong>{a.title}</strong>
                <p>{a.body}</p>
                {has("announcements.manage") && <div className="row-actions" style={{ marginTop: 8 }}><button className="btn small" type="button" onClick={() => openComposer(a)}>Edit</button><button className="btn small danger" type="button" onClick={() => void deleteAnnouncement(a.id)}>Delete</button></div>}
                <time>{dashboardDate(a.createdAt)} · {a.audience}</time>
              </div>
            </div>
          ))}
          {!loading && announcements.length === 0 && (
            <div className="empty"><strong>No announcements yet</strong><span>Published announcements will appear here from Event Service.</span></div>
          )}
          {loading && <div className="empty"><strong>Loading announcements…</strong></div>}
        </div>
      </section>
    </>
  );
}

// ─── 11. Evaluation Team ──────────────────────────────────────────────────────

function EvaluationTeamView() {
  type Evaluator = { id: string; name: string; email: string; role: "EVALUATOR"; mustChangePassword: boolean; deactivated: boolean };
  const { has } = usePortal();
  const [evaluators, setEvaluators] = useState<Evaluator[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    void gatewayRequest("/api/admin/users?page=0&size=200&role=EVALUATOR")
      .then(async (response) => (response.ok ? response.json() as Promise<{ entries: Evaluator[] }> : { entries: [] }))
      .then((payload) => { if (!cancelled) setEvaluators(payload.entries); })
      .catch((error) => console.error("Unable to load live evaluators.", error))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);
  const evaluatorPage = useTablePagination("evaluationTeam", evaluators);

  return (
    <>
      <PageHead
        title="Evaluation Team"
        description="Panel judges and scoring coordinators assessing hackathon projects."
      >
        {has("users.manage") && <span className="badge neutral">Live Auth Service directory</span>}
      </PageHead>

      <section className="card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Evaluator</th>
                <th>Role</th>
                <th>Assignment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {evaluatorPage.items.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="name-cell">
                      <div className="mini-avatar">
                        <PortalIcon name="user" />
                      </div>
                      <div>
                        <strong>{u.name}</strong>
                        <div className="subtle">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{roleNames[u.role.toLowerCase() as keyof typeof roleNames]}</td>
                  <td>Assignments load when teams are registered</td>
                  <td><StatusBadge status={u.mustChangePassword ? "Pending" : "Active"} /></td>
                </tr>
              ))}
              {!loading && evaluatorPage.items.length === 0 && (
                <tr><td colSpan={4}><div className="empty"><strong>No evaluators yet</strong><span>Create evaluator accounts through User Management to build the live evaluation panel.</span></div></td></tr>
              )}
              {loading && <tr><td colSpan={4}><div className="empty"><strong>Loading evaluators…</strong></div></td></tr>}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={evaluatorPage} itemLabel="evaluators" />
      </section>
    </>
  );
}

// ─── 12. Assigned Evaluations & Scoring ────────────────────────────────────────

type PublishedLeaderboardEntry = {
  eventId: string; teamId: string; teamName: string; projectName: string; category?: string | null;
  finalScore: number; rank: number; tie: boolean; shortlisted: boolean; publishedAt: string; stage: string;
};
type CurrentEventReference = { id: string };
type CurrentUsersTeam = { name: string; projectName: string; category?: string | null };

function ResultsView() {
  const { has, addToast } = usePortal();
  const canViewAllPublishedResults = has("results.publish");
  const canViewOwnResults = has("my_team.view");
  const [results, setResults] = useState<PublishedLeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);

  const loadResults = useCallback(async () => {
    setLoading(true);
    try {
      const eventResponse = await gatewayRequest("/api/events/current");
      if (!eventResponse.ok) throw new Error("No active hackathon is available.");
      const event = await eventResponse.json() as CurrentEventReference;
      const eventId = encodeURIComponent(event.id);

      if (canViewAllPublishedResults) {
        const response = await gatewayRequest(`/api/results?eventId=${eventId}`);
        if (!response.ok) throw new Error("Published results are unavailable.");
        const rankings = await response.json() as Omit<PublishedLeaderboardEntry, "teamName" | "projectName">[];
        if (!rankings.length) { setResults([]); return; }
        const teams = await gatewayRequest(`/api/teams?eventId=${eventId}`, { suppressErrorToast: true });
        const teamRows = teams.ok ? await teams.json() as DashboardTeam[] : [];
        const byId = new Map(teamRows.map(team => [team.id, team]));
        setResults(rankings.map(result => {
          const team = byId.get(result.teamId);
          return { ...result, teamName: team?.name ?? result.teamId, projectName: team?.projectName ?? "—", category: team?.category };
        }));
        return;
      }

      if (!canViewOwnResults) { setResults([]); return; }

      const [resultResponse, teamResponse] = await Promise.all([
        gatewayRequest(`/api/results/mine?eventId=${eventId}`, { suppressErrorToast: true }),
        gatewayRequest(`/api/teams/mine?eventId=${eventId}`),
      ]);
      if (!resultResponse.ok || !teamResponse.ok) {
        setResults([]);
        return;
      }
      const [result, team] = await Promise.all([
        resultResponse.json() as Promise<Omit<PublishedLeaderboardEntry, "teamName" | "projectName" | "category">>,
        teamResponse.json() as Promise<CurrentUsersTeam>,
      ]);
      setResults([{ ...result, teamName: team.name, projectName: team.projectName, category: team.category }]);
    } catch (error) {
      console.error("Unable to load published results.", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [canViewAllPublishedResults, canViewOwnResults]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadResults(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadResults]);

  const publishResults = async () => {
    if (!await confirmAction("Publish the official results for this hackathon?")) return;
    setPublishing(true);
    try {
      const eventResponse = await gatewayRequest("/api/events/current");
      if (!eventResponse.ok) throw new Error("No active hackathon is available.");
      const event = await eventResponse.json() as CurrentEventReference;
      const response = await gatewayRequest(`/api/results/publish?eventId=${encodeURIComponent(event.id)}`, { method: "POST" });
      if (!response.ok) return;
      addToast("Results published", "Official rankings are now available from the published result snapshot.");
      await loadResults();
    } catch (error) {
      console.error("Unable to publish results.", error);
    } finally {
      setPublishing(false);
    }
  };

  const resultsPage = useTablePagination("results", results, 5);
  const podium = results.filter((result) => result.rank <= 3).slice(0, 3);

  return (
    <>
      <PageHead
        title="Results &amp; Rankings"
        description="Released marks and rankings appear after results are published."
      >
        {has("results.publish") && (
          <button className="btn primary" type="button" onClick={() => void publishResults()} disabled={publishing}>
            <PortalIcon name="send" /> {publishing ? "Publishing…" : "Publish Results"}
          </button>
        )}
      </PageHead>

      <div className="grid two-col">
        <section className="card">
          <div className="card-head">
            <div>
              <h3>{canViewAllPublishedResults ? "Published Leaderboard" : canViewOwnResults ? "My Released Marks" : "Released Marks"}</h3>
              <p>{canViewAllPublishedResults ? "Rankings and marks from the published results." : canViewOwnResults ? "Your team’s published outcome." : "Team marks are available to team members and results administrators."}</p>
            </div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Team</th>
                  <th>Project</th>
                  <th scope="col">Released marks</th>
                  <th scope="col">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {resultsPage.items.map((result) => (
                  <tr key={result.teamId}>
                    <td><strong>#{result.rank}{result.tie ? " (tie)" : ""}</strong></td>
                    <td><strong>{result.teamName}</strong></td>
                    <td>{result.projectName}</td>
                    <td><strong>{Number(result.finalScore).toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong></td>
                    <td><StatusBadge status={result.shortlisted ? "Shortlisted" : "Published"} /></td>
                  </tr>
                ))}
                {!loading && resultsPage.items.length === 0 && (
                  <tr><td colSpan={5}><div className="empty"><strong>No published results yet</strong><span>Rankings will appear here after an administrator publishes submitted scores.</span></div></td></tr>
                )}
                {loading && <tr><td colSpan={5}><div className="empty"><strong>Loading published results…</strong></div></td></tr>}
              </tbody>
            </table>
          </div>
          <TablePagination pagination={resultsPage} itemLabel="published results" />
        </section>

        <section className="card">
          <div className="card-head">
            <div>
              <h3>Award Podium</h3>
              <p>Top teams from the same published snapshot</p>
            </div>
          </div>
          <div className="ranking-list">
            {podium.map((result) => (
              <div key={result.teamId} className="rank-row">
                <div className="rank-number">{result.rank}</div>
                <div className="rank-copy">
                  <strong>{result.teamName}</strong>
                  <span>{result.projectName}</span>
                </div>
                <div className="rank-score">{Number(result.finalScore).toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
              </div>
            ))}
            {!loading && podium.length === 0 && <div className="empty"><strong>No podium yet</strong><span>Publish results to show the top-ranked teams.</span></div>}
          </div>
        </section>
      </div>
    </>
  );
}

// ─── 14. Certificate ──────────────────────────────────────────────────────────

function UserManagementView() {
  const { users, openModal, openDrawer, setPage, setSelectedPermissionUser, setAccessMode, setPaginationPage, has } = usePortal();
  type ImportRow = { row: number; name: string; email: string; role: string; classLevel: string; errors: string[] };
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importRows, setImportRows] = useState<ImportRow[]>([]);
  const [importMessage, setImportMessage] = useState("");
  const [importBusy, setImportBusy] = useState(false);
  async function uploadUsers(preview: boolean) {
    if (!importFile) return;
    if (!preview && !await confirmAction(`Import ${importRows.length} users and send their account setup invitations?`)) return;
    setImportBusy(true); setImportMessage("");
    try {
      const data = new FormData(); data.append("file", importFile);
      const response = await gatewayRequest(`/api/admin/users/import-file${preview ? "/preview" : ""}`, { method: "POST", body: data, suppressErrorToast: true });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(body?.message || "The file could not be processed. Check the headers and data.");
      if (preview) { setImportRows(body as ImportRow[]); setImportMessage("Review the rows and correct any errors before importing."); }
      else { setImportRows([]); setImportFile(null); setImportMessage(`${Array.isArray(body) ? body.length : 0} users imported successfully. Refresh the page to update the list.`); }
    } catch (error) { setImportMessage(error instanceof Error ? error.message : "Import failed."); }
    finally { setImportBusy(false); }
  }
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filtered = users.filter((u) => {
    const matchesSearch =
      !search || [u.name, u.email, u.role, u.team].join(" ").toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });
  const usersPage = useTablePagination("users", filtered);

  return (
    <>
      <PageHead
        title="User Management"
        description="Manage portal accounts, roles, access permissions and student resumes."
      >
        <button className="btn primary" type="button" onClick={() => openModal("inviteUser")}>
          <PortalIcon name="plus" /> Invite User
        </button>
      </PageHead>

      {has("users.manage") && <section className="card card-pad" style={{ marginBottom: 20 }}>
        <h3>Import users from Excel</h3>
        <p>Use columns <strong>name</strong>, <strong>email</strong> and <strong>class</strong>. Optional role defaults to STUDENT. Valid classes: {CLASS_GROUPS.join(", ")}.</p>
        <input type="file" accept=".xlsx,.xls,.csv" aria-label="User spreadsheet" onChange={e => { setImportFile(e.target.files?.[0] || null); setImportRows([]); setImportMessage(""); }} />
        <div className="page-actions"><button type="button" className="btn" disabled={!importFile || importBusy} onClick={() => void uploadUsers(true)}>Preview file</button>
          {importRows.length > 0 && <><button type="button" className="btn" onClick={() => { setImportRows([]); setImportFile(null); }}>Cancel</button><button type="button" className="btn primary" disabled={importBusy || importRows.some(row => row.errors.length > 0)} onClick={() => void uploadUsers(false)}>Confirm import</button></>}</div>
        {importMessage && <p role="status">{importMessage}</p>}
        {importRows.length > 0 && <div className="table-scroll"><table><thead><tr><th>Row</th><th>Name</th><th>Email</th><th>Role</th><th>Class</th><th>Validation</th></tr></thead><tbody>{importRows.map(row => <tr key={row.row}><td>{row.row}</td><td>{row.name}</td><td>{row.email}</td><td>{row.role}</td><td>{row.classLevel || "—"}</td><td>{row.errors.length ? row.errors.join("; ") : "Ready"}</td></tr>)}</tbody></table></div>}
      </section>}

      <section className="card">
        <div className="table-tools figma-tools">
          <div className="search-wrap">
            <PortalIcon name="search" />
            <input
              className="input"
              placeholder="Search user name or email…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPaginationPage("users", 1); }}
            />
          </div>
          <select className="select" value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setPaginationPage("users", 1); }}>
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="teacher">Teachers / Mentors</option>
            <option value="evaluator">Evaluators</option>
            <option value="admin">Super Admins</option>
          </select>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Assignment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersPage.items.map((u) => (
                <tr key={u.id}>
                  <td>
                    <button
                      className="user-profile-link"
                      type="button"
                      onClick={() => openDrawer("userProfile", { userId: u.id })}
                    >
                      <div className="mini-avatar">
                        <PortalIcon name="user" />
                      </div>
                      <div>
                        <strong>{u.name}</strong>
                        <div className="subtle">{u.email}</div>
                      </div>
                    </button>
                  </td>
                  <td>{roleNames[u.role]}</td>
                  <td>{u.team}</td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="btn small"
                        type="button"
                        onClick={() => openDrawer("userProfile", { userId: u.id })}
                      >
                        <PortalIcon name="eye" /> Profile
                      </button>
                      <button
                        className="btn small"
                        type="button"
                        onClick={() => {
                          setSelectedPermissionUser(u.id);
                          setAccessMode("individual");
                          setPage("roles");
                        }}
                      >
                        Manage Access
                      </button>
                      <button
                        className="ghost-action danger-icon"
                        type="button"
                        onClick={() => openModal("deleteConfirm", { entityType: "user", id: u.id, name: u.name })}
                      >
                        <PortalIcon name="trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={usersPage} itemLabel="users" />
      </section>
    </>
  );
}

// ─── 16. Student Profiles ─────────────────────────────────────────────────────

function StudentProfilesView() {
  type ParticipationRow = {
    userId: string;
    name: string;
    email: string;
    classLevel: string | null;
    profileStarted: boolean;
    profileUpdatedAt: string | null;
  };
  type ParticipationPage = {
    entries: ParticipationRow[];
    page: number;
    size: number;
    totalElements: number;
    hasNext: boolean;
    classGroups: string[];
  };

  const { has, addToast } = usePortal();
  const [classGroup, setClassGroup] = useState("");
  const [page, setPage] = useState(0);
  const [directory, setDirectory] = useState<ParticipationPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [classEdit, setClassEdit] = useState<{ userId: string; value: string } | null>(null);
  const [savingClass, setSavingClass] = useState(false);
  const [directoryRevision, setDirectoryRevision] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => { if (!cancelled) setLoading(true); });
    const params = new URLSearchParams({ page: String(page), size: String(pageSize) });
    if (classGroup) params.set("classLevel", classGroup);
    void gatewayRequest(`/api/auth/student-profiles?${params.toString()}`)
      .then(async (response) => (response.ok ? response.json() as Promise<ParticipationPage> : null))
      .then((payload) => {
        if (!cancelled) setDirectory(payload);
      })
      .catch(() => {
        if (!cancelled) setDirectory(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [classGroup, page, directoryRevision]);

  async function saveStudentClass() {
    if (!classEdit || !isClassGroup(classEdit.value) || savingClass) return;
    if (!await confirmAction(`Save this student's class as ${classEdit.value}?`)) return;
    setSavingClass(true);
    try {
      const response = await gatewayRequest(`/api/auth/student-profiles/${encodeURIComponent(classEdit.userId)}/class-level`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classLevel: classEdit.value }),
        suppressErrorToast: true,
      });
      if (!response.ok) throw new Error("The student’s class could not be saved.");
      setClassEdit(null);
      setPage(0);
      setDirectoryRevision(value => value + 1);
      addToast("Class updated", "The student’s class group was saved.");
    } catch (failure) {
      addToast("Class update failed", failure instanceof Error ? failure.message : "Please try again.", "error");
    } finally {
      setSavingClass(false);
    }
  }

  const totalPages = Math.max(1, Math.ceil((directory?.totalElements || 0) / pageSize));
  const first = directory?.totalElements ? page * pageSize + 1 : 0;
  const last = directory ? Math.min((page + 1) * pageSize, directory.totalElements) : 0;

  return (
    <>
      <PageHead
        title="Student Profiles &amp; Resumes"
        description="Review live student participation by class group, based on profiles maintained in Auth Service."
      >
        <label className="subtle" htmlFor="studentClassGroup">Class group</label>
        <select
          className="select"
          id="studentClassGroup"
          value={classGroup}
          onChange={(event) => { setClassGroup(event.target.value); setPage(0); }}
        >
          <option value="">All class groups</option>
          {[...new Set([...CLASS_GROUPS, ...(directory?.classGroups || [])])].map((group) => <option key={group} value={group}>{group}</option>)}
        </select>
      </PageHead>

      <section className="card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Class / Year</th>
                <th>Profile participation</th>
                <th>Last updated</th>
              </tr>
            </thead>
            <tbody>
              {directory?.entries.map((student) => (
                  <tr key={student.userId}>
                    <td>
                      <strong>{student.name}</strong>
                      <div className="subtle">{student.email}</div>
                    </td>
                    <td>{classEdit?.userId === student.userId ? <div className="team-class-editor">
                      <label htmlFor="edit-student-class">Class group for {student.name}</label>
                      <ClassGroupSelect id="edit-student-class" value={classEdit.value} onChange={value => setClassEdit({ userId: student.userId, value })} />
                      <div className="row-actions">
                        <button type="button" className="btn small primary" disabled={savingClass || !isClassGroup(classEdit.value)} onClick={() => void saveStudentClass()}>Save class</button>
                        <button type="button" className="btn small" disabled={savingClass} onClick={() => setClassEdit(null)}>Cancel</button>
                      </div>
                    </div> : <div className="team-class-editor">
                      <span>{student.classLevel || "Class needs confirmation"}</span>
                      {has("users.manage") && <button type="button" className="btn small" disabled={savingClass} onClick={() => setClassEdit({ userId: student.userId, value: student.classLevel ?? "" })}>Set class</button>}
                    </div>}</td>
                    <td><StatusBadge status={student.profileStarted ? "Complete" : "Pending"} /></td>
                    <td>{student.profileUpdatedAt ? dashboardDate(student.profileUpdatedAt) : "Not started"}</td>
                  </tr>
                ))}
              {!loading && (!directory || directory.entries.length === 0) && (
                <tr><td colSpan={4}><div className="empty"><strong>No students found</strong><span>Try another class group, or invite students and ask them to complete their profiles.</span></div></td></tr>
              )}
              {loading && <tr><td colSpan={4}><div className="empty"><strong>Loading student participation…</strong></div></td></tr>}
            </tbody>
          </table>
        </div>
        {directory && (
          <nav className="pagination" aria-label="Student profiles pagination">
            <span>{directory.totalElements ? `Showing ${first}–${last} of ${directory.totalElements}` : "0 students"}</span>
            <div className="pager-buttons">
              <button className="page-btn" type="button" aria-label="Previous page" disabled={page === 0 || loading} onClick={() => setPage((current) => Math.max(0, current - 1))}>‹</button>
              <span className="page-btn active" aria-current="page">{page + 1}</span>
              <button className="page-btn" type="button" aria-label="Next page" disabled={!directory.hasNext || page + 1 >= totalPages || loading} onClick={() => setPage((current) => current + 1)}>›</button>
            </div>
          </nav>
        )}
      </section>
    </>
  );
}

function StudentProfileView() {
  const { currentUser, openModal } = usePortal();
  const profile = currentUser.profile || studentProfileDefaults;

  return (
    <>
      <PageHead
        title="My Student Profile"
        description="Maintain your student resume, technical interests and support needs."
      >
        <button className="btn primary" type="button" onClick={() => openModal("editProfile")}>
          <PortalIcon name="edit" /> Edit Profile
        </button>
      </PageHead>

      <div className="student-profile-layout">
        <section className="card">
          <div className="card-head">
            <div>
              <h3>Profile Resume Details</h3>
              <p>Accessible to mentors and evaluator desks.</p>
            </div>
          </div>
          <div className="card-pad">
            <dl className="detail-list clean">
              <div className="detail-row">
                <dt>Class / Year</dt>
                <dd>{profile.classLevel}</dd>
              </div>
              <div className="detail-row">
                <dt>Technical Interests</dt>
                <dd>{profile.interests}</dd>
              </div>
              <div className="detail-row">
                <dt>Skills &amp; Languages</dt>
                <dd>{profile.skills}</dd>
              </div>
              <div className="detail-row">
                <dt>Short Bio</dt>
                <dd>{profile.bio}</dd>
              </div>
              <div className="detail-row">
                <dt>Project Contributions</dt>
                <dd>{profile.contributions}</dd>
              </div>
              <div className="detail-row">
                <dt>Support Needed</dt>
                <dd>{profile.helpNeeded}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="card student-resume">
          <div className="student-resume-head">
            <div className="avatar">
              <PortalIcon name="user" />
            </div>
            <div>
              <strong>{currentUser.name}</strong>
              <span>{profile.classLevel} · {currentUser.team}</span>
            </div>
          </div>
          <div className="resume-block">
            <h4>About</h4>
            <p>{profile.bio}</p>
          </div>
          <div className="resume-block">
            <h4>Contributions</h4>
            <p>{profile.contributions}</p>
          </div>
        </section>
      </div>
    </>
  );
}

// ─── 17. Roles & Permissions ──────────────────────────────────────────────────

function RolesView() {
  const {
    accessMode,
    setAccessMode,
    baseRolePermissions,
    authAdministrationState,
    rolePermissionKeys,
    reloadAccess,
    loadIndividualGrants,
    customRoles,
    customRoleAssignments,
    accessUsers,
    createAccessRole,
    assignAccessRole,
    currentUser,
    has,
    permissionSettingFor,
    toggleRolePermission,
    setPersonPermission,
    users,
    selectedPermissionUser,
  } = usePortal();

  const [search, setSearch] = useState("");
  const [individualStatus, setIndividualStatus] = useState<{ id: string; ready: boolean }>();
  const [roleName, setRoleName] = useState("");
  const [newPermissions, setNewPermissions] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [assignmentUser, setAssignmentUser] = useState("");
  const [assignmentRole, setAssignmentRole] = useState("");
  const [assignmentNotice, setAssignmentNotice] = useState("");
  const [matrixRole, setMatrixRole] = useState("");
  const roles = [
    ["student", "Student"], ["teacher", "Teacher / Mentor"], ["evaluator", "Evaluator"], ["admin", "Administrator"],
  ].map(([id, name]) => ({ id, name, permissions: baseRolePermissions[id] || [], custom: false }))
    .concat(customRoles.map((role) => ({ ...role, custom: true })));
  const matrixRoles = matrixRole ? roles.filter((role) => role.id === matrixRole) : roles;
  const descriptions = new Map(PERMISSION_CATALOG.flatMap((group) => group.items).map((item) => [item.key, item]));
  const permissionItems = rolePermissionKeys.map((key) => descriptions.get(key) ?? { key, label: key, description: "" });
  const query = search.trim().toLowerCase();
  const permissionModules = PERMISSION_CATALOG.map(module => ({
    name: module.group,
    items: permissionItems.filter(item => module.items.some(entry => entry.key === item.key)),
  })).concat([{ name: "Other permissions", items: permissionItems.filter(item => !descriptions.has(item.key)) }]);
  const filteredModules = permissionModules.map(module => ({
    ...module,
    items: module.items.filter(item => `${module.name} ${item.label} ${item.key}`.toLowerCase().includes(query)),
  })).filter(module => module.items.length > 0);
  const individualPage = useTablePagination("individualPermissions", permissionItems, 8);
  const rolesPage = useTablePagination("roles", roles);
  const person = users.find((user) => user.id === selectedPermissionUser);
  useEffect(() => {
    if (accessMode !== "individual" || !selectedPermissionUser) return;
    const controller = new AbortController();
    void loadIndividualGrants(selectedPermissionUser, controller.signal).then((ready) => {
      if (!controller.signal.aborted) setIndividualStatus({ id: selectedPermissionUser, ready });
    });
    return () => controller.abort();
  }, [accessMode, loadIndividualGrants, selectedPermissionUser]);

  if (!has("roles.manage")) {
    return <PageHead title="Roles & Permissions" description="You need permission to manage roles." />;
  }
  if (authAdministrationState !== "ready") {
    const unavailable = authAdministrationState === "error";
    return (
      <>
        <PageHead
          title="Roles &amp; Permissions"
          description="System roles, default permissions matrix and individual authorization overrides."
        />
        <section className="card"><div className="empty"><strong>{unavailable ? "Permissions could not be loaded" : "Loading permissions…"}</strong>
          {unavailable && <button className="btn small" type="button" onClick={() => void reloadAccess()}>Retry</button>}
        </div></section>
      </>
    );
  }

  if (accessMode === "matrix") {
    return (
      <>
        <PageHead
          title="Permissions Matrix"
          description="Grant or revoke module access for every base system role."
        >
          <button className="btn" type="button" onClick={() => setAccessMode("roles")}>
            &larr; Back to Roles
          </button>
        </PageHead>

        <section className="card">
          <div className="card-pad">
            <div className="permission-filters"><label>Find a permission <input className="input" type="search" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <label>Role <select className="select" value={matrixRole} onChange={(event) => setMatrixRole(event.target.value)}>
              <option value="">All roles</option>
              {roles.map((role) => <option value={role.id} key={role.id}>{role.name}</option>)}
            </select></label></div>
            <p className="subtle">Changes are saved when you select or clear a checkbox.</p>
            {error && <p role="alert">{error}</p>}
          </div>
          {filteredModules.length === 0 && <div className="empty">No matching permissions.</div>}
          {filteredModules.map(module => (
            <details className="permission-module" key={module.name} open>
              <summary>{module.name} <span className="subtle">({module.items.length})</span></summary>
              <div className="table-scroll">
                <table className="permission-matrix" aria-label={`${module.name} permissions`}>
                  <thead><tr><th scope="col">Permission</th>{matrixRoles.map(role => <th key={role.id} scope="col">{role.name}</th>)}</tr></thead>
                  <tbody>
                    {module.items.map(item => (
                      <tr key={item.key}>
                        <th scope="row"><strong>{item.label}</strong><div className="subtle">{item.description}</div></th>
                        {matrixRoles.map(role => {
                          const isGranted = role.permissions.includes(item.key);
                          const locked = role.id === "admin" && ["roles.manage", "users.manage"].includes(item.key);
                          return <td key={role.id}><input className="permission-checkbox" type="checkbox"
                            aria-label={`${role.name}: ${item.label}`} checked={isGranted} disabled={saving || (locked && isGranted)}
                            onChange={async () => {
                              setSaving(true);
                              setError("");
                              try {
                                if (!await toggleRolePermission(role.id, item.key, role.custom)) setError("The permission could not be saved.");
                              } finally {
                                setSaving(false);
                              }
                            }} /></td>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ))}
        </section>
      </>
    );
  }

  if (accessMode === "individual") {
    if (!person) {
      return <><PageHead title="Manage Access" description="Individual authorization overrides from Auth Service." /><section className="card"><div className="empty"><strong>No users are available</strong><span>Invite users through User Management, then grant any additional access here.</span></div></section></>;
    }
    if (individualStatus?.id !== person.id || !individualStatus.ready) {
      return <><PageHead title={`Manage Access: ${person.name}`} description="Individual permissions">
        <button className="btn" type="button" onClick={() => { setIndividualStatus(undefined); setAccessMode("roles"); }}>Back to Roles</button>
      </PageHead><section className="card"><p className="empty">{individualStatus?.id === person.id ? "Individual permissions could not be loaded." : "Loading individual permissions…"}</p></section></>;
    }

    return (
      <>
        <PageHead
          title={`Manage Access: ${person.name}`}
          description={`Fine-tune specific granular permission overrides for ${person.name}.`}
        >
          <button className="btn" type="button" onClick={() => setAccessMode("roles")}>
            &larr; Back to Roles
          </button>
        </PageHead>

        <section className="card">
          <div className="card-pad" style={{ borderBottom: "1px solid var(--line)" }}>
            <strong>Base Role:</strong> {roleNames[person.role]} · {person.email}
            <div className="subtle" style={{ marginTop: 6 }}>Individual permissions are additional grants. Removing a grant returns the person to this role&apos;s live default; use the Permissions Matrix to change a role default.</div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Permission</th>
                  <th>Description</th>
                  <th>Override Setting</th>
                </tr>
              </thead>
              <tbody>
                {individualPage.items.map((item) => (
                  <tr key={item.key}>
                    <td><strong>{item.label}</strong></td>
                    <td>{item.description}</td>
                    <td>
                      <select
                        className="select small"
                        value={permissionSettingFor(person.id, item.key)}
                        onChange={(e) =>
                          setPersonPermission(person.id, item.key, e.target.value === "grant" ? "grant" : "inherit")
                        }
                      >
                        <option value="inherit">Inherit Role Default</option>
                        <option value="grant">Grant Additional Permission</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination pagination={individualPage} itemLabel="permissions" />
        </section>
      </>
    );
  }

  return (
    <>
      <PageHead
        title="Roles &amp; Permissions"
        description="Live role defaults and individual additional grants from Auth Service."
      >
        <button className="btn" type="button" onClick={() => { setSearch(""); setMatrixRole(""); setError(""); setAccessMode("matrix"); }}>
          Permissions Matrix
        </button>
        <button className="btn primary" type="button" onClick={() => { setError(""); setCreating((open) => !open); }}>
          {creating ? "Close role form" : "Create role"}
        </button>
      </PageHead>

      {creating && <section className="card card-pad">
        <form onSubmit={async (event) => {
          event.preventDefault(); setSaving(true); setError("");
          const failure = await createAccessRole(roleName.trim(), newPermissions);
          setSaving(false);
          if (failure) setError(failure);
          else { setRoleName(""); setNewPermissions([]); setCreating(false); }
        }}>
          <label>Role name <input className="input" required maxLength={80} value={roleName}
            onChange={(event) => setRoleName(event.target.value)} /></label>
          <fieldset className="role-grant-options">
            <legend>Permissions</legend>
            {permissionModules.filter(module => module.items.length).map(module => (
              <details key={module.name} className="permission-module">
                <summary>{module.name} <span className="subtle">({module.items.filter(item => newPermissions.includes(item.key)).length} selected)</span></summary>
                <div className="permission-module-options">
                  {module.items.map(item => <label key={item.key}>
                    <input className="permission-checkbox" type="checkbox" checked={newPermissions.includes(item.key)}
                      onChange={event => setNewPermissions(current => event.target.checked
                        ? [...current, item.key] : current.filter(key => key !== item.key))} /> {item.label}
                  </label>)}
                </div>
              </details>
            ))}
          </fieldset>
          {error && <p role="alert">{error}</p>}
          <button className="btn primary" type="submit" disabled={saving || !roleName.trim()}>Save role</button>
        </form>
      </section>}
      <section className="card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>Type</th>
                <th>Permissions Count</th>
                <th>Configure</th>
              </tr>
            </thead>
            <tbody>
              {rolesPage.items.map((role) => (
                <tr key={role.id}>
                  <td>
                    <strong>{role.name}</strong>
                  </td>
                  <td><span className="badge neutral">{role.custom ? "Custom" : "Built-in"}</span></td>
                  <td><strong>{role.permissions.length}</strong> permissions</td>
                  <td>
                    <button
                      className="btn small"
                      type="button"
                      onClick={() => { setSearch(""); setMatrixRole(role.id); setError(""); setAccessMode("matrix"); }}
                    >
                      Configure
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={rolesPage} itemLabel="roles" />
      </section>
      {customRoles.length > 0 && has("users.manage") && <section className="card card-pad">
        <h3>Assign a custom role</h3>
        <p className="subtle">Custom grants are added to the user&apos;s built-in and individual permissions.</p>
        <form className="role-assignment" onSubmit={async (event) => {
          event.preventDefault(); setSaving(true);
          const success = await assignAccessRole(assignmentUser, assignmentRole);
          setAssignmentNotice(success ? "Custom role assignment saved." : "The assignment could not be saved.");
          setSaving(false);
        }}>
          <label>User <select className="select" required value={assignmentUser} onChange={(event) => {
            setAssignmentUser(event.target.value); setAssignmentRole(customRoleAssignments[event.target.value] || "");
            setAssignmentNotice("");
          }}>
            <option value="">Select a user</option>
            {accessUsers.filter((user) => user.id !== currentUser.id).map((user) =>
              <option key={user.id} value={user.id}>{user.name} · {user.email}</option>)}
          </select></label>
          <label>Custom role <select className="select" value={assignmentRole}
            onChange={(event) => { setAssignmentRole(event.target.value); setAssignmentNotice(""); }}>
            <option value="">No custom role</option>
            {customRoles.map((role) => <option value={role.id} key={role.id}>{role.name}</option>)}
          </select></label>
          <button className="btn primary" type="submit" disabled={saving || !assignmentUser}>Save assignment</button>
          <p role="status">{assignmentNotice}</p>
        </form>
      </section>}
    </>
  );
}

// ─── 18. Event Setup ──────────────────────────────────────────────────────────

const eventStageOptions = [
  ["IDEATION", "Ideation"], ["IDEA_PRESENTATION", "Idea Presentation"],
  ["PROTOTYPE", "Prototype"], ["FINAL", "Final Awarding"],
] as const;
type ScheduleStage = typeof eventStageOptions[number][0];
type ActiveStage = Exclude<ScheduleStage, "IDEA_PRESENTATION">;
type StageDates = { stage: ScheduleStage; startDate: string; endDate: string };
type EventDetails = { name: string; academicYear: string; description: string; startDate: string; endDate: string; venue: string };
type EventConfiguration = EventDetails & { id: string; currentStage: ActiveStage; schedule: StageDates[] };
type StageEdit = { kind: "dates"; dates: StageDates } | { kind: "activate"; stage: ActiveStage; reason: string };

const emptyEventDetails: EventDetails = { name: "", academicYear: "", description: "", startDate: "", endDate: "", venue: "" };
const eventDateFormatter = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function eventDate(value: string) {
  return eventDateFormatter.format(new Date(`${value}T00:00:00Z`));
}

function stageDateRange(dates?: StageDates) {
  if (!dates) return "Dates not set";
  return dates.startDate === dates.endDate ? eventDate(dates.startDate) : `${eventDate(dates.startDate)} – ${eventDate(dates.endDate)}`;
}

async function saveEventSettings(path: string, method: "PUT" | "POST", payload: object): Promise<EventConfiguration> {
  const response = await gatewayRequest(path, { method, suppressErrorToast: true,
    headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!response.ok) {
    const message = await response.text();
    if (response.headers.get("content-type")?.includes("text/plain") && message.trim()) throw new Error(message);
    if (response.status === 403) throw new Error("You do not have permission to make this change.");
    throw new Error("The event service could not save this change. Check the values and try again.");
  }
  return response.json() as Promise<EventConfiguration>;
}

async function readEventSettings(path: string): Promise<EventConfiguration> {
  const response = await gatewayRequest(path, { suppressErrorToast: true });
  if (!response.ok) throw new Error("The latest event configuration could not be loaded. Try saving again.");
  return response.json() as Promise<EventConfiguration>;
}

function EventSetupView() {
  const { has, setPage, addToast } = usePortal();
  const canViewPitches = has("pitch_schedule.view");
  const canActivateStage = has("stages.manage");
  const [event, setEvent] = useState<EventConfiguration | null>(null);
  const [details, setDetails] = useState<EventDetails>(emptyEventDetails);
  const [edit, setEdit] = useState<StageEdit | null>(null);
  const [pitchDays, setPitchDays] = useState<string[] | null>(null);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const eventId = event?.id;
  const registration = event?.schedule.find(({ stage }) => stage === "IDEATION");

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const response = await gatewayRequest("/api/events/current", { signal: controller.signal, suppressErrorToast: true });
        if (!response.ok && response.status !== 404) throw new Error("Event unavailable");
        const current = response.ok ? await response.json() as EventConfiguration : null;
        if (controller.signal.aborted) return;
        setEvent(current);
        setDetails(current ? { name: current.name, academicYear: current.academicYear ?? "", description: current.description ?? "",
          startDate: current.startDate, endDate: current.endDate, venue: current.venue ?? "" } : emptyEventDetails);
        setLoadState("ready");
      } catch {
        if (!controller.signal.aborted) setLoadState("error");
      }
    })();
    return () => controller.abort();
  }, [revision]);

  useEffect(() => {
    if (!eventId || !canViewPitches) return;
    const controller = new AbortController();
    void gatewayRequest(`/api/pitches?eventId=${encodeURIComponent(eventId)}`, { signal: controller.signal, suppressErrorToast: true })
      .then(async (response) => {
        if (!response.ok) return;
        const pitches = await response.json() as Array<{ date: string }>;
        if (!controller.signal.aborted) setPitchDays([...new Set(pitches.map(({ date }) => date))].sort());
      }).catch(() => {});
    return () => controller.abort();
  }, [eventId, canViewPitches]);

  function beginDateEdit(stage: ScheduleStage) {
    setSaveError("");
    setEdit({ kind: "dates", dates: event?.schedule.find((item) => item.stage === stage) ?? { stage, startDate: "", endDate: "" } });
  }

  async function save(operation: () => Promise<EventConfiguration>, success: string) {
    setSaving(true);
    setSaveError("");
    try {
      setEvent(await operation());
      setEdit(null);
      addToast(success, "The event configuration is up to date.");
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "The change could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function saveDetails(form: React.FormEvent<HTMLFormElement>) {
    form.preventDefault();
    if (saving) return;
    if (!await confirmAction(`${eventId ? "Save changes to" : "Create"} the hackathon “${details.name.trim()}”?`)) return;
    const path = eventId ? `/api/events/${encodeURIComponent(eventId)}` : "/api/events";
    void save(async () => {
      const currentStage = eventId ? (await readEventSettings(path)).currentStage : "IDEATION";
      return saveEventSettings(path, eventId ? "PUT" : "POST", { ...details, name: details.name.trim(),
        description: details.description.trim(), venue: details.venue.trim() || null, currentStage, status: "ACTIVE" });
    }, eventId ? "Event configuration saved" : "Hackathon created");
  }

  async function saveStage(form: React.FormEvent<HTMLFormElement>) {
    form.preventDefault();
    if (!event || !edit || saving) return;
    if (!await confirmAction(edit.kind === "activate" ? `Make ${stageLabel(edit.stage)} the active stage?` : `Save the dates for ${stageLabel(edit.dates.stage)}?`)) return;
    const path = `/api/events/${encodeURIComponent(event.id)}`;
    if (edit.kind === "activate") {
      if (canActivateStage && edit.reason.trim()) {
        void save(() => saveEventSettings(`${path}/stage/override`, "POST", { stage: edit.stage, reason: edit.reason.trim() }), "Active stage updated");
      }
      return;
    }
    void save(async () => {
      const current = await readEventSettings(path);
      const schedule = eventStageOptions.flatMap(([stage]) => {
        const dates = stage === edit.dates.stage ? edit.dates : current.schedule.find((item) => item.stage === stage);
        return dates ? [{ stage, startDate: dates.startDate, endDate: dates.endDate }] : [];
      });
      if (schedule.some((row, index) => index > 0 && row.startDate <= schedule[index - 1].endDate)) {
        throw new Error("Stage dates must follow the timeline order and cannot overlap.");
      }
      return saveEventSettings(`${path}/schedule`, "PUT", schedule);
    }, "Stage dates saved");
  }

  return (
    <>
      <PageHead
        title="Event Setup &amp; Configuration"
        description="Manage hackathon dates, active stages and venues."
      />
      {loadState === "loading" && <p className="empty" role="status">Loading event configuration…</p>}
      {loadState === "error" && <div className="card card-pad" role="alert">Event configuration could not be loaded. <button className="btn small" type="button" onClick={() => {
        setLoadState("loading");
        setRevision(value => value + 1);
      }}>Try again</button></div>}
      {saveError && <p className="card card-pad" role="alert">{saveError}</p>}
      {loadState === "ready" && <div className="grid two-col event-setup-grid">
        <section className="card">
          <div className="card-head">
            <div>
              <h3>Event Details</h3>
              <p>{event ? "Core dates used across participant dashboards." : "Create the active hackathon to configure its stage timeline."}</p>
            </div>
          </div>
          <form className="card-pad event-setup-form" onSubmit={saveDetails}>
            <div className="form-grid">
              <div className="form-field full">
                <label htmlFor="event-title">Event Title</label>
                <input className="input" id="event-title" required maxLength={150} value={details.name} onChange={form => setDetails({ ...details, name: form.target.value })} />
              </div>
              {event && <>
                <div className="form-field event-setup-summary">
                  <span>Registration Window</span>
                  <p>{stageDateRange(registration)}</p>
                  <button className="btn small" type="button" disabled={saving} onClick={() => beginDateEdit("IDEATION")}>Edit registration dates</button>
                </div>
                {canViewPitches && <div className="form-field event-setup-summary">
                  <span>Pitch Presentation Day</span>
                  <p>{pitchDays === null ? "See the pitch schedule for dates." : pitchDays.length ? pitchDays.map(eventDate).join(", ") : "No pitches scheduled"}</p>
                  <button className="btn small" type="button" onClick={() => setPage("schedule")}>Open Pitch Schedule</button>
                </div>}
              </>}
              <div className="form-field full">
                <label htmlFor="event-venue">Main Venue</label>
                <input className="input" id="event-venue" maxLength={200} value={details.venue} onChange={form => setDetails({ ...details, venue: form.target.value })} />
              </div>
              <div className="form-field"><label htmlFor="event-start">Event start date</label>
                <input className="input" id="event-start" type="date" required value={details.startDate} onChange={form => setDetails({ ...details, startDate: form.target.value })} /></div>
              <div className="form-field"><label htmlFor="event-end">Event end date</label>
                <input className="input" id="event-end" type="date" required min={details.startDate} value={details.endDate} onChange={form => setDetails({ ...details, endDate: form.target.value })} /></div>
              <div className="form-field full"><label htmlFor="event-year">Academic year</label>
                <input className="input" id="event-year" required pattern="[0-9]{4}/[0-9]{4}" placeholder="YYYY/YYYY" value={details.academicYear} onChange={form => setDetails({ ...details, academicYear: form.target.value })} /></div>
              <div className="form-field full"><label htmlFor="event-description">Event description</label>
                <textarea className="textarea" id="event-description" required rows={2} maxLength={5000} value={details.description} onChange={form => setDetails({ ...details, description: form.target.value })} /></div>
            </div>
            <button className="btn primary" type="submit" disabled={saving}>
              <PortalIcon name="save" /> {event ? "Save Event Configuration" : "Create Hackathon"}
            </button>
          </form>
        </section>

        <section className="card">
          <div className="card-head">
            <div>
              <h3>Hackathon Stage Timeline</h3>
              <p>Set which delivery stage is currently active.</p>
            </div>
          </div>
          <div className="card-pad event-stage-list">
            {!event && <p className="subtle">Create a hackathon to set up its stages.</p>}
            {event && eventStageOptions.map(([stage, label], index) => {
              const dates = event.schedule.find((item) => item.stage === stage);
              const currentIndex = eventStageOptions.findIndex(([key]) => key === event.currentStage);
              const status = stage === event.currentStage ? "Active" : index < currentIndex ? "Complete" : "Upcoming";
              const editingDates = edit?.kind === "dates" && edit.dates.stage === stage;
              const activating = edit?.kind === "activate" && edit.stage === stage;
              return <div key={stage} className="event-stage-item">
                <div className="stage-management-row">
                  <div><strong>{label}</strong><small>{stageDateRange(dates)}</small></div>
                  <div className="stage-management-actions">
                    <StatusBadge status={status} />
                    <button className="btn small" type="button" disabled={saving} aria-label={`Edit dates for ${label}`} onClick={() => beginDateEdit(stage)}>Edit dates</button>
                    {canActivateStage && stage !== "IDEA_PRESENTATION" && status !== "Active" &&
                      <button className="btn small primary" type="button" disabled={saving} aria-label={`Set ${label} active`} onClick={() => {
                        setSaveError("");
                        setEdit({ kind: "activate", stage, reason: "" });
                      }}>Set Active</button>}
                  </div>
                </div>
                {(editingDates || activating) && <form className="event-stage-edit" onSubmit={saveStage} aria-label={`${label} ${editingDates ? "dates" : "activation"}`}>
                  {edit?.kind === "dates" && <div className="form-grid">
                    <div className="form-field"><label htmlFor="stage-start">Start date</label>
                      <input className="input" type="date" id="stage-start" required autoFocus value={edit.dates.startDate} onChange={form => setEdit({ ...edit, dates: { ...edit.dates, startDate: form.target.value } })} /></div>
                    <div className="form-field"><label htmlFor="stage-end">End date</label>
                      <input className="input" type="date" id="stage-end" required min={edit.dates.startDate} value={edit.dates.endDate} onChange={form => setEdit({ ...edit, dates: { ...edit.dates, endDate: form.target.value } })} /></div>
                  </div>}
                  {edit?.kind === "activate" && <div className="form-field"><label htmlFor="stage-reason">Reason for changing stage</label>
                    <input className="input" id="stage-reason" required autoFocus value={edit.reason} onChange={form => setEdit({ ...edit, reason: form.target.value })} /></div>}
                  <div className="row-actions">
                    <button className="btn small primary" type="submit" disabled={saving || (edit?.kind === "activate" && !edit.reason.trim())}>{editingDates ? "Save dates" : "Confirm stage"}</button>
                    <button className="btn small" type="button" disabled={saving} onClick={() => { setEdit(null); setSaveError(""); }}>Cancel</button>
                  </div>
                </form>}
              </div>;
            })}
          </div>
        </section>
      </div>}
    </>
  );
}

// ─── 20. Mentor Assignment ────────────────────────────────────────────────────

function MentorAssignmentView() {
  type MentorAssignment = { id: string; teamId: string; teacherId: string; assignedAt: string };
  type MentorRequest = { id: string; teamId: string; teacherId: string; status: "PENDING" | "APPROVED" | "REJECTED" };

  const { addToast, has } = usePortal();
  const [event, setEvent] = useState<DashboardEvent | null>(null);
  const [teams, setTeams] = useState<DashboardTeam[]>([]);
  const [teachers, setTeachers] = useState<DashboardUser[]>([]);
  const [assignments, setAssignments] = useState<MentorAssignment[]>([]);
  const [requests, setRequests] = useState<MentorRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingTeamId, setSavingTeamId] = useState<string | null>(null);
  const [reviewingRequestId, setReviewingRequestId] = useState<string | null>(null);
  const canManage = has("mentor_assignment.manage");
  const canApprove = has("mentor_assignment.approve");

  const loadAssignments = useCallback(async () => {
    setLoading(true);
    try {
      const eventResponse = await gatewayRequest("/api/events/current");
      if (!eventResponse.ok) throw new Error("No active hackathon is available for mentor assignment.");
      const currentEvent = await eventResponse.json() as DashboardEvent;
      const [teamsResponse, teachersResponse, assignmentsResponse, requestsResponse] = await Promise.all([
        gatewayRequest(`/api/teams?eventId=${encodeURIComponent(currentEvent.id)}`),
        gatewayRequest("/api/admin/users?page=0&size=200&role=TEACHER"),
        gatewayRequest("/api/mentor-assignments"),
        canApprove ? gatewayRequest("/api/mentor-assignment-requests") : Promise.resolve(null),
      ]);
      if (!teamsResponse.ok) throw new Error("Registered teams could not be loaded.");
      if (!teachersResponse.ok) throw new Error("Teacher accounts could not be loaded.");
      if (!assignmentsResponse.ok) throw new Error("Current mentor assignments could not be loaded.");

      const teamRows = await teamsResponse.json() as DashboardTeam[];
      const teacherPage = await teachersResponse.json() as { entries: DashboardUser[] };
      const assignmentRows = await assignmentsResponse.json() as MentorAssignment[];
      const requestRows = requestsResponse?.ok ? await requestsResponse.json() as MentorRequest[] : [];
      setEvent(currentEvent);
      setTeams(teamRows);
      setTeachers(teacherPage.entries.filter((user) => user.role === "TEACHER"));
      setAssignments(assignmentRows);
      setRequests(requestRows);
    } catch (error) {
      setEvent(null);
      setTeams([]);
      setTeachers([]);
      setAssignments([]);
      setRequests([]);
      addToast("Mentor assignments unavailable", error instanceof Error ? error.message : "The mentor assignment data could not be loaded.", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast, canApprove]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadAssignments(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadAssignments]);

  const teacherById = useMemo(() => new Map(teachers.map((teacher) => [teacher.id, teacher])), [teachers]);
  const assignmentByTeam = useMemo(() => new Map(assignments.map((assignment) => [assignment.teamId, assignment])), [assignments]);
  const teamById = useMemo(() => new Map(teams.map((team) => [team.id, team])), [teams]);
  const mentorRequestsPage = useTablePagination("mentorRequestsLive", requests);
  const mentorTeamsPage = useTablePagination("mentorTeamsLive", teams);

  const assignMentor = async (teamId: string, teacherId: string) => {
    if (!teacherId) return;
    if (!await confirmAction(`Assign ${teacherById.get(teacherId)?.name || "this mentor"} to ${teamById.get(teamId)?.name || "this team"}?`)) return;
    setSavingTeamId(teamId);
    try {
      const response = await gatewayRequest("/api/mentor-assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        suppressErrorToast: true,
        body: JSON.stringify({ teamId, teacherId }),
      });
      const body = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) throw new Error(body?.message || "The mentor assignment could not be saved.");
      const teamName = teamById.get(teamId)?.name || "the team";
      const teacherName = teacherById.get(teacherId)?.name || "The selected teacher";
      await loadAssignments();
      addToast("Mentor assigned", `${teacherName} is now assigned to ${teamName}.`, "success");
    } catch (error) {
      addToast("Mentor not assigned", error instanceof Error ? error.message : "The mentor assignment could not be saved.", "error");
    } finally {
      setSavingTeamId(null);
    }
  };

  const reviewRequest = async (requestId: string, approved: boolean) => {
    if (!await confirmAction(`${approved ? "Approve" : "Decline"} this mentor change request?`)) return;
    setReviewingRequestId(requestId);
    try {
      const response = await gatewayRequest(`/api/mentor-assignment-requests/${encodeURIComponent(requestId)}/${approved ? "approve" : "reject"}`, { method: "POST", suppressErrorToast: true });
      const body = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) throw new Error(body?.message || "The mentor request could not be updated.");
      await loadAssignments();
      addToast(approved ? "Mentor request approved" : "Mentor request declined", approved ? "The mentor assignment was updated." : "The request was declined.", "success");
    } catch (error) {
      addToast("Mentor request not updated", error instanceof Error ? error.message : "The mentor request could not be updated.", "error");
    } finally {
      setReviewingRequestId(null);
    }
  };

  return (
    <>
      <PageHead
        title="Mentor Assignment"
        description="Review teacher-team pairing and process mentor change requests."
      />

      {mentorRequestsPage.items.length > 0 && (
        <section className="card" style={{ marginBottom: 20 }}>
          <div className="card-head">
            <div>
              <h3>Mentor Change Requests</h3>
            </div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Team</th>
                  <th>Requester</th>
                  <th>Requested Change</th>
                  <th>Reason</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {mentorRequestsPage.items.map((req) => {
                  const team = teamById.get(req.teamId);
                  const requestedTeacher = teacherById.get(req.teacherId);
                  const currentAssignment = assignmentByTeam.get(req.teamId);
                  const currentTeacher = currentAssignment ? teacherById.get(currentAssignment.teacherId) : undefined;
                  return (
                  <tr key={req.id}>
                    <td><strong>{team?.name || "Team no longer available"}</strong></td>
                    <td>{requestedTeacher?.name || "Teacher no longer available"}</td>
                    <td>{currentTeacher?.name || "Unassigned"} &rarr; {requestedTeacher?.name || "Requested teacher"}</td>
                    <td>Teacher requested assignment</td>
                    <td>
                      {req.status === "PENDING" ? (
                        <div className="row-actions">
                          <button
                            className="btn small primary"
                            type="button"
                            disabled={reviewingRequestId === req.id}
                            onClick={() => void reviewRequest(req.id, true)}
                          >
                            Approve
                          </button>
                          <button
                            className="btn small danger"
                            type="button"
                            disabled={reviewingRequestId === req.id}
                            onClick={() => void reviewRequest(req.id, false)}
                          >
                            Decline
                          </button>
                        </div>
                      ) : (
                        <StatusBadge status={req.status === "APPROVED" ? "Approved" : "Declined"} />
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <TablePagination pagination={mentorRequestsPage} itemLabel="requests" />
        </section>
      )}

      <section className="card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Team</th>
                <th>Project Track</th>
                <th>Current Mentor</th>
                <th>Assign New Mentor</th>
              </tr>
            </thead>
            <tbody>
              {mentorTeamsPage.items.map((team) => {
                const assignment = assignmentByTeam.get(team.id);
                const mentor = assignment ? teacherById.get(assignment.teacherId) : undefined;
                return (
                <tr key={team.id}>
                  <td><strong>{team.name || "Unnamed team"}</strong></td>
                  <td>{team.projectName || "Project not named"}{team.category ? ` (${team.category})` : ""}</td>
                  <td>{mentor?.name || "Unassigned"}</td>
                  <td>
                    <select
                      className="select small"
                      value={assignment?.teacherId || ""}
                      disabled={!canManage || savingTeamId === team.id || teachers.length === 0}
                      onChange={(e) => void assignMentor(team.id, e.target.value)}
                    >
                      <option value="" disabled>{teachers.length === 0 ? "No teacher accounts available" : "Select a mentor"}</option>
                      {teachers.map((teacher) => (
                        <option key={teacher.id} value={teacher.id}>
                          {teacher.name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
                );
              })}
              {!loading && mentorTeamsPage.items.length === 0 && (
                <tr><td colSpan={4}><div className="empty"><strong>No registered teams</strong><span>Teams will appear here after they are created for {event?.name || "the active hackathon"}.</span></div></td></tr>
              )}
              {loading && <tr><td colSpan={4}><div className="empty"><strong>Loading mentor assignments…</strong></div></td></tr>}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={mentorTeamsPage} itemLabel="teams" />
      </section>
    </>
  );
}

// ─── 21. Settings & Audit ─────────────────────────────────────────────────────

function SettingsView() {
  const { addToast } = usePortal();

  return (
    <>
      <PageHead
        title="Settings"
        description="Configure portal defaults, system branding and notification channels."
      />

      <section className="card" style={{ maxWidth: 800 }}>
        <div className="card-head">
          <div>
            <h3>Portal Preferences</h3>
          </div>
        </div>
        <div className="card-pad">
          <div className="form-grid">
            <div className="form-field full">
              <label>Platform Name</label>
              <input className="input" defaultValue="RCA Innovate Portal" />
            </div>
            <div className="form-field">
              <label>Default Timezone</label>
              <select className="select" defaultValue="Africa/Kigali">
                <option>Africa/Kigali (CAT UTC+2)</option>
              </select>
            </div>
            <div className="form-field">
              <label>Language</label>
              <select className="select" defaultValue="en">
                <option value="en">English (Official)</option>
              </select>
            </div>
            <div className="form-field full">
              <label>Support Desk Email</label>
              <input className="input" defaultValue="hackathon@rca.ac.rw" />
            </div>
          </div>
          <button
            className="btn primary"
            style={{ marginTop: 16 }}
            type="button"
            onClick={() => addToast("Settings Saved", "Portal settings updated.")}
          >
            <PortalIcon name="save" /> Save Settings
          </button>
        </div>
      </section>
    </>
  );
}

function AuditView() {
  const auditPageSize = 25;
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [entries, setEntries] = useState<DashboardAuditEntry[]>([]);
  const [users, setUsers] = useState<DashboardUser[]>([]);
  const [teams, setTeams] = useState<DashboardTeam[]>([]);
  const [event, setEvent] = useState<DashboardEvent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(0);
      setQuery(search.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => { if (!cancelled) setLoading(true); });

    void (async () => {
      try {
        const params = new URLSearchParams({ page: String(page), size: String(auditPageSize) });
        if (query) params.set("query", query);
        const [auditResponse, usersResponse, eventResponse] = await Promise.all([
          gatewayRequest(`/api/audit-logs?${params.toString()}`),
          gatewayRequest("/api/admin/users?page=0&size=200"),
          gatewayRequest("/api/events/current"),
        ]);
        const audit = auditResponse.ok
          ? await auditResponse.json() as { entries: DashboardAuditEntry[]; total: number }
          : { entries: [], total: 0 };
        const liveUsers = usersResponse.ok
          ? await usersResponse.json() as { entries: DashboardUser[] }
          : { entries: [] };
        const currentEvent = eventResponse.ok ? await eventResponse.json() as DashboardEvent : null;
        const teamsResponse = currentEvent
          ? await gatewayRequest(`/api/teams?eventId=${encodeURIComponent(currentEvent.id)}`)
          : null;
        const liveTeams = teamsResponse?.ok ? await teamsResponse.json() as DashboardTeam[] : [];
        if (cancelled) return;
        setEntries(audit.entries);
        setTotal(audit.total);
        setUsers(liveUsers.entries);
        setEvent(currentEvent);
        setTeams(liveTeams);
      } catch (error) {
        console.error("Unable to load audit records.", error);
        if (!cancelled) {
          setEntries([]);
          setTotal(0);
          setUsers([]);
          setTeams([]);
          setEvent(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [page, query]);

  const totalPages = Math.max(1, Math.ceil(total / auditPageSize));
  const first = total ? page * auditPageSize + 1 : 0;
  const last = Math.min((page + 1) * auditPageSize, total);

  const actorName = (entry: DashboardAuditEntry) =>
    users.find((user) => user.id === entry.actorUserId)?.name || "Portal user";

  return (
    <>
      <PageHead
        title="Audit Log"
        description="Immutable record of administrative operations, scoring events and security actions."
      />

      <section className="card">
        <div className="table-tools figma-tools">
          <div className="search-wrap">
            <PortalIcon name="search" />
            <input
              className="input"
              placeholder="Search audit activity or details…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Actor</th>
                <th>Action</th>
                <th>Target</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => {
                const activity = humanizeAuditActivity(entry, teams, users, event);
                return (
                  <tr key={`${entry.activity}-${entry.createdAt}-${entry.actorUserId || "system"}`}>
                    <td><strong>{actorName(entry)}</strong></td>
                    <td>{activity.title}</td>
                    <td>{activity.detail}</td>
                    <td>{dashboardDate(entry.createdAt)}</td>
                  </tr>
                );
              })}
              {!loading && entries.length === 0 && (
                <tr><td colSpan={4}><div className="empty"><strong>No audit records found</strong><span>Every auditable portal action will appear here as it is recorded.</span></div></td></tr>
              )}
              {loading && <tr><td colSpan={4}><div className="empty"><strong>Loading audit records…</strong></div></td></tr>}
            </tbody>
          </table>
        </div>
        <nav className="pagination" aria-label="Audit log pagination">
          <span>{total ? `Showing ${first}–${last} of ${total}` : "0 audit entries"}</span>
          <div className="pager-buttons">
            <button className="page-btn" type="button" aria-label="Previous page" disabled={page === 0 || loading} onClick={() => setPage((current) => Math.max(0, current - 1))}>‹</button>
            <span className="page-btn active" aria-current="page">{page + 1}</span>
            <button className="page-btn" type="button" aria-label="Next page" disabled={page + 1 >= totalPages || loading} onClick={() => setPage((current) => current + 1)}>›</button>
          </div>
        </nav>
      </section>
    </>
  );
}

type ArchivedRankedTeam = {
  teamId: string;
  rank: number;
  finalScore: number;
  teamName: string;
  projectName: string;
  category?: string | null;
};

type ArchivedHackathon = {
  id: number;
  eventId: string;
  eventName: string;
  academicYear: string;
  startDate: string;
  endDate: string;
  venue: string;
  summary?: string | null;
  winners: ArchivedRankedTeam[];
  topThree: ArchivedRankedTeam[];
  incidentNotes?: string | null;
};

type ArchivedHackathonPage = { content: ArchivedHackathon[] };

function historyDates(history: ArchivedHackathon) {
  const format = (value: string) => new Intl.DateTimeFormat(undefined, {
    day: "numeric", month: "short", year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
  return `${format(history.startDate)} – ${format(history.endDate)}`;
}

function HackathonHistoryView() {
  const [history, setHistory] = useState<ArchivedHackathon[]>([]);
  const [selected, setSelected] = useState<ArchivedHackathon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void gatewayRequest("/api/events/history?page=0&size=100")
      .then(async (response) => response.ok ? response.json() as Promise<ArchivedHackathonPage> : { content: [] })
      .then((page) => {
        if (cancelled) return;
        setHistory(page.content);
        setSelected(page.content[0] || null);
      })
      .catch((error) => {
        console.error("Unable to load hackathon history.", error);
        if (!cancelled) {
          setHistory([]);
          setSelected(null);
        }
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const historyPage = useTablePagination("history", history);
  const topThree = selected?.topThree || [];
  const winner = (entry: ArchivedHackathon) => entry.winners[0] || entry.topThree.find((team) => team.rank === 1);

  return (
    <>
      <PageHead
        title="Past Hackathon Cycles"
        description="Archived cycles and published final result snapshots from Event Service."
      />

      <section className="card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Hackathon</th>
                <th>Dates</th>
                <th>Venue</th>
                <th>Winner</th>
                <th>Project</th>
                <th>Winning Score</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {historyPage.items.map((entry) => {
                const champion = winner(entry);
                return (
                  <tr key={entry.eventId}>
                    <td><strong>{entry.eventName} ({entry.academicYear})</strong></td>
                    <td>{historyDates(entry)}</td>
                    <td>{entry.venue}</td>
                    <td>{champion?.teamName || "—"}</td>
                    <td>{champion?.projectName || "—"}</td>
                    <td><strong>{champion ? Number(champion.finalScore).toFixed(1) : "—"}</strong></td>
                    <td>
                      <button className="ghost-action" type="button" aria-label={`View ${entry.eventName} details`} onClick={() => setSelected(entry)}>
                        <PortalIcon name="eye" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {!loading && historyPage.items.length === 0 && (
                <tr><td colSpan={7}><div className="empty"><strong>No archived hackathons yet</strong><span>Closed events with published final results will appear here.</span></div></td></tr>
              )}
              {loading && <tr><td colSpan={7}><div className="empty"><strong>Loading archived hackathons…</strong></div></td></tr>}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={historyPage} itemLabel="hackathon cycles" />
      </section>

      {selected && (
        <section className="card" style={{ marginTop: 20 }}>
          <div className="card-head">
            <div>
              <h3>{selected.eventName} · {selected.academicYear}</h3>
              <p>{selected.venue} · {historyDates(selected)}</p>
            </div>
          </div>
          {selected.summary && <p className="card-pad" style={{ paddingTop: 0 }}>{selected.summary}</p>}
          <div className="ranking-list card-pad" style={{ paddingTop: 0 }}>
            <h4>Published top three</h4>
            {topThree.map((team) => (
              <div key={team.teamId} className="rank-row">
                <div className="rank-number">{team.rank}</div>
                <div className="rank-copy">
                  <strong>{team.teamName}</strong>
                  <span>{team.projectName}{team.category ? ` · ${team.category}` : ""}</span>
                </div>
                <div className="rank-score">{Number(team.finalScore).toFixed(1)}</div>
              </div>
            ))}
            {topThree.length === 0 && <div className="empty"><strong>No archived ranking details</strong></div>}
          </div>
        </section>
      )}
    </>
  );
}

// ─── 23. Profile View ─────────────────────────────────────────────────────────

function ProfileView() {
  const { currentUser, effectiveRoleLabel, permissionsFor, openModal } = usePortal();
  const perms = permissionsFor(currentUser);

  return (
    <>
      <PageHead
        title="My Profile"
        description="Your account details, effective permissions and active login sessions."
      />

      <div className="profile-page-shell">
        <section className="card profile-hero-card">
          <div className="profile-hero-main">
            <div className="profile-avatar">
              <PortalIcon name="user" />
            </div>
            <div className="profile-hero-copy">
              <h3>{currentUser.name}</h3>
              <p>
                <span className="profile-role-badge">{effectiveRoleLabel(currentUser)}</span>
                <span><PortalIcon name="mail" /> {currentUser.email}</span>
              </p>
            </div>
          </div>
          <button
            className="btn profile-edit-btn"
            type="button"
            onClick={() => openModal("editProfile")}
          >
            <PortalIcon name="edit" /> Edit Profile
          </button>
        </section>

        <div className="profile-layout">
          <section className="card">
            <div className="card-head">
              <div>
                <h3 className="profile-card-title">Account Information</h3>
              </div>
            </div>
            <div className="profile-info-list">
              <div className="profile-info-row">
                <span className="profile-info-icon"><PortalIcon name="shield" /></span>
                <div className="profile-info-copy">
                  <strong>Role Access</strong>
                  <span>{effectiveRoleLabel(currentUser)}</span>
                </div>
              </div>
              <div className="profile-info-row">
                <span className="profile-info-icon"><PortalIcon name="lock" /></span>
                <div className="profile-info-copy">
                  <strong>Effective Permissions</strong>
                  <span>{perms.length} active permissions</span>
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-head">
              <div>
                <h3 className="profile-card-title">Security &amp; Preferences</h3>
              </div>
            </div>
            <div className="profile-settings-list">
              <button
                className="profile-setting-link"
                type="button"
                onClick={() => openModal("changePassword")}
              >
                <span className="profile-setting-icon"><PortalIcon name="lock" /></span>
                <span className="profile-setting-copy">
                  <strong>Change Password</strong>
                  <span>Update your password</span>
                </span>
                <span className="profile-setting-arrow"><PortalIcon name="arrowRight" /></span>
              </button>

              <button
                className="profile-setting-link"
                type="button"
                onClick={() => openModal("notificationPreferences")}
              >
                <span className="profile-setting-icon"><PortalIcon name="bell" /></span>
                <span className="profile-setting-copy">
                  <strong>Notifications</strong>
                  <span>Configure delivery settings</span>
                </span>
                <span className="profile-setting-arrow"><PortalIcon name="arrowRight" /></span>
              </button>

              <button
                className="profile-setting-link"
                type="button"
                onClick={() => openModal("securitySessions")}
              >
                <span className="profile-setting-icon"><PortalIcon name="shield" /></span>
                <span className="profile-setting-copy">
                  <strong>Security &amp; Sessions</strong>
                  <span>View active sessions</span>
                </span>
                <span className="profile-setting-arrow"><PortalIcon name="arrowRight" /></span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
