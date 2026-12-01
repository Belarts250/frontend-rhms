"use client";

import { confirmAction } from "./confirm-action";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import {
  User,
  Team,
  Pitch,
  Clarification,
  Message,
  Announcement,
  MentorChangeRequest,
  HackathonStage,
  EvaluationTemplateMeta,
  INITIAL_USERS,
  INITIAL_STAGES,
  INITIAL_EVALUATION_TEMPLATES,
  BASE_ROLE_PERMISSIONS,
  NAV_META,
  NAVIGATION_REGISTRY,
  ROLE_NAV_ORDER,
  TeamMemberDetail,
  roleNames,
  StudentProfile,
  studentProfileDefaults,
} from "./portal-data";
import { authAdminRequest, authRequest, gatewayRequest, hasExistingAuthSession, loginRequest, logoutRequest, verifyOtpRequest } from "./auth-client";

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  tone: "success" | "error";
}

export interface OverlayData {
  teamId?: string;
  userId?: string;
  templateId?: string;
  id?: string;
  name?: string;
  entityType?: string;
  team?: Team;
  pitch?: Pitch;
  member?: TeamMemberDetail;
  clarification?: Clarification;
}

export interface ActiveModal {
  type: string;
  data: OverlayData;
}

export interface ActiveDrawer {
  type: string;
  data: OverlayData;
}

export interface AiChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

export type MessageRecipient =
  | { type: "individual"; email: string }
  | { type: "audience"; audience: "ALL_PARTICIPANTS" | "TEACHERS" | "EVALUATORS" };

interface PortalContextType {
  // Current user & authentication
  userId: string;
  currentUser: User;
  isAuthenticated: boolean;
  isAuthReady: boolean;
  mustChangePassword: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string; otpChallengeId?: string }>;
  verifyOtp: (challengeId: string, code: string) => Promise<{ success: boolean; message?: string }>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;

  // Navigation
  page: string;
  setPage: (page: string, filterKey?: string, filterValue?: string) => void;
  navItems: Array<{ id: string; label: string; icon: string; subtitle: string }>;
  effectiveRoleLabel: (u?: User) => string;

  // Permissions
  has: (permission: string, user?: User) => boolean;
  hasAny: (permissions: string[], user?: User) => boolean;
  permissionsFor: (user: User) => string[];
  baseRolePermissions: Record<string, string[]>;
  authAdministrationState: "idle" | "loading" | "ready" | "error";
  rolePermissionKeys: string[];
  reloadAccess: () => Promise<void>;
  loadIndividualGrants: (id: string, signal: AbortSignal) => Promise<boolean>;
  permissionSettingFor: (userId: string, permission: string) => "inherit" | "grant";
  toggleRolePermission: (role: string, permission: string, custom?: boolean) => Promise<boolean>;
  customRoles: Array<{ id: string; name: string; permissions: string[] }>;
  customRoleAssignments: Record<string, string>;
  accessUsers: User[];
  createAccessRole: (name: string, permissions: string[]) => Promise<string | null>;
  assignAccessRole: (userId: string, roleId: string) => Promise<boolean>;
  setPersonPermission: (userId: string, permission: string, setting: "inherit" | "grant") => void;
  inviteUser: (name: string, email: string, role: User["role"], classLevel?: string) => Promise<{ success: boolean; message?: string }>;
  changeUserRole: (userId: string, role: User["role"]) => Promise<{ success: boolean; message?: string }>;

  // Data
  users: User[];
  teams: Team[];
  pitches: Pitch[];
  clarifications: Clarification[];
  messages: Message[];
  announcements: Announcement[];
  scores: Record<string, { total: number | null; status: "Submitted" | "Pending" | "Draft" }>;
  stages: HackathonStage[];
  mentorRequests: MentorChangeRequest[];
  evaluationTemplates: EvaluationTemplateMeta[];

  // Access Management View States
  accessMode: "roles" | "matrix" | "people" | "individual";
  setAccessMode: (mode: "roles" | "matrix" | "people" | "individual") => void;
  selectedRoleForMatrix: string;
  setSelectedRoleForMatrix: (role: string) => void;
  selectedPermissionUser: string | null;
  setSelectedPermissionUser: (userId: string | null) => void;

  // UI state
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  closeMobileSidebar: () => void;
  toggleSidebar: () => void;
  filters: Record<string, string>;
  setFilter: (key: string, value: string) => void;
  pagination: Record<string, number>;
  setPaginationPage: (key: string, pageNum: number) => void;
  roleFilter: string;
  setRoleFilter: (filter: string) => void;

  // Modals & Drawers
  activeModal: ActiveModal | null;
  openModal: (type: string, data?: OverlayData) => void;
  closeModal: () => void;
  activeDrawer: ActiveDrawer | null;
  openDrawer: (type: string, data?: OverlayData) => void;
  closeDrawer: () => void;

  // Toasts
  toasts: ToastItem[];
  addToast: (title: string, message: string, tone?: ToastItem["tone"]) => void;
  dismissToast: (id: string) => void;

  // AI Assistant
  aiOpen: boolean;
  setAiOpen: (open: boolean) => void;
  aiMessages: AiChatMessage[];
  sendAiMessage: (text: string) => void;

  // Action methods
  addTeam: (team: Partial<Team>) => void;
  updateTeam: (id: string, updates: Partial<Team>) => void;
  deleteTeam: (id: string) => void;
  addPitch: (pitch: Partial<Pitch>) => void;
  updatePitch: (id: string, updates: Partial<Pitch>) => void;
  deletePitch: (id: string) => void;
  reorderPitches: (sourceId: string, targetId: string) => void;
  addClarification: (subject: string, message: string, team?: string) => void;
  replyClarification: (id: string, reply: string) => void;
  sendMessage: (recipient: MessageRecipient, subject: string, body: string) => Promise<{ success: boolean; message?: string }>;
  addAnnouncement: (title: string, body: string) => void;
  deleteAnnouncement: (id: string) => void;
  submitScore: (teamName: string, score: number) => void;
  setStage: (stageId: string) => void;
  saveStudentProfile: (profile: StudentProfile) => Promise<{ success: boolean; message?: string }>;
  saveTeamRegistration: (teamName: string, projectName: string, mentorName: string, sdgs: string[], members: Array<{ name: string; email?: string }>) => void;
  requestMentorChange: (teamName: string, requestedMentor: string, reason: string) => void;
  reviewMentorChange: (requestId: string, approve: boolean) => void;
  uploadEvaluationTemplate: (file: File, stage: "IDEATION" | "PROTOTYPE" | "FINAL") => Promise<{ success: boolean; message?: string }>;
  activateEvaluationTemplate: (templateId: string) => Promise<void>;
  deleteEvaluationTemplate: (templateId: string) => void;
  deleteUser: (userId: string) => Promise<{ success: boolean; message?: string }>;
}

