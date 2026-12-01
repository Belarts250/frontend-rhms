"use client";

import { confirmAction } from "./confirm-action";

import React, { useState } from "react";
import { ClassGroupSelect, isClassGroup } from "./class-group-select";
import { usePortal } from "./portal-context";
import { PortalIcon } from "./portal-icons";
import { TablePagination, useTablePagination } from "./table-pagination";
import { EVALUATION_TEMPLATE, roleNames, studentProfileDefaults, Team, User, Pitch, StudentProfile, Clarification, EvaluationTemplateMeta, TeamMemberDetail } from "./portal-data";

export function PortalOverlays() {
  const {
    activeModal,
    closeModal,
    activeDrawer,
    closeDrawer,
    toasts,
    dismissToast,
    teams,
    users,
    currentUser,
    has,
    addTeam,
    updateTeam,
    addPitch,
    updatePitch,
    addClarification,
    replyClarification,
    sendMessage,
    addAnnouncement,
    submitScore,
    requestMentorChange,
    deleteUser,
    deleteTeam,
    deleteAnnouncement,
    deleteEvaluationTemplate,
    saveStudentProfile,
    inviteUser,
    changeUserRole,
    addToast,
    evaluationTemplates,
    scores,
  } = usePortal();

  return (
    <>
      {/* Toast Notification Container */}
      <div className="toast-area" id="toastArea">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.tone}`} role={toast.tone === "error" ? "alert" : "status"}>
            <span className="toast-indicator" aria-hidden="true">
              {toast.tone === "error" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round">
                  <path d="M12 6.75v6.5" />
                  <path d="M12 17.25h.01" />
                </svg>
              ) : <PortalIcon name="check" />}
            </span>
            <div>
              <strong>{toast.title}</strong>
              <span>{toast.message}</span>
            </div>
            <button className="toast-dismiss" type="button" aria-label="Dismiss notification" onClick={() => dismissToast(toast.id)}>
              <PortalIcon name="x" />
            </button>
          </div>
        ))}
      </div>

      {/* Modal Backdrop & Container */}
      {activeModal && (
        <div
          className="modal-backdrop open"
          id="modalBackdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="modal" id="modal">
            {activeModal.type === "team" && (
              <TeamModal
                teamId={activeModal.data?.teamId}
                teams={teams}
                users={users}
                onSave={(teamData) => {
                  if (activeModal.data?.teamId) {
                    updateTeam(activeModal.data.teamId, teamData);
                  } else {
                    addTeam(teamData);
                  }
                  closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "pitch" && (
              <PitchModal
                pitchData={activeModal.data?.pitch}
                teams={teams}
                onSave={(data) => {
                  if (activeModal.data?.pitch?.id) {
                    updatePitch(activeModal.data.pitch.id, data);
                  } else {
                    addPitch(data);
                  }
                  closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "support" && (
              <SupportModal
                currentUser={currentUser}
                teams={teams}
                onSubmit={(subject, message, team) => {
                  addClarification(subject, message, team);
                  closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "message" && (
              <MessageModal
                onSubmit={sendMessage}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "announcement" && (
              <AnnouncementModal
                onSubmit={(title, body) => {
                  addAnnouncement(title, body);
                  closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "scoreTeam" && (
              <ScoringModal
                team={activeModal.data?.team}
                onSubmit={(score) => {
                  if (activeModal.data.team) submitScore(activeModal.data.team.name, score);
                  closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "mentorRequest" && (
              <MentorRequestModal
                teams={teams}
                users={users}
                currentUser={currentUser}
                onSubmit={(teamName, mentorName, reason) => {
                  requestMentorChange(teamName, mentorName, reason);
                  closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "deleteConfirm" && (
              <DeleteConfirmModal
                entityType={activeModal.data?.entityType ?? "record"}
                name={activeModal.data?.name ?? "this record"}
                onConfirm={async () => {
                  const { entityType, id } = activeModal.data;
                  if (!id) return;
                  if (entityType === "user") {
                    const result = await deleteUser(id);
                    if (!result.success) {
                      addToast("User deletion failed", result.message || "Unable to delete the user.");
                      return;
                    }
                  }
                  if (entityType === "team") deleteTeam(id);
                  if (entityType === "announcement") deleteAnnouncement(id);
                  if (entityType === "template") deleteEvaluationTemplate(id);
                  closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "inviteUser" && (
              <InviteUserModal
                onClose={closeModal}
                onInvite={async (name, email, role, classLevel) => {
                  const result = await inviteUser(name, email, role as "student" | "teacher" | "evaluator" | "admin", classLevel);
                  if (result.success) closeModal();
                  else addToast("Invitation failed", result.message || "Unable to create the invitation.");
                }}
              />
            )}

            {activeModal.type === "securitySessions" && (
              <SecuritySessionsModal onClose={closeModal} />
            )}

            {activeModal.type === "changePassword" && (
              <ChangePasswordModal
                onClose={closeModal}
                onSave={() => {
                  addToast("Password Updated", "Your password has been changed.");
                  closeModal();
                }}
              />
            )}

            {activeModal.type === "notificationPreferences" && (
              <NotificationPreferencesModal
                onClose={closeModal}
                onSave={() => {
                  addToast("Preferences Saved", "Notification settings updated.");
                  closeModal();
                }}
              />
            )}

            {activeModal.type === "apiAccess" && (
              <ApiAccessModal
                onClose={closeModal}
                onGenerate={() => addToast("API Key Generated", "New API token active.")}
              />
            )}

            {activeModal.type === "editProfile" && (
              <EditProfileModal
                currentUser={currentUser}
                onSave={async (p) => {
                  const result = await saveStudentProfile(p);
                  if (result.success) closeModal();
                }}
                onClose={closeModal}
              />
            )}

            {activeModal.type === "scoringInsights" && (
              <ScoringInsightsModal onClose={closeModal} scores={scores} teams={teams} />
            )}

            {activeModal.type === "templateReview" && (
              <TemplateReviewModal
                template={evaluationTemplates.find((t) => t.id === activeModal.data?.templateId)}
                onClose={closeModal}
              />
            )}
          </div>
        </div>
      )}

      {/* Drawer Backdrop & Container */}
      {activeDrawer && (
        <>
          <div
            className="drawer-backdrop open"
            id="drawerBackdrop"
            onClick={closeDrawer}
          />
          <aside className="drawer open" id="drawer" aria-hidden="false">
            {activeDrawer.type === "team" && (
              <TeamDrawer
                team={teams.find((t) => t.id === activeDrawer.data?.teamId)}
                onClose={closeDrawer}
              />
            )}

            {activeDrawer.type === "teamMemberResume" && (
              <TeamMemberResumeDrawer
                member={activeDrawer.data?.member}
                team={activeDrawer.data?.team}
                studentUser={users.find(
                  (u) => u.name.toLowerCase() === activeDrawer.data?.member?.name?.toLowerCase()
                )}
                onClose={closeDrawer}
              />
            )}

            {activeDrawer.type === "userProfile" && (
              <UserProfileDrawer
                user={users.find((u) => u.id === activeDrawer.data?.userId)}
                onChangeRole={changeUserRole}
                onClose={closeDrawer}
              />
            )}

            {activeDrawer.type === "support" && (
              <SupportDrawer
                clarification={activeDrawer.data?.clarification}
                canReply={has("support.reply")}
                onReply={(text) => {
                  if (activeDrawer.data.clarification) replyClarification(activeDrawer.data.clarification.id, text);
                  closeDrawer();
                }}
                onClose={closeDrawer}
              />
            )}

          </aside>
        </>
      )}
    </>
  );
}
// ─── Modal Subcomponents ──────────────────────────────────────────────────────

function TeamModal({
  teamId,
  teams,
  users,
  onSave,
  onClose,
}: {
  teamId?: string;
  teams: Team[];
  users: User[];
  onSave: (data: Partial<Team>) => void;
  onClose: () => void;
}) {
  const existing = teams.find((t) => t.id === teamId);
  const [name, setName] = useState(existing?.name || "");
  const [project, setProject] = useState(existing?.project || "");
  const [lead, setLead] = useState(existing?.lead || "");
  const [category, setCategory] = useState(existing?.category || "Software");
  const [mentor, setMentor] = useState(existing?.mentor || "");
  const [stage, setStage] = useState(existing?.stage || "Draft");

  const mentors = users.filter((u) => u.role === "teacher");

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>{existing ? "Edit Team" : "Register Team"}</h3>
          <p>Configure team identity, project track and assigned mentor.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          <div className="form-field full">
            <label>Team Name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Team Virunga" />
          </div>
          <div className="form-field full">
            <label>Project Name</label>
            <input className="input" value={project} onChange={(e) => setProject(e.target.value)} placeholder="e.g. EcoSort AI" />
          </div>
          <div className="form-field">
            <label>Team Lead</label>
            <input className="input" value={lead} onChange={(e) => setLead(e.target.value)} placeholder="Lead student name" />
          </div>
          <div className="form-field">
            <label>Category / Track</label>
            <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Software</option>
              <option>AI / Embedded</option>
              <option>IoT</option>
              <option>HealthTech</option>
              <option>Climate</option>
              <option>FinTech</option>
              <option>Education</option>
            </select>
          </div>
          <div className="form-field">
            <label>Mentor</label>
            <select className="select" value={mentor} onChange={(e) => setMentor(e.target.value)}>
              <option value="">Unassigned</option>
              {mentors.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Readiness Stage</label>
            <select className="select" value={stage} onChange={(e) => setStage(e.target.value as Team["stage"])}>
              <option>Ready</option>
              <option>Needs review</option>
              <option>Draft</option>
            </select>
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          onClick={() => {
            if (!name.trim()) return;
            onSave({ name, project, lead, category, mentor, stage });
          }}
        >
          <PortalIcon name="save" /> Save Team
        </button>
      </div>
    </>
  );
}
function PitchModal({
  pitchData,
  teams,
  onSave,
  onClose,
}: {
  pitchData?: Pitch;
  teams: Team[];
  onSave: (data: Partial<Pitch>) => void;
  onClose: () => void;
}) {
  const [date, setDate] = useState(pitchData?.date || "2026-08-18");
  const [time, setTime] = useState(pitchData?.time || "09:00");
  const [team, setTeam] = useState(pitchData?.team || teams[0]?.name || "");
  const [room, setRoom] = useState(pitchData?.room || "Innovation Lab A");
  const [panel, setPanel] = useState(pitchData?.panel || "Panel 1");
  const [status, setStatus] = useState(pitchData?.status || "Draft");

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>{pitchData ? "Edit Pitch Slot" : "Add Pitch Slot"}</h3>
          <p>Schedule team presentation slot, venue room and judging panel.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          <div className="form-field full">
            <label>Team</label>
            <select className="select" value={team} onChange={(e) => setTeam(e.target.value)}>
              {teams.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name} · {t.project}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Date</label>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Time</label>
            <input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Venue Room</label>
            <select className="select" value={room} onChange={(e) => setRoom(e.target.value)}>
              <option>Innovation Lab A</option>
              <option>Innovation Lab B</option>
              <option>Main Auditorium</option>
            </select>
          </div>
          <div className="form-field">
            <label>Evaluation Panel</label>
            <select className="select" value={panel} onChange={(e) => setPanel(e.target.value)}>
              <option>Panel 1</option>
              <option>Panel 2</option>
              <option>Panel 3</option>
              <option>Panel 4</option>
            </select>
          </div>
          <div className="form-field full">
            <label>Status</label>
            <select className="select" value={status} onChange={(e) => setStatus(e.target.value as Pitch["status"])}>
              <option>Draft</option>
              <option>Published</option>
            </select>
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          onClick={() => onSave({ date, time, team, room, panel, status })}
        >
          <PortalIcon name="save" /> Save Slot
        </button>
      </div>
    </>
  );
}
function SupportModal({
  currentUser,
  teams,
  onSubmit,
  onClose,
}: {
  currentUser: User;
  teams: Team[];
  onSubmit: (subject: string, message: string, team?: string) => void;
  onClose: () => void;
}) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const defaultTeam = teams.find((t) => t.lead === currentUser.name)?.name || teams[0]?.name || "Team Akagera";
  const [team, setTeam] = useState(defaultTeam);

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Ask Support / Clarification</h3>
          <p>Submit questions about rules, rubrics, logistics or equipment.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          {currentUser.role !== "student" && (
            <div className="form-field full">
              <label>Team</label>
              <select className="select" value={team} onChange={(e) => setTeam(e.target.value)}>
                {teams.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="form-field full">
            <label>Subject</label>
            <input className="input" placeholder="e.g. Prototype demo duration" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Question Details</label>
            <textarea className="textarea" placeholder="Explain your question clearly so mentors can assist." value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          disabled={!subject.trim() || !message.trim()}
          onClick={() => onSubmit(subject, message, team)}
        >
          <PortalIcon name="send" /> Submit Request
        </button>
      </div>
    </>
  );
}

function MessageModal({
  onSubmit,
  onClose,
}: {
  onSubmit: (recipient: import("./portal-context").MessageRecipient, subject: string, body: string) => Promise<{ success: boolean; message?: string }>;
  onClose: () => void;
}) {
  const [recipientType, setRecipientType] = useState<"individual" | "audience">("individual");
  const [email, setEmail] = useState("");
  const [audience, setAudience] = useState<"ALL_PARTICIPANTS" | "TEACHERS" | "EVALUATORS">("ALL_PARTICIPANTS");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>New Message</h3>
          <p>Send a private message by email or a private copy to an approved audience.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          <div className="form-field full">
            <label>Send to</label>
            <select className="select" value={recipientType} onChange={(e) => setRecipientType(e.target.value as "individual" | "audience")}>
              <option value="individual">An individual</option>
              <option value="audience">An audience group</option>
            </select>
          </div>
          {recipientType === "individual" ? (
            <div className="form-field full">
              <label>Recipient email address</label>
              <input className="input" type="email" autoComplete="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          ) : (
            <div className="form-field full">
              <label>Audience group</label>
              <select className="select" value={audience} onChange={(e) => setAudience(e.target.value as "ALL_PARTICIPANTS" | "TEACHERS" | "EVALUATORS")}>
                <option value="ALL_PARTICIPANTS">All participants</option>
                <option value="TEACHERS">Teachers and mentors</option>
                <option value="EVALUATORS">Evaluators</option>
              </select>
            </div>
          )}
          <div className="form-field full">
            <label>Subject</label>
            <input className="input" placeholder="Subject line" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Message</label>
            <textarea className="textarea" placeholder="Write your message here…" value={body} onChange={(e) => setBody(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          disabled={submitting || !body.trim() || !subject.trim() || (recipientType === "individual" && !email.trim())}
          onClick={() => {
            const recipient = recipientType === "individual"
              ? { type: "individual" as const, email }
              : { type: "audience" as const, audience };
            setSubmitting(true);
            void onSubmit(recipient, subject, body).then((result) => {
              setSubmitting(false);
              if (result.success) onClose();
            });
          }}
        >
          <PortalIcon name="send" /> {submitting ? "Sending…" : "Send Message"}
        </button>
      </div>
    </>
  );
}

function AnnouncementModal({
  onSubmit,
  onClose,
}: {
  onSubmit: (title: string, body: string) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>New Announcement</h3>
          <p>Publish an important update for all hackathon participants.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          <div className="form-field full">
            <label>Announcement Title</label>
            <input className="input" placeholder="e.g. Pitch schedule published" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Content</label>
            <textarea className="textarea" placeholder="Details of the announcement…" value={body} onChange={(e) => setBody(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          disabled={!title.trim() || !body.trim()}
          onClick={() => onSubmit(title, body)}
        >
          <PortalIcon name="send" /> Publish Announcement
        </button>
      </div>
    </>
  );
}

function ScoringModal({
  team,
  onSubmit,
  onClose,
}: {
  team?: Team;
  onSubmit: (score: number) => void;
  onClose: () => void;
}) {
  const [marks, setMarks] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    EVALUATION_TEMPLATE.forEach((section) => {
      section.groups.forEach((group) => {
        group.items.forEach((item) => {
          initial[item.id] = item.options["A"];
        });
      });
    });
    return initial;
  });

  const total = Object.values(marks).reduce((acc, curr) => acc + curr, 0);

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Score {team?.name || "Team"}</h3>
          <p>Official RCA 100-Point Evaluation Rubric</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="badge success" style={{ fontSize: 14 }}>
            Total: <strong>{total}</strong> / 100
          </span>
          <button className="icon-btn" type="button" onClick={onClose}>
            <PortalIcon name="x" />
          </button>
        </div>
      </div>
      <div className="modal-body" style={{ maxHeight: "65vh", overflowY: "auto" }}>
        {EVALUATION_TEMPLATE.map((section) => (
          <div key={section.id} className="rubric-setup-section" style={{ marginBottom: 20 }}>
            <div className="rubric-setup-head">
              <strong>{section.title}</strong>
              <span>Subtotal max: {section.max} pts</span>
            </div>
            {section.groups.map((group) => (
              <div key={group.id} className="rubric-setup-group" style={{ marginBottom: 12 }}>
                <div className="rubric-setup-group-head">
                  <strong>{group.title}</strong>
                  <div className="subtle">{group.description}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 12px",
                        background: "var(--surface-soft, #f8fafc)",
                        borderRadius: 8,
                      }}
                    >
                      <div>
                        <strong>{item.name}</strong>
                        <div className="subtle" style={{ fontSize: 12 }}>
                          Max: {item.max} pts
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 6 }}>
                        {Object.entries(item.options).map(([grade, val]) => (
                          <button
                            key={grade}
                            type="button"
                            className={`btn small ${marks[item.id] === val ? "primary" : ""}`}
                            style={{ padding: "4px 8px", fontSize: 12 }}
                            onClick={() => setMarks((prev) => ({ ...prev, [item.id]: val }))}
                          >
                            {grade} ({val})
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button className="btn primary" type="button" onClick={() => onSubmit(total)}>
          <PortalIcon name="check" /> Submit Score ({total}/100)
        </button>
      </div>
    </>
  );
}

function MentorRequestModal({
  teams,
  users,
  currentUser,
  onSubmit,
  onClose,
}: {
  teams: Team[];
  users: User[];
  currentUser: User;
  onSubmit: (teamName: string, requestedMentor: string, reason: string) => void;
  onClose: () => void;
}) {
  const assigned = teams.filter((t) => t.mentor === currentUser.name);
  const mentors = users.filter((u) => u.role === "teacher" && u.name !== currentUser.name);
  const [teamName, setTeamName] = useState(assigned[0]?.name || teams[0]?.name || "");
  const [requestedMentor, setRequestedMentor] = useState(mentors[0]?.name || "");
  const [reason, setReason] = useState("");

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Request Mentor Change</h3>
          <p>Tell an administrator why a different mentor would better support this team.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          <div className="form-field full">
            <label>Team</label>
            <select className="select" value={teamName} onChange={(e) => setTeamName(e.target.value)}>
              {(assigned.length ? assigned : teams).map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name} · {t.project}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field full">
            <label>Requested Mentor</label>
            <select className="select" value={requestedMentor} onChange={(e) => setRequestedMentor(e.target.value)}>
              {mentors.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field full">
            <label>Reason for Request</label>
            <textarea
              className="textarea"
              placeholder="Explain the specialization, availability or support gap."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          disabled={!reason.trim()}
          onClick={() => onSubmit(teamName, requestedMentor, reason)}
        >
          <PortalIcon name="send" /> Submit Request
        </button>
      </div>
    </>
  );
}

function DeleteConfirmModal({
  entityType,
  name,
  onConfirm,
  onClose,
}: {
  entityType: string;
  name: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Delete {entityType}</h3>
          <p>Are you sure you want to delete {name}?</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <p>This action cannot be undone. All related records will be removed from the prototype session.</p>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button className="btn danger" type="button" onClick={onConfirm}>
          <PortalIcon name="trash" /> Delete
        </button>
      </div>
    </>
  );
}

function InviteUserModal({
  onClose,
  onInvite,
}: {
  onClose: () => void;
  onInvite: (name: string, email: string, role: string, classLevel: string) => void | Promise<void>;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");
  const [classLevel, setClassLevel] = useState("");

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Invite New User</h3>
          <p>Send an invitation to join the hackathon platform.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          <div className="form-field full">
            <label>Full Name</label>
            <input className="input" placeholder="User name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Email Address</label>
            <input className="input" type="email" placeholder="name@rca.ac.rw" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Assigned Role</label>
            <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Teacher / Mentor</option>
              <option value="evaluator">Evaluator</option>
              <option value="admin">Super Admin</option>
            </select>
          </div>
          {role === "student" && <div className="form-field">
            <label htmlFor="invite-class">Class (optional)</label>
            <ClassGroupSelect id="invite-class" value={classLevel} onChange={setClassLevel} />
          </div>}
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          disabled={!email.trim() || !name.trim()}
          onClick={() => onInvite(name, email, role, role === "student" ? classLevel : "")}
        >
          <PortalIcon name="send" /> Send Invite
        </button>
      </div>
    </>
  );
}

function SecuritySessionsModal({ onClose }: { onClose: () => void }) {
  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Security &amp; Sessions</h3>
          <p>Review devices and active login sessions.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="profile-info-row" style={{ borderTop: "1px solid #eef1f4" }}>
          <span className="profile-info-icon">
            <PortalIcon name="dashboard" />
          </span>
          <div className="profile-info-copy">
            <strong>Current browser session</strong>
            <span>Windows · Chrome · Kigali, Rwanda</span>
          </div>
          <span className="profile-info-value">
            <span className="badge success">Active now</span>
          </span>
        </div>
        <div className="notice" style={{ marginTop: 16 }}>
          This prototype maintains one active session. Password rotation and 2FA can be linked in production.
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </>
  );
}

function ChangePasswordModal({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Change Password</h3>
          <p>Update your portal access credentials.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-grid">
          <div className="form-field full">
            <label>Current Password</label>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
          <div className="form-field full">
            <label>New Password</label>
            <input className="input" type="password" placeholder="At least 6 characters" />
          </div>
          <div className="form-field full">
            <label>Confirm New Password</label>
            <input className="input" type="password" placeholder="Repeat new password" />
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button className="btn primary" type="button" onClick={onSave}>
          <PortalIcon name="save" /> Update Password
        </button>
      </div>
    </>
  );
}

function NotificationPreferencesModal({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Notification Preferences</h3>
          <p>Choose when and how you receive alerts.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" defaultChecked /> Pitch schedule changes and reminders
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" defaultChecked /> New direct and group messages
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" defaultChecked /> Broadcast announcements
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" /> SMS reminders for live presentation slots
          </label>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button className="btn primary" type="button" onClick={onSave}>
          <PortalIcon name="save" /> Save Preferences
        </button>
      </div>
    </>
  );
}

function ApiAccessModal({ onClose, onGenerate }: { onClose: () => void; onGenerate: () => void }) {
  return (
    <>
      <div className="modal-head">
        <div>
          <h3>API Access &amp; Tokens</h3>
          <p>Manage programmatic integration keys.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="form-field full">
          <label>API Key</label>
          <input className="input" readOnly value="rca_live_98a7bc64e101f82c3d4a" />
        </div>
        <p className="subtle" style={{ fontSize: 13, marginTop: 8 }}>
          Use this key in the Authorization header: Bearer rca_live_...
        </p>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Close
        </button>
        <button className="btn primary" type="button" onClick={onGenerate}>
          Generate New Key
        </button>
      </div>
    </>
  );
}

function EditProfileModal({
  currentUser,
  onSave,
  onClose,
}: {
  currentUser: User;
  onSave: (p: StudentProfile) => Promise<void>;
  onClose: () => void;
}) {
  const profile = currentUser.profile || studentProfileDefaults;
  const [classLevel, setClassLevel] = useState(profile.classLevel || "");
  const classChanged = classLevel !== profile.classLevel;
  const [interests, setInterests] = useState(profile.interests || "");
  const [skills, setSkills] = useState(profile.skills || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [contributions, setContributions] = useState(profile.contributions || "");
  const [helpNeeded, setHelpNeeded] = useState(profile.helpNeeded || "");
  const [saving, setSaving] = useState(false);

  async function save() {
    if (classChanged && classLevel && !isClassGroup(classLevel)) return;
    setSaving(true);
    try {
      await onSave({ classLevel, interests, skills, bio, contributions, helpNeeded });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Edit Profile</h3>
          <p>Update student resume, interests and project contribution.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body" style={{ maxHeight: "65vh", overflowY: "auto" }}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="profile-class">Class</label>
            <ClassGroupSelect id="profile-class" value={classLevel} onChange={setClassLevel} />
          </div>
          <div className="form-field">
            <label>Interests</label>
            <input className="input" value={interests} onChange={(e) => setInterests(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Skills</label>
            <input className="input" value={skills} onChange={(e) => setSkills(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Short Bio</label>
            <textarea className="textarea" value={bio} onChange={(e) => setBio(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Contributions to Project</label>
            <textarea className="textarea" value={contributions} onChange={(e) => setContributions(e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Support Needed</label>
            <textarea className="textarea" value={helpNeeded} onChange={(e) => setHelpNeeded(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          type="button"
          disabled={saving}
          onClick={() => void save()}
        >
          <PortalIcon name="save" /> {saving ? "Saving…" : "Save Profile"}
        </button>
      </div>
    </>
  );
}

function ScoringInsightsModal({
  scores,
  teams,
  onClose,
}: {
  scores: Record<string, { total: number | null; status: "Submitted" | "Pending" | "Draft" }>;
  teams: Team[];
  onClose: () => void;
}) {
  const scoredTeams = teams
    .filter((t) => scores[t.name]?.total !== null)
    .map((t) => ({ ...t, score: scores[t.name].total }));
  const scoredTeamsPage = useTablePagination("scoringInsights", scoredTeams);

  return (
    <>
      <div className="modal-head">
        <div>
          <h3>Scoring Insights</h3>
          <p>Distribution of evaluated teams and score performance.</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Team</th>
                <th>Project</th>
                <th>Category</th>
                <th>Final Score</th>
              </tr>
            </thead>
            <tbody>
              {scoredTeamsPage.items.map((t) => (
                <tr key={t.id}>
                  <td><strong>{t.name}</strong></td>
                  <td>{t.project}</td>
                  <td>{t.category}</td>
                  <td><span className="badge success">{t.score} / 100</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={scoredTeamsPage} itemLabel="scored teams" />
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </>
  );
}

function TemplateReviewModal({
  template,
  onClose,
}: {
  template?: EvaluationTemplateMeta;
  onClose: () => void;
}) {
  if (!template) return null;
  return (
    <>
      <div className="modal-head">
        <div>
          <h3>{template.name}</h3>
          <p>Stage: {template.stage}</p>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>
      <div className="modal-body">
        <p>{template.description}</p>
        <div style={{ marginTop: 12 }}>
          <div><strong>Format:</strong> {template.format}</div>
          <div><strong>Version:</strong> {template.version}</div>
          <div><strong>Status:</strong> {template.status}</div>
          <div><strong>Updated:</strong> {template.updated}</div>
          <div><strong>Source:</strong> {template.source}</div>
        </div>
      </div>
      <div className="modal-foot">
        <button className="btn" type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </>
  );
}

// ─── Drawer Subcomponents ─────────────────────────────────────────────────────

function TeamDrawer({ team, onClose }: { team?: Team; onClose: () => void }) {
  if (!team) return null;
  const members = [team.lead, "Alice Uwase", "Eric Niyonzima Jr.", "Diane Mukamana", "Kevin Mugisha"].slice(0, team.members);

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h3>{team.name}</h3>
          <span className="badge success">{team.stage}</span>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <strong>Project:</strong> {team.project}
        <div className="subtle">Category: {team.category}</div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <strong>Lead:</strong> {team.lead}
      </div>

      <div style={{ marginBottom: 16 }}>
        <strong>Assigned Mentor:</strong> {team.mentor || "Unassigned"}
      </div>

      <h4>Team Roster ({members.length})</h4>
      <ul style={{ marginTop: 8, paddingLeft: 20 }}>
        {members.map((m, i) => (
          <li key={m} style={{ marginBottom: 6 }}>
            {m} {i === 0 ? "· (Team Lead)" : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TeamMemberResumeDrawer({
  member,
  team,
  studentUser,
  onClose,
}: {
  member?: TeamMemberDetail;
  team?: Team;
  studentUser?: User;
  onClose: () => void;
}) {
  const profile = studentUser?.profile || studentProfileDefaults;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h3>{member?.name}</h3>
          <span className="subtle">{member?.role || "Member"} · {team?.name}</span>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>Class / Year:</strong> {profile.classLevel}
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>Interests:</strong> {profile.interests}
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>Skills:</strong> {profile.skills}
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>About:</strong>
        <p style={{ marginTop: 4 }}>{profile.bio}</p>
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>Contributions:</strong>
        <p style={{ marginTop: 4 }}>{profile.contributions}</p>
      </div>

      <div>
        <strong>Support Needs:</strong>
        <p style={{ marginTop: 4 }}>{profile.helpNeeded}</p>
      </div>
    </div>
  );
}

function UserProfileDrawer({ user, onClose, onChangeRole }: { user?: User; onClose: () => void; onChangeRole: (userId: string, role: "student" | "teacher" | "evaluator" | "admin") => Promise<{ success: boolean; message?: string }> }) {
  if (!user) return null;
  const profile = user.profile || studentProfileDefaults;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h3>{user.name}</h3>
          <span className="badge accent">{roleNames[user.role]}</span>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>Email:</strong> {user.email}
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>Team / Assignment:</strong> {user.team}
      </div>

      <div className="form-field" style={{ marginBottom: 12 }}>
        <label htmlFor="userRole">Role</label>
        <select
          className="select"
          id="userRole"
          value={user.role}
          onChange={async (event) => {
            const result = await onChangeRole(user.id, event.target.value as "student" | "teacher" | "evaluator" | "admin");
            if (!result.success && result.message !== "Role change cancelled.") await confirmAction(result.message || "Unable to change the user role.");
          }}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher / Mentor</option>
          <option value="evaluator">Evaluator</option>
          <option value="admin">Super Admin</option>
        </select>
      </div>

      {user.role === "student" && (
        <>
          <div style={{ marginBottom: 12 }}>
            <strong>Class Level:</strong> {profile.classLevel}
          </div>
          <div style={{ marginBottom: 12 }}>
            <strong>Interests:</strong> {profile.interests}
          </div>
          <div style={{ marginBottom: 12 }}>
            <strong>Skills:</strong> {profile.skills}
          </div>
          <div style={{ marginBottom: 12 }}>
            <strong>Bio:</strong>
            <p style={{ marginTop: 4 }}>{profile.bio}</p>
          </div>
          <div style={{ marginBottom: 12 }}>
            <strong>Contributions:</strong>
            <p style={{ marginTop: 4 }}>{profile.contributions}</p>
          </div>
        </>
      )}
    </div>
  );
}

function SupportDrawer({
  clarification,
  canReply,
  onReply,
  onClose,
}: {
  clarification?: Clarification;
  canReply: boolean;
  onReply: (text: string) => void;
  onClose: () => void;
}) {
  const [replyText, setReplyText] = useState("");

  if (!clarification) return null;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h3>{clarification.subject}</h3>
          <span className="subtle">{clarification.team} · {clarification.created}</span>
        </div>
        <button className="icon-btn" type="button" onClick={onClose}>
          <PortalIcon name="x" />
        </button>
      </div>

      <div style={{ marginBottom: 16, padding: 12, background: "var(--surface-soft, #f8fafc)", borderRadius: 8 }}>
        <strong>Question:</strong>
        <p style={{ marginTop: 6 }}>{clarification.message}</p>
      </div>

      {clarification.reply && (
        <div style={{ marginBottom: 16, padding: 12, background: "var(--success-soft, #eefaf3)", borderRadius: 8 }}>
          <strong>Response:</strong>
          <p style={{ marginTop: 6 }}>{clarification.reply}</p>
        </div>
      )}

      {canReply && !clarification.reply && (
        <div style={{ marginTop: 16 }}>
          <label><strong>Write Reply:</strong></label>
          <textarea
            className="textarea"
            style={{ marginTop: 6 }}
            placeholder="Official response from mentor / evaluation desk…"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <button
            className="btn primary"
            style={{ marginTop: 10 }}
            disabled={!replyText.trim()}
            onClick={() => onReply(replyText)}
          >
            <PortalIcon name="send" /> Send Reply
          </button>
        </div>
      )}
    </div>
  );
}