const PortalContext = createContext<PortalContextType | null>(null);

export function PortalProvider({
  children,
  initialPage = "dashboard",
}: {
  children: React.ReactNode;
  initialPage?: string;
}) {
  const [userId, setUserId] = useState<string>("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [backendPermissions, setBackendPermissions] = useState<string[] | null>(null);
  const [mustChangePassword, setMustChangePassword] = useState(false);

  const [page, setPageState] = useState(initialPage);

  // Collections
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [teams, setTeams] = useState<Team[]>([]);
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [clarifications, setClarifications] = useState<Clarification[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [scores, setScores] = useState<Record<string, { total: number | null; status: "Submitted" | "Pending" | "Draft" }>>({});
  const [stages, setStages] = useState<HackathonStage[]>(INITIAL_STAGES);
  const [mentorRequests, setMentorRequests] = useState<MentorChangeRequest[]>([]);
  const [evaluationTemplates, setEvaluationTemplates] = useState<EvaluationTemplateMeta[]>(INITIAL_EVALUATION_TEMPLATES);

  // Overrides & Permissions
  const [baseRolePerms, setBaseRolePerms] = useState<Record<string, string[]>>(BASE_ROLE_PERMISSIONS);
  const [userOverrides, setUserOverrides] = useState<Record<string, string[]>>({});
  const [customRoles, setCustomRoles] = useState<PortalContextType["customRoles"]>([]);
  const [customRoleAssignments, setCustomRoleAssignments] = useState<Record<string, string>>({});
  const [accessUsers, setAccessUsers] = useState<User[]>([]);
  const [authAdministrationState, setAuthAdministrationState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [rolePermissionKeys, setRolePermissionKeys] = useState<string[]>([]);

  // UI state
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("rcaSidebarCollapsed") === "1";
    }
    return false;
  });

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const closeMobileSidebar = useCallback(() => setMobileSidebarOpen(false), []);

  const [accessMode, setAccessMode] = useState<"roles" | "matrix" | "people" | "individual">("roles");
  const [selectedRoleForMatrix, setSelectedRoleForMatrix] = useState<string>("student");
  const [selectedPermissionUser, setSelectedPermissionUser] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const [filters, setFilters] = useState<Record<string, string>>({
    users: "",
    userRole: "all",
    teams: "",
    teamStage: "all",
    pitches: "",
    pitchStatus: "all",
    clarifications: "",
    clarificationStatus: "all",
    messages: "",
    audit: "",
    auditActivity: "all",
    auditActor: "all",
    scoringStatus: "all",
    resultStatus: "all",
  });

  const [pagination, setPagination] = useState<Record<string, number>>({
    users: 1,
    accessPeople: 1,
    teams: 1,
    pitches: 1,
    audit: 1,
    scoring: 1,
    results: 1,
    support: 1,
    announcements: 1,
    evaluationTeam: 1,
    assignedEvaluations: 1,
    studentProfiles: 1,
    reportStudents: 1,
    reportMentors: 1,
    reportEvaluators: 1,
  });

  // Modals, Drawers, Toasts, AI
  const [activeModal, setActiveModal] = useState<ActiveModal | null>(null);
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [aiOpen, setAiOpen] = useState<boolean>(false);
  const [aiMessages, setAiMessages] = useState<AiChatMessage[]>([
    {
      id: "ai-init",
      sender: "bot",
      text: "Hi! I'm the RCA Assistant. I can help you find teams, schedules, support requests, scoring, and results inside this portal.",
    },
  ]);

  const currentUser = useMemo(() => {
    return users.find((u) => u.id === userId) || users[0];
  }, [users, userId]);

  const dismissToast = useCallback((id: string) => {
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((title: string, message: string, tone?: ToastItem["tone"]) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const inferredTone = /fail|error|unavailable|unable|declined/i.test(title) ? "error" : "success";
    setToasts((prev) => [...prev.slice(-2), { id, title, message, tone: tone || inferredTone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const permissionsFor = useCallback(
    (user: User) => {
      if (user.id === userId && backendPermissions) return backendPermissions;
      const grants = userOverrides[user.id] || user.extra || [];
      const customGrants = customRoles.find((role) => role.id === customRoleAssignments[user.id])?.permissions || [];
      return [...new Set([...(baseRolePerms[user.role] || []), ...customGrants, ...grants])];
    },
    [baseRolePerms, customRoleAssignments, customRoles, userOverrides, userId, backendPermissions]
  );

  const has = useCallback(
    (permission: string, user: User = currentUser) => {
      return permissionsFor(user).includes(permission);
    },
    [currentUser, permissionsFor]
  );

  const hasAny = useCallback(
    (perms: string[], user: User = currentUser) => {
      return perms.some((p) => has(p, user));
    },
    [currentUser, has]
  );

  const effectiveRoleLabel = useCallback(
    (user: User = currentUser) => {
      const perms = permissionsFor(user);
      if (user.role === "teacher" && perms.includes("evaluations.assigned.view")) {
        return "Teacher / Mentor + Evaluator";
      }
      return roleNames[user.role] || user.role;
    },
    [currentUser, permissionsFor]
  );

  const navItems = useMemo(() => {
    const available = NAVIGATION_REGISTRY.filter((item) => {
      if (item.id === "projectMaterials" && currentUser.role !== "student") return false;
      if (item.id === "mentorAssignment") {
        return hasAny(["mentor_assignment.manage", "mentor_assignment.approve"], currentUser);
      }
      if (currentUser.role === "admin" && item.id === "studentProfile") return false;
      if (item.id === "studentProfiles" && (currentUser.role !== "admin" || !has("users.manage", currentUser))) return false;
      return has(item.permission, currentUser);
    });

    const order = ROLE_NAV_ORDER[currentUser.role] || [];
    return available
      .map((item) => ({ ...NAV_META[item.id], ...item }))
      .sort((a, b) => {
        const ai = order.indexOf(a.id);
        const bi = order.indexOf(b.id);
        const av = ai === -1 ? 999 : ai;
        const bv = bi === -1 ? 999 : bi;
        return av - bv;
      });
  }, [currentUser, has, hasAny]);

  const setPage = useCallback((nextPage: string, filterKey?: string, filterValue?: string) => {
    if (filterKey) {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue || "all" }));
      setPagination((prev) => ({
        ...prev,
        [filterKey === "userRole" ? "users" : "teams"]: 1,
      }));
    }
    setPageState(nextPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const setFilter = useCallback((key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const setPaginationPage = useCallback((key: string, pageNum: number) => {
    setPagination((prev) => ({ ...prev, [key]: pageNum }));
  }, []);

  const toggleSidebar = useCallback(() => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      setMobileSidebarOpen((previous) => !previous);
      return;
    }
    setSidebarCollapsed((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        localStorage.setItem("rcaSidebarCollapsed", next ? "1" : "0");
      }
      return next;
    });
  }, []);

  const applyAuthenticatedUser = useCallback((profile: {
    id: string;
    name: string;
    email: string;
    role: string;
    permissions: string[];
    mustChangePassword: boolean;
  }) => {
    const role = profile.role.toLowerCase() as User["role"];
    if (!Object.keys(roleNames).includes(role)) return false;
    const authenticatedUser: User = {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      role,
      team: "",
      extra: [],
      profile: { ...studentProfileDefaults },
    };
    setUsers([authenticatedUser]);
    setUserId(profile.id);
    setBackendPermissions(profile.permissions);
    setMustChangePassword(profile.mustChangePassword);
    setIsAuthenticated(true);
    return true;
  }, []);

  const loadAuthAdministration = useCallback(async () => {
    setAuthAdministrationState("loading");
    try {
      const [usersResponse, permissionsResponse] = await Promise.allSettled([
        backendPermissions?.includes("users.manage") ? authAdminRequest("/users?page=0&size=200") : null,
        backendPermissions?.includes("roles.manage") ? authAdminRequest("/users/permissions") : null,
      ]);
      const userDirectory = usersResponse.status === "fulfilled" ? usersResponse.value : null;
      const permissions = permissionsResponse.status === "fulfilled" ? permissionsResponse.value : null;
      if (userDirectory?.ok) {
        const payload: { entries: Array<{
          id: string; name: string; email: string; role: string; customAccessRoleId?: string; deactivated: boolean;
        }> } = await userDirectory.json();
        const entries = payload.entries.map((user) => ({
          id: user.id, name: user.name, email: user.email, role: user.role.toLowerCase() as User["role"],
          team: "", extra: [], profile: { ...studentProfileDefaults },
        }));
        const active = new Set(payload.entries.filter((user) => !user.deactivated).map((user) => user.id));
        setAccessUsers(entries.filter((user) => active.has(user.id)));
        setCustomRoleAssignments(Object.fromEntries(payload.entries.map((user) => [user.id, user.customAccessRoleId ?? ""])));
        setUsers((previous) => {
          const signedInUser = previous.find((user) => user.id === userId);
          return signedInUser && !entries.some((user) => user.id === signedInUser.id)
            ? [signedInUser, ...entries] : entries.length ? entries : previous;
        });
      }
      if (permissions?.ok) {
        const payload: { roleDefaults: Record<string, string[]>; permissionKeys: string[]; customRoles: PortalContextType["customRoles"] } = await permissions.json();
        setBaseRolePerms(Object.fromEntries(Object.entries(payload.roleDefaults)
          .map(([role, keys]) => [role.toLowerCase(), keys])));
        setRolePermissionKeys(payload.permissionKeys);
        setCustomRoles(payload.customRoles);
      }
      const failed = backendPermissions?.includes("roles.manage") ? !permissions?.ok : !userDirectory?.ok;
      setAuthAdministrationState(failed ? "error" : "ready");
    } catch (error) {
      console.error("Unable to load live authentication administration data.", error);
      setAuthAdministrationState("error");
      addToast("Administration unavailable", "Unable to load users and permissions from the authentication service.");
    }
  }, [addToast, backendPermissions, userId]);

  useEffect(() => {
    let cancelled = false;
    if (!hasExistingAuthSession()) {
      queueMicrotask(() => { if (!cancelled) setIsAuthReady(true); });
      return () => { cancelled = true; };
    }
    void authRequest("me")
      .then(async (response) => (response.ok ? response.json() : null))
      .then((profile) => {
        if (!cancelled && profile) applyAuthenticatedUser(profile);
      })
      .catch((error: unknown) => console.error("Unable to restore the authentication session.", error))
      .finally(() => {
        if (!cancelled) setIsAuthReady(true);
      });
    return () => { cancelled = true; };
  }, [applyAuthenticatedUser]);

  useEffect(() => {
    if (!isAuthenticated || currentUser.role !== "student" || !backendPermissions?.includes("student_profile.view")) return;
    const controller = new AbortController();
    void gatewayRequest("/api/auth/student-profiles/me", { signal: controller.signal })
      .then(async response => {
        if (!response.ok) return;
        const profile = await response.json() as Partial<StudentProfile>;
        if (!controller.signal.aborted) setUsers(previous => previous.map(user => user.id === userId ? {
          ...user, profile: {
            ...studentProfileDefaults,
            ...Object.fromEntries(Object.entries(profile).filter(([key, value]) => key in studentProfileDefaults && typeof value === "string")),
          },
        } : user));
      }).catch(error => { if (!controller.signal.aborted) console.error("Unable to load student profile.", error); });
    return () => controller.abort();
  }, [isAuthenticated, backendPermissions, userId, currentUser.role]);

  useEffect(() => {
    if (isAuthenticated && ((page === "userManagement" && backendPermissions?.includes("users.manage")) ||
        (page === "roles" && backendPermissions?.includes("roles.manage")))) {
      const timer = window.setTimeout(() => { void loadAuthAdministration(); }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [backendPermissions, isAuthenticated, loadAuthAdministration, page]);

  // Auth actions
  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const response = await loginRequest(email, password);
        const result: { message?: string; otpChallengeId?: string; challengeId?: string } = await response.json();
        if (!response.ok) {
          console.error("Sign-in request failed.", { status: response.status, message: result.message });
          return { success: false, message: result.message || "Unable to sign in." };
        }
        const challengeId = result.otpChallengeId ?? result.challengeId;
        if (challengeId) return { success: true, otpChallengeId: challengeId };

        const me = await authRequest("me");
        if (!me.ok || !applyAuthenticatedUser(await me.json())) {
          return { success: false, message: "Unable to load your account after signing in." };
        }
        addToast("Signed In", "Welcome back to RCA Innovate.");
        return { success: true };
      } catch (error) {
        console.error("Sign-in request could not be completed.", error);
        return { success: false, message: "Unable to reach the authentication service." };
      }
    },
    [applyAuthenticatedUser, addToast]
  );

  const verifyOtp = useCallback(async (challengeId: string, code: string) => {
    try {
      const response = await verifyOtpRequest(challengeId, code);
      const result: { message?: string } = await response.json();
      if (!response.ok) {
        console.error("OTP verification failed.", { status: response.status, message: result.message });
        return { success: false, message: result.message || "Invalid verification code." };
      }
      const me = await authRequest("me");
      if (!me.ok || !applyAuthenticatedUser(await me.json())) return { success: false, message: "Unable to load your account." };
      return { success: true };
    } catch (error) {
      console.error("OTP verification request could not be completed.", error);
      return { success: false, message: "Unable to verify the code." };
    }
  }, [applyAuthenticatedUser]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUserId("");
    setBackendPermissions(null);
    setMustChangePassword(false);
    void logoutRequest().catch(() => addToast("Session", "Signed out locally. The server session could not be revoked.", "error"));
    addToast("Signed Out", "You have been logged out.");
  }, [addToast]);

  const changePassword = useCallback(async (currentPassword: string, newPassword: string) => {
    try {
      const response = await authRequest("password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!response.ok) {
        const result: { message?: string } = await response.json();
        return { success: false, message: result.message || "Unable to change password." };
      }
      setMustChangePassword(false);
      setIsAuthenticated(false);
      setUserId("");
      setBackendPermissions(null);
      void logoutRequest().catch(() => undefined);
      addToast("Password updated", "Sign in again with your new password.");
      return { success: true };
    } catch {
      return { success: false, message: "Unable to reach the authentication service." };
    }
  }, [addToast]);

  // Modals and Drawers
  const openModal = useCallback((type: string, data: OverlayData = {}) => {
    setActiveModal({ type, data });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const openDrawer = useCallback((type: string, data: OverlayData = {}) => {
    setActiveDrawer({ type, data });
  }, []);

  const closeDrawer = useCallback(() => {
    setActiveDrawer(null);
  }, []);

  // AI Assistant Chat
  const sendAiMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;
      const userMsg: AiChatMessage = {
        id: `msg-${Date.now()}`,
        sender: "user",
        text: text.trim(),
      };
      setAiMessages((prev) => [...prev, userMsg]);

      // Automated bot replies based on keywords
      setTimeout(() => {
        const query = text.toLowerCase();
        let reply = "I can guide you to teams, schedules, pitch handoff and rubrics. Try selecting one of the quick prompts above!";
        if (query.includes("team") || query.includes("member")) {
          reply = `There are currently ${teams.length} registered teams. You can browse them under Teams or register your squad under Team Registration.`;
        } else if (query.includes("schedule") || query.includes("pitch")) {
          reply = "The pitch presentation slots are published for Aug 18 & 19 in Innovation Labs A and B. Check the Pitch Schedule tab for details.";
        } else if (query.includes("score") || query.includes("rubric") || query.includes("evaluation")) {
          reply = "The evaluation uses a 100-point rubric covering (1) Excellence [60 pts], (2) Execution & contribution [20 pts], and (3) Presentation [20 pts].";
        } else if (query.includes("support") || query.includes("help") || query.includes("question")) {
          reply = "You can ask official questions in the Support tab. Teachers and mentors review and reply to all open requests.";
        } else if (query.includes("result") || query.includes("winner") || query.includes("leaderboard")) {
          reply = "The live leaderboard is active under Results. Team Virunga and Team Akagera currently hold top positions.";
        }

        setAiMessages((prev) => [
          ...prev,
          {
            id: `msg-bot-${Date.now()}`,
            sender: "bot",
            text: reply,
          },
        ]);
      }, 500);
    },
    [teams.length]
  );

  // Data mutations
  const addTeam = useCallback(
    (teamData: Partial<Team>) => {
      const newTeam: Team = {
        id: `T-${String(teams.length + 1).padStart(3, "0")}`,
        name: teamData.name || "Untitled Team",
        lead: teamData.lead || currentUser.name,
        mentor: teamData.mentor || "Unassigned",
        project: teamData.project || "New Project",
        category: teamData.category || "Software",
        stage: teamData.stage || "Draft",
        members: teamData.members || 4,
        assigned: Boolean(teamData.mentor),
        sdgTags: teamData.sdgTags || ["Quality Education"],
        summary: teamData.summary || "",
      };
      setTeams((prev) => [...prev, newTeam]);
      addToast("Team Created", `${newTeam.name} registered successfully.`);
    },
    [teams.length, currentUser.name, addToast]
  );

  const updateTeam = useCallback(
    (id: string, updates: Partial<Team>) => {
      setTeams((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
      addToast("Team Updated", "Changes have been saved.");
    },
    [addToast]
  );

  const deleteTeam = useCallback(
    (id: string) => {
      const target = teams.find((t) => t.id === id);
      setTeams((prev) => prev.filter((t) => t.id !== id));
      if (target) {
        addToast("Team Deleted", `${target.name} removed.`);
      }
    },
    [teams, addToast]
  );

  const addPitch = useCallback(
    (pitchData: Partial<Pitch>) => {
      const newPitch: Pitch = {
        id: `P-${String(pitches.length + 1).padStart(2, "0")}`,
        date: pitchData.date || "2026-08-18",
        time: pitchData.time || "10:00",
        team: pitchData.team || "Team Akagera",
        room: pitchData.room || "Innovation Lab A",
        panel: pitchData.panel || "Panel 1",
        status: pitchData.status || "Draft",
      };
      setPitches((prev) => [...prev, newPitch]);
      addToast("Pitch Slot Added", `${newPitch.team} scheduled at ${newPitch.time}.`);
    },
    [pitches.length, addToast]
  );

  const updatePitch = useCallback(
    (id: string, updates: Partial<Pitch>) => {
      setPitches((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
      addToast("Pitch Slot Updated", "Presentation slot updated.");
    },
    [addToast]
  );

  const deletePitch = useCallback(
    (id: string) => {
      setPitches((prev) => prev.filter((p) => p.id !== id));
      addToast("Pitch Slot Removed", "Slot deleted from schedule.");
    },
    [addToast]
  );

  const reorderPitches = useCallback(
    (sourceId: string, targetId: string) => {
      setPitches((prev) => {
        const next = [...prev];
        const a = next.findIndex((p) => p.id === sourceId);
        const b = next.findIndex((p) => p.id === targetId);
        if (a < 0 || b < 0) return prev;
        [next[a], next[b]] = [next[b], next[a]];
        return next;
      });
      addToast("Pitch Order Updated", "Presentation order has been adjusted.");
    },
    [addToast]
  );

  const addClarification = useCallback(
    (subject: string, message: string, team?: string) => {
      const userTeam = team || teams.find((t) => t.lead === currentUser.name)?.name || "Team Akagera";
      const newC: Clarification = {
        id: `C-${String(clarifications.length + 1).padStart(3, "0")}`,
        team: userTeam,
        subject,
        message,
        status: "Open",
        created: "Today",
        reply: "",
      };
      setClarifications((prev) => [newC, ...prev]);
      addToast("Support Request Submitted", "A mentor or coordinator will reply shortly.");
    },
    [clarifications.length, teams, currentUser.name, addToast]
  );

  const replyClarification = useCallback(
    (id: string, replyText: string) => {
      setClarifications((prev) =>
        prev.map((c) => (c.id === id ? { ...c, reply: replyText, status: "Answered" } : c))
      );
      addToast("Reply Sent", "Your response has been published.");
    },
    [addToast]
  );

  const sendMessage = useCallback(
    async (recipient: MessageRecipient, subject: string, body: string) => {
      const trimmedSubject = subject.trim();
      const trimmedBody = body.trim();
      if (!trimmedSubject || !trimmedBody) {
        addToast("Message not sent", "Add both a subject and message.", "error");
        return { success: false, message: "Add both a subject and message." };
      }
      if (!await confirmAction("Send this message to the selected recipient?")) return { success: false, message: "Message cancelled." };

      try {
        let response: Response;
        let destination = "the selected audience";

        if (recipient.type === "individual") {
          const email = recipient.email.trim().toLowerCase();
          if (!email) {
            addToast("Message not sent", "Enter the recipient's email address.", "error");
            return { success: false, message: "Enter the recipient's email address." };
          }
          const directoryResponse = await gatewayRequest(`/api/auth/message-recipients?email=${encodeURIComponent(email)}`);
          if (!directoryResponse.ok) return { success: false, message: "The recipient could not be verified." };
          const recipients = await directoryResponse.json() as Array<{ id: string; name: string; email: string }>;
          const target = recipients[0];
          if (!target) {
            addToast("Message not sent", "No active portal user was found with that email address.", "error");
            return { success: false, message: "No active portal user was found with that email address." };
          }
          destination = target.name;
          response = await gatewayRequest("/api/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ toUserId: target.id, subject: trimmedSubject, body: trimmedBody }),
          });
        } else {
          const audienceLabels = {
            ALL_PARTICIPANTS: "all participants",
            TEACHERS: "teachers and mentors",
            EVALUATORS: "evaluators",
          } as const;
          destination = audienceLabels[recipient.audience];
          response = await gatewayRequest("/api/messages/broadcast", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ audience: recipient.audience, subject: trimmedSubject, body: trimmedBody }),
          });
        }

        if (!response.ok) return { success: false, message: "The message could not be sent." };
        setMessages((previous) => [
          ...previous,
          {
            id: `live-${Date.now()}`,
            from: currentUser.name,
            to: destination,
            subject: trimmedSubject,
            body: trimmedBody,
            time: "Now",
            unread: false,
          },
        ]);
        window.dispatchEvent(new Event("rca:messages-changed"));
        addToast("Message sent", `Your message was sent to ${destination}.`);
        return { success: true };
      } catch {
        return { success: false, message: "Unable to reach the messaging service." };
      }
    },
    [currentUser.name, addToast]
  );

  const addAnnouncement = useCallback(
    (title: string, body: string) => {
      const newA: Announcement = {
        id: `A-${String(announcements.length + 1).padStart(3, "0")}`,
        title,
        body,
        time: "Just now",
      };
      setAnnouncements((prev) => [newA, ...prev]);
      addToast("Announcement Published", title);
    },
    [announcements.length, addToast]
  );

  const deleteAnnouncement = useCallback(
    (id: string) => {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      addToast("Announcement Deleted", "Removed from feed.");
    },
    [addToast]
  );

  const submitScore = useCallback(
    (teamName: string, score: number) => {
      setScores((prev) => ({
        ...prev,
        [teamName]: { total: score, status: "Submitted" },
      }));
      addToast("Score Submitted", `${teamName} evaluated with score ${score}/100.`);
    },
    [addToast]
  );

  const setStage = useCallback(
    (stageId: string) => {
      const targetIndex = stages.findIndex((s) => s.id === stageId);
      if (targetIndex < 0) return;
      setStages((prev) =>
        prev.map((s, index) => ({
          ...s,
          status: index < targetIndex ? "Complete" : index === targetIndex ? "Active" : "Upcoming",
        }))
      );
      const stageName = stages[targetIndex].label;
      addToast("Stage Updated", `${stageName} is now the active hackathon stage.`);
    },
    [stages, addToast]
  );

  const saveStudentProfile = useCallback(
    async (profile: StudentProfile) => {
      if (!await confirmAction("Save changes to your student profile?")) return { success: false, message: "Profile save cancelled." };
      const nullable = (value: string | undefined) => {
        const trimmed = value?.trim();
        return !trimmed || trimmed === "Not added" || trimmed === "No student summary has been added yet." || trimmed === "No support request added."
          ? null
          : trimmed;
      };
      try {
        const response = await gatewayRequest("/api/auth/student-profiles/me", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            classLevel: nullable(profile.classLevel),
            interests: nullable(profile.interests),
            skills: nullable(profile.skills),
            bio: nullable(profile.bio),
            helpNeeded: nullable(profile.helpNeeded),
          }),
        });
        const result = await response.json().catch(() => null) as {
          message?: string;
          classLevel?: string | null;
          interests?: string | null;
          skills?: string | null;
          bio?: string | null;
          helpNeeded?: string | null;
        } | null;
        if (!response.ok) {
          const message = result?.message || "Unable to save your student profile.";
          addToast("Profile update failed", message, "error");
          return { success: false, message };
        }
        const savedProfile: StudentProfile = {
          ...profile,
          classLevel: result?.classLevel || "Not added",
          interests: result?.interests || "Not added",
          skills: result?.skills || "Not added",
          bio: result?.bio || "No student summary has been added yet.",
          helpNeeded: result?.helpNeeded || "No support request added.",
        };
        setUsers((prev) =>
          prev.map((u) => (u.id === currentUser.id ? { ...u, profile: savedProfile } : u))
        );
        addToast("Profile saved", "Your class group and student profile were saved to Auth Service.");
        return { success: true };
      } catch (error) {
        console.error("Unable to save student profile.", error);
        addToast("Profile update failed", "Unable to reach the authentication service.", "error");
        return { success: false, message: "Unable to reach the authentication service." };
      }
    },
    [currentUser.id, addToast]
  );

  const saveTeamRegistration = useCallback(
    (
      teamName: string,
      projectName: string,
      mentorName: string,
      sdgs: string[],
      membersList: Array<{ name: string; email?: string }>
    ) => {
      setTeams((prev) => {
        const existing = prev.find((t) => t.name === teamName || t.lead === currentUser.name);
        if (existing) {
          return prev.map((t) =>
            t.id === existing.id
              ? {
                  ...t,
                  name: teamName,
                  project: projectName,
                  mentor: mentorName,
                  sdgTags: sdgs,
                  members: membersList.length,
                  memberDetails: membersList.map((m, i) => ({
                    name: m.name,
                    role: i === 0 ? "Team Lead" : "Member",
                    email: m.email,
                  })),
                  stage: "Ready",
                }
              : t
          );
        }
        return [
          ...prev,
          {
            id: `T-${String(prev.length + 1).padStart(3, "0")}`,
            name: teamName,
            lead: currentUser.name,
            mentor: mentorName,
            project: projectName,
            category: "Software",
            stage: "Ready",
            members: membersList.length,
            assigned: Boolean(mentorName),
            sdgTags: sdgs,
            memberDetails: membersList.map((m, i) => ({
              name: m.name,
              role: i === 0 ? "Team Lead" : "Member",
              email: m.email,
            })),
          },
        ];
      });
      addToast("Registration Saved", "Team submission details updated.");
    },
    [currentUser.name, addToast]
  );

  const requestMentorChange = useCallback(
    (teamName: string, requestedMentor: string, reason: string) => {
      const team = teams.find((t) => t.name === teamName);
      const newReq: MentorChangeRequest = {
        id: `MR-${String(mentorRequests.length + 1).padStart(3, "0")}`,
        team: teamName,
        requester: currentUser.name,
        requesterRole: effectiveRoleLabel(currentUser),
        currentMentor: team?.mentor || "Unassigned",
        requestedMentor,
        reason,
        status: "Pending",
        created: "Today",
        decidedBy: "",
        decidedAt: "",
      };
      setMentorRequests((prev) => [newReq, ...prev]);
      addToast("Request Submitted", "Administrator will review the mentor change request.");
    },
    [teams, mentorRequests.length, currentUser, effectiveRoleLabel, addToast]
  );

  const reviewMentorChange = useCallback(
    (requestId: string, approve: boolean) => {
      const req = mentorRequests.find((r) => r.id === requestId);
      if (!req) return;
      if (approve) {
        setTeams((prev) =>
          prev.map((t) => (t.name === req.team ? { ...t, mentor: req.requestedMentor } : t))
        );
        setMentorRequests((prev) =>
          prev.map((r) => (r.id === requestId ? { ...r, status: "Approved", decidedBy: currentUser.name, decidedAt: "Now" } : r))
        );
        addToast("Mentor Change Approved", `${req.team} assigned to ${req.requestedMentor}.`);
      } else {
        setMentorRequests((prev) =>
          prev.map((r) => (r.id === requestId ? { ...r, status: "Declined", decidedBy: currentUser.name, decidedAt: "Now" } : r))
        );
        addToast("Mentor Change Declined", `Request for ${req.team} was declined.`);
      }
    },
    [mentorRequests, currentUser.name, addToast]
  );

  const activateEvaluationTemplate = useCallback(
    async (templateId: string) => {
      const persistedTemplate = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(templateId);
      if (persistedTemplate) {
        try {
          const response = await gatewayRequest(`/api/evaluation-templates/${templateId}/activate`, { method: "PATCH" });
          if (!response.ok) return;
        } catch {
          return;
        }
      }
      setEvaluationTemplates((prev) =>
        prev.map((t) => ({ ...t, status: t.id === templateId ? "Active" : "Archived" }))
      );
      addToast("Template Activated", "Evaluation criteria updated.");
    },
    [addToast]
  );

  const uploadEvaluationTemplate = useCallback(
    async (file: File, stage: "IDEATION" | "PROTOTYPE" | "FINAL") => {
      const supportedFile = /\.(xlsx|xls|csv|docx)$/i.test(file.name);
      if (!supportedFile) return { success: false, message: "Choose an Excel, Word (.docx), or CSV template." };
      if (file.size > 10 * 1024 * 1024) return { success: false, message: "Template files must be 10 MB or smaller." };

      try {
        const eventResponse = await gatewayRequest("/api/events/current");
        if (!eventResponse.ok) return { success: false, message: "Choose a current hackathon event before uploading a template." };
        const event = await eventResponse.json() as { id: string };
        const formData = new FormData();
        formData.append("eventId", event.id);
        formData.append("stage", stage);
        formData.append("file", file);
        const response = await gatewayRequest("/api/evaluation-templates/upload", { method: "POST", body: formData });
        if (!response.ok) {
          const text = await response.text();
          let message = text;
          try { message = (JSON.parse(text) as { message?: string }).message || ""; } catch { /* Plain-text API errors are supported. */ }
          return { success: false, message: message || "The template could not be uploaded." };
        }
        const uploaded = await response.json() as { id: string; name: string; stage: string; sourceFilename?: string | null };
        const stageLabel: Record<typeof stage, string> = {
          IDEATION: "Ideation → First Prototype",
          PROTOTYPE: "Second Prototype",
          FINAL: "Final Awarding",
        };
        const extension = file.name.split(".").pop()?.toLowerCase();
        setEvaluationTemplates((previous) => [
          {
            id: uploaded.id,
            name: uploaded.name,
            stage: stageLabel[stage],
            format: extension === "csv" ? "CSV rubric" : "Excel workbook",
            version: "v1.0",
            status: "Draft",
            updated: new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(new Date()),
            source: "Uploaded by administrator",
            description: "Uploaded evaluation template. Review the criteria, then activate it for this stage.",
            fileName: uploaded.sourceFilename || file.name,
          },
          ...previous,
        ]);
        addToast("Template uploaded", `${file.name} is ready for review as a draft.`);
        return { success: true };
      } catch {
        return { success: false, message: "The template upload could not be completed." };
      }
    },
    [addToast]
  );

  const deleteEvaluationTemplate = useCallback(
    (templateId: string) => {
      setEvaluationTemplates((prev) => prev.filter((t) => t.id !== templateId));
      addToast("Template Deleted", "Template removed from library.");
    },
    [addToast]
  );

  const deleteUser = useCallback(
    async (targetUserId: string) => {
      const target = users.find((u) => u.id === targetUserId);
      if (!target) return { success: false, message: "User not found." };
      try {
        const response = await authAdminRequest(`/users/${targetUserId}`, { method: "DELETE" });
        if (!response.ok) {
          const result: { message?: string } = await response.json();
          return { success: false, message: result.message || "Unable to delete the user." };
        }
        await loadAuthAdministration();
        addToast("User deleted", `${target.name} was removed from the authentication service.`);
        return { success: true };
      } catch (error) {
        console.error("Unable to delete user.", error);
        return { success: false, message: "Unable to reach the authentication service." };
      }
    },
    [users, addToast, loadAuthAdministration]
  );

  const inviteUser = useCallback(async (name: string, email: string, role: User["role"], classLevel?: string) => {
    if (!await confirmAction(`Invite ${name} (${email}) as ${role}?`)) return { success: false, message: "Invitation cancelled." };
    try {
      const response = await authAdminRequest("/users/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role: role.toUpperCase(), classLevel: classLevel || null }),
      });
      const result: { message?: string } = await response.json();
      if (!response.ok) return { success: false, message: result.message || "Unable to create the invitation." };
      await loadAuthAdministration();
      addToast("Account created", `An account was created for ${email}. Email delivery depends on the server's mail configuration.`);
      return { success: true };
    } catch (error) {
      console.error("Unable to create an invitation.", error);
      return { success: false, message: "Unable to reach the authentication service." };
    }
  }, [addToast, loadAuthAdministration]);

  const changeUserRole = useCallback(async (userId: string, role: User["role"]) => {
    if (!await confirmAction(`Change this user's role to ${role}?`)) return { success: false, message: "Role change cancelled." };
    try {
      const response = await authAdminRequest(`/users/${userId}/role`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: role.toUpperCase() }),
      });
      const result: { message?: string } = await response.json();
      if (!response.ok) return { success: false, message: result.message || "Unable to change the role." };
      await loadAuthAdministration();
      addToast("Role updated", "The user role was updated from the authentication service.");
      return { success: true };
    } catch (error) {
      console.error("Unable to change a user role.", error);
      return { success: false, message: "Unable to reach the authentication service." };
    }
  }, [addToast, loadAuthAdministration]);

  const toggleRolePermission = useCallback(async (role: string, permission: string, custom = false) => {
    const grants = custom ? customRoles.find((item) => item.id === role)?.permissions : baseRolePerms[role];
    const isGranted = grants?.includes(permission) ?? false;
    if (!await confirmAction(`${isGranted ? "Remove" : "Grant"} the permission ${permission}?`)) return false;
    const path = custom ? `custom-roles/${role}` : `roles/${role.toUpperCase()}`;
    try {
      const response = await authAdminRequest(`/users/${path}/permissions/${encodeURIComponent(permission)}`, {
        method: isGranted ? "DELETE" : "PUT",
      });
      if (!response.ok) throw new Error("Role permission update was rejected.");
      const update = (current: string[]) => isGranted ? current.filter((key) => key !== permission) : [...current, permission];
      if (custom) setCustomRoles((current) => current.map((item) => item.id === role ? { ...item, permissions: update(item.permissions) } : item));
      else setBaseRolePerms((current) => ({ ...current, [role]: update(current[role] ?? []) }));
      return true;
    } catch {
      addToast("Permission update failed", "The role permission was not changed.");
      return false;
    }
  }, [addToast, baseRolePerms, customRoles]);

  const createAccessRole = useCallback(async (name: string, permissions: string[]) => {
    if (!await confirmAction(`Create the role “${name}” with ${permissions.length} permissions?`)) return "Role creation cancelled.";
    try {
      const response = await authAdminRequest("/users/custom-roles", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, permissions }),
      });
      if (!response.ok) return (await response.json().catch(() => null))?.message || "Unable to create the role.";
      const role: PortalContextType["customRoles"][number] = await response.json();
      setCustomRoles((current) => [...current, role].sort((a, b) => a.name.localeCompare(b.name)));
      return null;
    } catch {
      return "Unable to create the role.";
    }
  }, []);

  const assignAccessRole = useCallback(async (target: string, roleId: string) => {
    if (!await confirmAction(roleId ? "Assign the selected role to this user?" : "Remove this user's custom role?")) return false;
    try {
      const response = await authAdminRequest(`/users/${encodeURIComponent(target)}/custom-role`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ roleId: roleId || null }),
      });
      if (!response.ok) return false;
      setCustomRoleAssignments((previous) => ({ ...previous, [target]: roleId }));
      return true;
    } catch {
      return false;
    }
  }, []);

  const permissionSettingFor = useCallback((targetUserId: string, permission: string): "inherit" | "grant" => (
    (userOverrides[targetUserId] || []).includes(permission) ? "grant" : "inherit"
  ), [userOverrides]);

  const loadIndividualGrants = useCallback(async (id: string, signal: AbortSignal) => {
    try {
      const response = await authAdminRequest(`/users/${encodeURIComponent(id)}/permissions`, { signal });
      if (!response.ok) return false;
      const grants: string[] = await response.json();
      if (signal.aborted) return false;
      setUserOverrides((previous) => ({ ...previous, [id]: grants }));
      return true;
    } catch {
      return false;
    }
  }, []);

  const setPersonPermission = useCallback(
    async (targetUserId: string, permission: string, setting: "inherit" | "grant") => {
      const user = users.find((u) => u.id === targetUserId);
      if (!user) return;
      if (!await confirmAction(`${setting === "grant" ? "Grant" : "Remove"} ${permission} ${setting === "grant" ? "to" : "from"} ${user.name}?`)) return;
      // Individual overrides are additive. Deleting one returns the user to
      // the live default for their role; it does not invent a local denial.
      const path = `/users/${targetUserId}/permissions/${permission}`;
      const method = setting === "grant" ? "PUT" : "DELETE";
      void authAdminRequest(path, { method }).then(async (response) => {
        if (!response.ok) throw new Error("Individual permission update was rejected.");
        setUserOverrides((previous) => {
          const grants = new Set(previous[targetUserId] || []);
          if (setting === "grant") grants.add(permission);
          else grants.delete(permission);
          return { ...previous, [targetUserId]: [...grants] };
        });
        addToast("Permission updated", `Settings saved for ${user.name}.`);
      }).catch((error: unknown) => {
        console.error("Unable to update an individual permission.", error);
        addToast("Permission update failed", "The user's permission was not changed.");
      });
    },
    [users, addToast]
  );

  return (
    <PortalContext.Provider
      value={{
        userId,
        currentUser,
        isAuthenticated,
        isAuthReady,
        mustChangePassword,
        login,
        verifyOtp,
        changePassword,
        logout,

        page,
        setPage,
        navItems,
        effectiveRoleLabel,

        has,
        hasAny,
        permissionsFor,
        baseRolePermissions: baseRolePerms,
        authAdministrationState,
        rolePermissionKeys,
        customRoles,
        accessUsers,
        customRoleAssignments,
        createAccessRole,
        assignAccessRole,
        reloadAccess: loadAuthAdministration,
        loadIndividualGrants,
        permissionSettingFor,
        toggleRolePermission,
        setPersonPermission,
        inviteUser,
        changeUserRole,

        users,
        teams,
        pitches,
        clarifications,
        messages,
        announcements,
        scores,
        stages,
        mentorRequests,
        evaluationTemplates,

        accessMode,
        setAccessMode,
        selectedRoleForMatrix,
        setSelectedRoleForMatrix,
        selectedPermissionUser,
        setSelectedPermissionUser,

        sidebarCollapsed,
        mobileSidebarOpen,
        closeMobileSidebar,
        toggleSidebar,
        filters,
        setFilter,
        pagination,
        setPaginationPage,
        roleFilter,
        setRoleFilter,

        activeModal,
        openModal,
        closeModal,
        activeDrawer,
        openDrawer,
        closeDrawer,

        toasts,
        addToast,
        dismissToast,

        aiOpen,
        setAiOpen,
        aiMessages,
        sendAiMessage,

        addTeam,
        updateTeam,
        deleteTeam,
        addPitch,
        updatePitch,
        deletePitch,
        reorderPitches,
        addClarification,
        replyClarification,
        sendMessage,
        addAnnouncement,
        deleteAnnouncement,
        submitScore,
        setStage,
        saveStudentProfile,
        saveTeamRegistration,
        requestMentorChange,
        reviewMentorChange,
        uploadEvaluationTemplate,
        activateEvaluationTemplate,
        deleteEvaluationTemplate,
        deleteUser,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error("usePortal must be used within a PortalProvider");
  }
  return context;
}
