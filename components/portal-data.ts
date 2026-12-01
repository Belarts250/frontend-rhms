export interface StudentProfile {
  classLevel: string;
  interests: string;
  skills: string;
  bio: string;
  contributions: string;
  helpNeeded: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "teacher" | "evaluator" | "admin";
  team: string;
  extra: string[];
  profile?: StudentProfile;
}

export interface TeamMemberDetail {
  name: string;
  role: string;
  email?: string;
}

export interface Team {
  id: string;
  name: string;
  lead: string;
  mentor: string;
  project: string;
  category: string;
  stage: "Ready" | "Needs review" | "Draft";
  members: number;
  assigned: boolean;
  sdgTags?: string[];
  memberDetails?: TeamMemberDetail[];
  summary?: string;
}

export interface MentorChangeRequest {
  id: string;
  team: string;
  requester: string;
  requesterRole: string;
  currentMentor: string;
  requestedMentor: string;
  reason: string;
  status: "Pending" | "Approved" | "Declined";
  created: string;
  decidedBy: string;
  decidedAt: string;
}

export interface Pitch {
  id: string;
  date: string;
  time: string;
  team: string;
  room: string;
  panel: string;
  status: "Published" | "Draft";
}

export interface Clarification {
  id: string;
  team: string;
  subject: string;
  message: string;
  status: "Open" | "Answered";
  created: string;
  reply: string;
}

export interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  time: string;
  unread: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  time: string;
}

export interface RubricOptionItem {
  id: string;
  name: string;
  max: number;
  options: Record<string, number>;
  sectionId?: string;
  groupId?: string;
}

export interface RubricGroup {
  id: string;
  title: string;
  max: number;
  description: string;
  items: RubricOptionItem[];
}

export interface RubricSection {
  id: string;
  title: string;
  max: number;
  groups: RubricGroup[];
}

export interface HackathonStage {
  id: string;
  label: string;
  description: string;
  date: string;
  status: "Complete" | "Active" | "Upcoming";
}

export interface EvaluationTemplateMeta {
  id: string;
  name: string;
  stage: string;
  format: string;
  version: string;
  status: string;
  updated: string;
  source: string;
  description: string;
  fileName?: string;
}

export const roleNames: Record<string, string> = {
  student: "Student",
  teacher: "Teacher / Mentor",
  evaluator: "Evaluator",
  admin: "Super Admin",
};

export const studentProfileDefaults: StudentProfile = {
  classLevel: "Not added",
  interests: "Not added",
  skills: "Not added",
  bio: "No student summary has been added yet.",
  contributions: "No project contribution has been added yet.",
  helpNeeded: "No support request added.",
};

export const INITIAL_USERS: User[] = [
  {
    id: "u1",
    name: "Aline Mukamana",
    email: "aline.mukamana@rca.ac.rw",
    role: "student",
    team: "Team Akagera",
    extra: [],
    profile: {
      classLevel: "Year 3",
      interests: "Accessibility, product design and education",
      skills: "Figma, JavaScript, user research",
      bio: "Student innovator focused on making campus services easier to access.",
      contributions: "Led user interviews and redesigned the onboarding flow for the campus access prototype.",
      helpNeeded: "Mentor feedback on user testing and final presentation.",
    },
  },
  { id: "u2", name: "Eric Niyonzima", email: "eric.niyonzima@rca.ac.rw", role: "teacher", team: "3 assigned teams", extra: [] },
  {
    id: "u3",
    name: "Diane Uwase",
    email: "diane.uwase@rca.ac.rw",
    role: "teacher",
    team: "2 assigned teams",
    extra: ["evaluations.assigned.view", "scoring.view", "scoring.submit", "results.view", "evaluation_team.view"],
  },
  { id: "u4", name: "Samuel Karemera", email: "samuel.karemera@external.org", role: "evaluator", team: "4 evaluations", extra: [] },
  { id: "u5", name: "Paola Admin", email: "admin@rcahackathon.rw", role: "admin", team: "System wide", extra: [] },
  {
    id: "u6",
    name: "Kevin Habimana",
    email: "kevin.habimana@rca.ac.rw",
    role: "student",
    team: "Team Virunga",
    extra: [],
    profile: {
      classLevel: "Year 2",
      interests: "Artificial intelligence, agriculture and climate",
      skills: "Python, machine learning, embedded systems",
      bio: "Builds practical tools that help communities make better environmental decisions.",
      contributions: "Built the first waste-image classifier and tested it with sample campus data.",
      helpNeeded: "Support with model evaluation and deployment planning.",
    },
  },
  { id: "u7", name: "Grace Ingabire", email: "grace.ingabire@rca.ac.rw", role: "teacher", team: "4 assigned teams", extra: ["scoring.view"] },
  { id: "u8", name: "Jean Claude Munezero", email: "jc.munezero@external.org", role: "evaluator", team: "3 evaluations", extra: [] },
  {
    id: "u9",
    name: "Nadine Uwera",
    email: "nadine.uwera@rca.ac.rw",
    role: "student",
    team: "Team Nyungwe",
    extra: [],
    profile: {
      classLevel: "Year 3",
      interests: "Learning technology, writing and community building",
      skills: "React, content design, project coordination",
      bio: "Interested in building inclusive learning experiences for Rwandan students.",
      contributions: "Coordinated student testing sessions and wrote the LearnLink content structure.",
      helpNeeded: "Guidance on project scope and pilot partnerships.",
    },
  },
  {
    id: "u10",
    name: "Yves Nkurunziza",
    email: "yves.nkurunziza@rca.ac.rw",
    role: "student",
    team: "Team Kivu",
    extra: [],
    profile: {
      classLevel: "Year 1",
      interests: "Internet of Things, water systems and robotics",
      skills: "C++, Arduino, electronics",
      bio: "Early-stage maker exploring sensors and real-world environmental problems.",
      contributions: "Assembled the water sensor prototype and documented the first field readings.",
      helpNeeded: "Help selecting reliable sensors for the prototype.",
    },
  },
  { id: "u11", name: "Alice Umutesi", email: "alice.umutesi@rca.ac.rw", role: "teacher", team: "2 assigned teams", extra: [] },
  { id: "u12", name: "Patrick Mugisha", email: "patrick.mugisha@external.org", role: "evaluator", team: "5 evaluations", extra: [] },
];

export const INITIAL_TEAMS: Team[] = [
  { id: "T-001", name: "Team Akagera", lead: "Aline Mukamana", mentor: "Eric Niyonzima", project: "Smart Campus Access", category: "Software", stage: "Ready", members: 5, assigned: true },
  { id: "T-002", name: "Team Virunga", lead: "Kevin Habimana", mentor: "Grace Ingabire", project: "EcoSort AI", category: "AI / Embedded", stage: "Ready", members: 4, assigned: true },
  { id: "T-003", name: "Team Nyungwe", lead: "Nadine Uwera", mentor: "Alice Umutesi", project: "LearnLink", category: "Education", stage: "Needs review", members: 5, assigned: false },
  { id: "T-004", name: "Team Kivu", lead: "Yves Nkurunziza", mentor: "Eric Niyonzima", project: "LakeGuard", category: "IoT", stage: "Ready", members: 4, assigned: true },
  { id: "T-005", name: "Team Imboni", lead: "Claudine Musabyimana", mentor: "Grace Ingabire", project: "MediQueue", category: "HealthTech", stage: "Ready", members: 5, assigned: false },
  { id: "T-006", name: "Team Umurava", lead: "Fabrice Iradukunda", mentor: "Alice Umutesi", project: "FarmSight", category: "AgriTech", stage: "Draft", members: 4, assigned: true },
  { id: "T-007", name: "Team Intore", lead: "Bella Ishimwe", mentor: "Eric Niyonzima", project: "SafeRoute", category: "Mobility", stage: "Ready", members: 5, assigned: false },
  { id: "T-008", name: "Team Ihuriro", lead: "Olivier Mutabazi", mentor: "Grace Ingabire", project: "SkillBridge", category: "Education", stage: "Ready", members: 4, assigned: false },
  { id: "T-009", name: "Team Muhazi", lead: "Chantal Uwimana", mentor: "Alice Umutesi", project: "WaterPulse", category: "Climate", stage: "Needs review", members: 5, assigned: true },
  { id: "T-010", name: "Team Umucyo", lead: "Didier Hakizimana", mentor: "Eric Niyonzima", project: "CampusPay", category: "FinTech", stage: "Ready", members: 4, assigned: false },
  { id: "T-011", name: "Team Rugezi", lead: "Mireille Irakoze", mentor: "Grace Ingabire", project: "Wetland Watch", category: "Climate", stage: "Draft", members: 5, assigned: false },
  { id: "T-012", name: "Team Isaro", lead: "Christian Nsengimana", mentor: "Alice Umutesi", project: "CareConnect", category: "HealthTech", stage: "Ready", members: 4, assigned: false },
];

export const INITIAL_MENTOR_REQUESTS: MentorChangeRequest[] = [
  {
    id: "MR-001",
    team: "Team Nyungwe",
    requester: "Alice Umutesi",
    requesterRole: "Teacher / Mentor",
    currentMentor: "Alice Umutesi",
    requestedMentor: "Eric Niyonzima",
    reason: "Requesting a frontend review specialist before the next prototype checkpoint.",
    status: "Pending",
    created: "Aug 14, 2026",
    decidedBy: "",
    decidedAt: "",
  },
];

export const INITIAL_PITCHES: Pitch[] = [
  { id: "P-01", date: "2026-08-18", time: "09:00", team: "Team Akagera", room: "Innovation Lab A", panel: "Panel 1", status: "Published" },
  { id: "P-02", date: "2026-08-18", time: "09:20", team: "Team Virunga", room: "Innovation Lab A", panel: "Panel 1", status: "Published" },
  { id: "P-03", date: "2026-08-18", time: "09:40", team: "Team Kivu", room: "Innovation Lab A", panel: "Panel 1", status: "Published" },
  { id: "P-04", date: "2026-08-18", time: "10:20", team: "Team Imboni", room: "Innovation Lab B", panel: "Panel 2", status: "Published" },
  { id: "P-05", date: "2026-08-18", time: "10:40", team: "Team Umurava", room: "Innovation Lab B", panel: "Panel 2", status: "Draft" },
  { id: "P-06", date: "2026-08-18", time: "11:00", team: "Team Intore", room: "Innovation Lab B", panel: "Panel 2", status: "Published" },
  { id: "P-07", date: "2026-08-19", time: "09:00", team: "Team Ihuriro", room: "Innovation Lab A", panel: "Panel 3", status: "Published" },
  { id: "P-08", date: "2026-08-19", time: "09:20", team: "Team Muhazi", room: "Innovation Lab A", panel: "Panel 3", status: "Draft" },
  { id: "P-09", date: "2026-08-19", time: "09:40", team: "Team Umucyo", room: "Innovation Lab A", panel: "Panel 3", status: "Published" },
  { id: "P-10", date: "2026-08-19", time: "10:20", team: "Team Rugezi", room: "Innovation Lab B", panel: "Panel 4", status: "Draft" },
];

export const INITIAL_CLARIFICATIONS: Clarification[] = [
  { id: "C-001", team: "Team Akagera", subject: "Pitch deck submission format", message: "Can we submit a PDF export in addition to the Figma deck?", status: "Answered", created: "Aug 12, 2026", reply: "Yes. Submit the PDF export as the final version and keep the Figma link accessible." },
  { id: "C-002", team: "Team Virunga", subject: "Prototype demo duration", message: "Does the seven-minute pitch include the live prototype demonstration?", status: "Open", created: "Aug 12, 2026", reply: "" },
  { id: "C-003", team: "Team Kivu", subject: "Evaluator questions", message: "How much time is reserved for evaluator questions after the pitch?", status: "Answered", created: "Aug 11, 2026", reply: "Three minutes are reserved for panel questions after the main presentation." },
  { id: "C-004", team: "Team Umurava", subject: "Team member availability", message: "One member may be absent on pitch day. Can the remaining members present?", status: "Open", created: "Aug 11, 2026", reply: "" },
  { id: "C-005", team: "Team Muhazi", subject: "Updated prototype evidence", message: "Can we upload an updated prototype video before final scoring?", status: "Open", created: "Aug 10, 2026", reply: "" },
  { id: "C-006", team: "Team Intore", subject: "Room equipment", message: "Will the pitch rooms have HDMI adapters and stable internet?", status: "Answered", created: "Aug 10, 2026", reply: "HDMI adapters will be provided. Teams should keep an offline backup of the demo." },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  { id: "A-001", title: "Pitch schedule updated", body: "Two team slots were adjusted for the afternoon session.", time: "10 min ago" },
  { id: "A-002", title: "Evaluation briefing", body: "All mentors and evaluators should be in the Main Hall by 1:15 PM.", time: "1 hr ago" },
  { id: "A-003", title: "Submission window closed", body: "Team registration edits are now locked for the current round.", time: "Yesterday" },
];

export const EVALUATION_TEMPLATE: RubricSection[] = [
  {
    id: "excellence",
    title: "(1) Excellence in work",
    max: 60,
    groups: [
      {
        id: "creativity",
        title: "Creativity",
        max: 20,
        description: "Originality, Uniqueness, Innovativeness, and Integration of Latest Technology",
        items: [
          { id: "originality", name: "Originality", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "uniqueness", name: "Uniqueness", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "innovativeness", name: "Innovativeness", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "latest-tech", name: "Integration of Latest Technologies", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
        ],
      },
      {
        id: "convenience",
        title: "Convenience of Use",
        max: 20,
        description: "Completeness, User-friendliness, Ready-to-be-used, Interoperability",
        items: [
          { id: "completeness", name: "Completeness", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "user-friendly", name: "User-friendliness", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "ready-use", name: "Ready-to-be-used", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "interoperability", name: "Interoperability/Compatibility", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
        ],
      },
      {
        id: "versatility",
        title: "Versatility",
        max: 20,
        description: "Real-world applicability, feasibility, community impact, and alignment with SDGs",
        items: [
          { id: "real-world", name: "Applicability in Real-World Circumstances", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "feasibility", name: "Feasibility of Presented Solution against the Problems", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "community-impact", name: "Positivity of the Impact on Community", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
          { id: "sdg", name: "Alignment with Sustainable Development Goals (SDGs)", max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
        ],
      },
    ],
  },
  {
    id: "execution",
    title: "(2) Establishment of execution plan and contribution level of members within their team",
    max: 20,
    groups: [
      {
        id: "execution-team",
        title: "Execution Plan & Team Contribution",
        max: 20,
        description: "Assess the execution plan and the visible contribution made by each team member.",
        items: [
          { id: "execution-plan", name: "Assessment of Execution Plan", max: 10, options: { A: 10, B: 9, C: 8, D: 7, E: 6 } },
          { id: "team-contribution", name: "The Contribution Level of Each Team Member", max: 10, options: { A: 10, B: 9, C: 8, D: 7, E: 6 } },
        ],
      },
    ],
  },
  {
    id: "presentation",
    title: "(3) Presentation of work",
    max: 20,
    groups: [
      {
        id: "presentation-work",
        title: "Presentation & Exhibition",
        max: 20,
        description: "Evaluate the presentation methodology and how clearly the project mechanism is exhibited.",
        items: [
          { id: "presentation-content", name: "Contents and Methodology of Presentation", max: 5, options: { A: 5, B: 4, C: 3, D: 2, E: 1 } },
          { id: "exhibition", name: "Exhibition", max: 15, options: { A: 15, B: 14, C: 13, D: 12, E: 11 } },
        ],
      },
    ],
  },
];

export const INITIAL_SCORES: Record<string, { total: number | null; status: "Submitted" | "Pending" | "Draft" }> = {
  "Team Akagera": { total: 86, status: "Submitted" },
  "Team Virunga": { total: 91, status: "Submitted" },
  "Team Kivu": { total: 78, status: "Submitted" },
  "Team Imboni": { total: null, status: "Pending" },
  "Team Umurava": { total: null, status: "Pending" },
  "Team Intore": { total: 84, status: "Submitted" },
  "Team Ihuriro": { total: null, status: "Pending" },
  "Team Muhazi": { total: null, status: "Pending" },
};

export const INITIAL_STAGES: HackathonStage[] = [
  { id: "ideation", label: "Ideation", description: "Problem discovery, research and the first project concept.", date: "Aug 01 – Aug 05, 2026", status: "Complete" },
  { id: "firstPrototype", label: "First Prototype", description: "Build the first usable version and validate the core idea.", date: "Aug 06 – Aug 10, 2026", status: "Complete" },
  { id: "secondPrototype", label: "Second Prototype", description: "Improve the solution with user feedback and prepare the pitch.", date: "Aug 11 – Aug 17, 2026", status: "Active" },
  { id: "finalAwarding", label: "Final Awarding", description: "Final presentations, evaluation, ranking and award announcements.", date: "Aug 18 – Aug 20, 2026", status: "Upcoming" },
];

export const INITIAL_EVALUATION_TEMPLATES: EvaluationTemplateMeta[] = [
  { id: "template-ideation-prototype", name: "Ideation to First Prototype Evaluation", stage: "Ideation → First Prototype", format: "Excel workbook", version: "v1.0", status: "Active", updated: "Aug 01, 2026", source: "RCA evaluation team", description: "Problem definition, user research, originality, feasibility and first prototype readiness." },
  { id: "template-second-prototype", name: "Second Prototype Review Template", stage: "Second Prototype", format: "Excel workbook", version: "v1.0", status: "Active", updated: "Aug 11, 2026", source: "RCA evaluation team", description: "Iteration quality, user feedback, technical progress, team contribution and pitch readiness." },
  { id: "template-final-awarding", name: "Final Awarding Evaluation Template", stage: "Final Awarding", format: "Excel workbook", version: "v1.0", status: "Active", updated: "Aug 18, 2026", source: "RCA evaluation team", description: "Final rubric for excellence, execution, contribution, presentation and exhibition." },
];

export const BASE_ROLE_PERMISSIONS: Record<string, string[]> = {
  student: [
    "dashboard.view", "team_registration.manage", "my_team.view", "mentor_info.view",
    "pitch_schedule.view", "handoff.view", "messages.view", "messages.send",
    "support.view", "support.create", "results.view", "certificate.view", "student_profile.view", "student_profile.edit",
  ],
  teacher: [
    "dashboard.view", "teams.assigned.view", "pitch_schedule.view",
    "messages.view", "messages.send",
    "support.view", "support.create", "support.reply", "announcements.view", "mentor_assignment.request",
  ],
  evaluator: [
    "dashboard.view", "pitch_schedule.view", "evaluations.assigned.view",
    "scoring.view", "scoring.submit", "messages.view", "messages.send",
    "support.view", "support.create", "announcements.view", "results.view",
  ],
  admin: [
    "dashboard.view", "teams.view", "teams.manage", "users.manage", "roles.manage",
    "event_setup.manage", "announcements.view", "announcements.manage",
    "pitch_schedule.view", "pitch_schedule.create", "pitch_schedule.edit", "pitch_schedule.publish", "pitch_schedule.configure",
    "scoring.view", "scoring.submit", "scoring_setup.manage", "evaluation_templates.manage", "mentor_assignment.manage",
    "mentor_assignment.approve",
    "evaluation_team.view", "evaluations.assigned.view",
    "messages.view", "messages.send", "support.view", "support.create", "support.reply",
    "results.view", "results.publish", "reports.view", "reports.export", "hackathon_history.view", "stages.manage",
    "student_profile.view", "student_profile.edit", "settings.manage", "audit.view",
  ],
};

export const PERMISSION_CATALOG = [
  {
    group: "General",
    items: [
      { key: "dashboard.view", label: "View dashboard", description: "Open the personal dashboard and summary panels." },
    ],
  },
  {
    group: "Student workspace",
    items: [
      { key: "team_registration.manage", label: "Team registration", description: "Create and update the student team registration." },
      { key: "my_team.view", label: "View my team", description: "Open the student team profile and members." },
      { key: "student_profile.view", label: "View student profile", description: "Open a student resume with class, interests, skills and project contributions." },
      { key: "student_profile.edit", label: "Edit student profile", description: "Allow a student to maintain their own profile and resume details." },
      { key: "mentor_info.view", label: "View mentor information", description: "See the mentor assigned to the team." },
      { key: "handoff.view", label: "View handoff feed", description: "Follow live pitch handoff updates." },
      { key: "certificate.view", label: "View certificate", description: "Open the participation certificate when available." },
    ],
  },
  {
    group: "Teams",
    items: [
      { key: "teams.view", label: "View all teams", description: "Browse all registered hackathon teams." },
      { key: "teams.assigned.view", label: "View assigned teams", description: "See teams assigned to a mentor." },
      { key: "teams.manage", label: "Manage teams", description: "Create and update team records." },
    ],
  },
  {
    group: "Pitch schedule",
    items: [
      { key: "pitch_schedule.view", label: "View schedule", description: "See pitch dates, rooms and time slots." },
      { key: "pitch_schedule.create", label: "Create schedule slots", description: "Add a team to the pitch schedule." },
      { key: "pitch_schedule.edit", label: "Edit schedule", description: "Change dates, rooms and assigned slots." },
      { key: "pitch_schedule.configure", label: "Configure automatic scheduling", description: "Prepare and confirm automatic schedule previews." },
      { key: "pitch_schedule.publish", label: "Publish schedule", description: "Publish final pitch schedules." },
    ],
  },
  {
    group: "Communication & support",
    items: [
      { key: "messages.view", label: "View messages", description: "Open direct and system conversations available to the account." },
      { key: "messages.send", label: "Send messages", description: "Send direct messages to permitted users and teams." },
      { key: "support.view", label: "View support", description: "Open the shared hackathon support queue and responses." },
      { key: "support.create", label: "Create support request", description: "Ask a question without requiring a mentor relationship." },
      { key: "support.reply", label: "Reply to support requests", description: "Respond to questions in the shared support queue." },
    ],
  },
  {
    group: "Announcements",
    items: [
      { key: "announcements.view", label: "View announcements", description: "Read hackathon announcements." },
      { key: "announcements.manage", label: "Manage announcements", description: "Create, edit and publish announcements." },
    ],
  },
  {
    group: "Evaluation",
    items: [
      { key: "evaluation_team.view", label: "View evaluation team", description: "See evaluators and panel assignments." },
      { key: "evaluations.assigned.view", label: "View assigned evaluations", description: "See teams assigned for evaluation." },
      { key: "scoring.view", label: "View scoring", description: "Open the scoring workspace." },
      { key: "scoring.submit", label: "Submit scores", description: "Enter and submit evaluation scores." },
      { key: "results.view", label: "View results", description: "View ranking and published outcomes." },
      { key: "results.publish", label: "Publish results", description: "Publish or update official results." },
    ],
  },
  {
    group: "Reports & history",
    items: [
      { key: "reports.view", label: "View reports", description: "Open administrator reports for participation, stages and ranked teams." },
      { key: "reports.export", label: "Export reports", description: "Download a report summary for the current hackathon cycle." },
      { key: "hackathon_history.view", label: "View past hackathons", description: "Review previous hackathon cycles, winners and archived rankings." },
      { key: "stages.manage", label: "Manage hackathon stages", description: "Maintain the ideation, prototype and final awarding stages." },
    ],
  },
  {
    group: "Administration",
    items: [
      { key: "users.manage", label: "User management", description: "View, update and manage user accounts." },
      { key: "roles.manage", label: "Manage roles & permissions", description: "Grant and revoke granular user permissions." },
      { key: "event_setup.manage", label: "Event setup", description: "Configure hackathon dates, venues and participation windows." },
      { key: "scoring_setup.manage", label: "Scoring setup", description: "Configure evaluation criteria and weights." },
      { key: "evaluation_templates.manage", label: "Evaluation template library", description: "Upload, review and activate stage-specific Excel or CSV evaluation templates." },
      { key: "mentor_assignment.request", label: "Request mentor change", description: "Allow a teacher or mentor to request a different mentor for an assigned team." },
      { key: "mentor_assignment.approve", label: "Approve mentor changes", description: "Review mentor-change reasons and approve or decline reassignment requests." },
      { key: "mentor_assignment.manage", label: "Mentor assignment", description: "Assign and reassign mentors to teams." },
      { key: "settings.manage", label: "Settings", description: "Manage portal-level settings." },
      { key: "audit.view", label: "Audit log", description: "Review administrative and permission activity." },
    ],
  },
];

export const NAV_META: Record<string, { label: string; icon: string; subtitle: string }> = {
  dashboard: { label: "Dashboard", icon: "home", subtitle: "Hackathon workspace overview" },
  teamRegistration: { label: "Team Registration", icon: "team", subtitle: "Register your student-led project team" },
  myTeam: { label: "My Team", icon: "user", subtitle: "Team members, project details and readiness" },
  mentorInfo: { label: "Mentor Info", icon: "user", subtitle: "Your assigned mentor and contact details" },
  teams: { label: "Team Management", icon: "team", subtitle: "View and manage registered hackathon teams" },
  submittedTeams: { label: "Submitted Teams", icon: "check", subtitle: "Review submitted hackathon teams" },
  assignedTeams: { label: "My Teams", icon: "team", subtitle: "Teams assigned to your mentorship workspace" },
  schedule: { label: "Pitch Schedule", icon: "calendar", subtitle: "Pitch slots, rooms and presentation order" },
  handoff: { label: "Handoff Feed", icon: "file", subtitle: "Live presentation handoff and team readiness" },
  assignedEvaluations: { label: "Assigned Evaluations", icon: "score", subtitle: "Teams assigned to your evaluation panel" },
  scoring: { label: "Evaluate Teams", icon: "score", subtitle: "Score the teams available to your evaluation role" },
  messages: { label: "Messages", icon: "message", subtitle: "Direct and role-based hackathon communication" },
  support: { label: "Support", icon: "help", subtitle: "Ask questions or respond through the shared support queue" },
  projectMaterials: { label: "Project Materials", icon: "folder", subtitle: "Request materials and supplies for your project" },
  announcements: { label: "Announcements", icon: "bell", subtitle: "Important hackathon updates and notices" },
  evaluationTeam: { label: "Evaluation Team", icon: "users", subtitle: "Evaluation panel members and assignments" },
  results: { label: "Results", icon: "trophy", subtitle: "Ranking and published evaluation outcomes" },
  certificate: { label: "Certificate", icon: "file", subtitle: "Access your participation certificate when available" },
  userManagement: { label: "User Management", icon: "users", subtitle: "Manage system users and account access" },
  studentProfiles: { label: "Student Profiles", icon: "users", subtitle: "Review student resumes, interests and support needs" },
  roles: { label: "Roles & Permissions", icon: "shield", subtitle: "Manage role access and granular user permissions" },
  eventSetup: { label: "Event Setup", icon: "calendar", subtitle: "Configure hackathon dates, venue and participation windows" },
  scoringSetup: { label: "Scoring Setup", icon: "sliders", subtitle: "Build and manage the evaluation scoring template" },
  mentorAssignment: { label: "Mentor Assignment", icon: "link", subtitle: "Assign teachers and mentors to registered teams" },
  settings: { label: "Settings", icon: "settings", subtitle: "Portal configuration and notification preferences" },
  audit: { label: "Audit Log", icon: "audit", subtitle: "Administrative and permission activity history" },
  reports: { label: "Reports", icon: "file", subtitle: "Participation, stage progress and ranking reports" },
  hackathonHistory: { label: "Past Hackathons", icon: "calendar", subtitle: "Review previous hackathon cycles and winners" },
  studentProfile: { label: "My Student Profile", icon: "user", subtitle: "Maintain your student resume and support details" },
  profile: { label: "My Profile", icon: "user", subtitle: "Account details, portal role and access summary" },
};

export const NAVIGATION_REGISTRY = [
  { id: "dashboard", permission: "dashboard.view" },
  { id: "teamRegistration", permission: "team_registration.manage" },
  { id: "myTeam", permission: "my_team.view" },
  { id: "studentProfile", permission: "student_profile.view" },
  { id: "mentorInfo", permission: "mentor_info.view" },
  { id: "teams", permission: "teams.view" },
  { id: "submittedTeams", permission: "teams.view" },
  { id: "assignedTeams", permission: "teams.assigned.view" },
  { id: "schedule", permission: "pitch_schedule.view" },
  { id: "handoff", permission: "handoff.view" },
  { id: "assignedEvaluations", permission: "evaluations.assigned.view" },
  { id: "scoring", permission: "scoring.view" },
  { id: "messages", permission: "messages.view" },
  { id: "support", permission: "support.view" },
  { id: "projectMaterials", permission: "support.view" },
  { id: "announcements", permission: "announcements.view" },
  { id: "evaluationTeam", permission: "evaluation_team.view" },
  { id: "results", permission: "results.view" },
  { id: "certificate", permission: "certificate.view" },
  { id: "userManagement", permission: "users.manage" },
  { id: "roles", permission: "roles.manage" },
  { id: "eventSetup", permission: "event_setup.manage" },
  { id: "scoringSetup", permission: "scoring_setup.manage" },
  { id: "mentorAssignment", permission: "mentor_assignment.manage" },
  { id: "settings", permission: "settings.manage" },
  { id: "audit", permission: "audit.view" },
  { id: "studentProfiles", permission: "student_profile.view" },
  { id: "reports", permission: "reports.view" },
  { id: "hackathonHistory", permission: "hackathon_history.view" },
];

export const ROLE_NAV_ORDER: Record<string, string[]> = {
  teacher: ["dashboard", "assignedTeams", "schedule", "scoring", "messages", "support", "announcements", "results", "evaluationTeam", "assignedEvaluations"],
  student: ["dashboard", "teamRegistration", "myTeam", "projectMaterials", "studentProfile", "mentorInfo", "schedule", "handoff", "messages", "support", "results", "certificate", "announcements"],
  evaluator: ["dashboard", "schedule", "scoring", "assignedEvaluations", "messages", "support", "announcements", "results", "evaluationTeam"],
  admin: ["dashboard", "userManagement", "studentProfiles", "roles", "teams", "submittedTeams", "eventSetup", "schedule", "mentorAssignment", "announcements", "messages", "support", "evaluationTeam", "scoringSetup", "scoring", "results", "reports", "hackathonHistory", "settings", "audit"],
};

export const ADMIN_NAV_GROUPS = [
  { id: "people", label: "People & Access", icon: "users", ids: ["userManagement", "studentProfiles", "roles"] },
  { id: "hackathon", label: "Hackathon Management", icon: "calendar", ids: ["teams", "submittedTeams", "eventSetup", "schedule", "mentorAssignment", "hackathonHistory"] },
  { id: "communication", label: "Communication", icon: "message", ids: ["announcements", "messages", "support"] },
  { id: "evaluation", label: "Evaluation & Results", icon: "score", ids: ["evaluationTeam", "scoringSetup", "scoring", "results"] },
  { id: "reports", label: "Reports", icon: "file", ids: ["reports"] },
  { id: "system", label: "System", icon: "settings", ids: ["settings", "audit"] },
];

export const ROLE_NAV_GROUPS: Record<string, { id: string; label: string; icon: string; ids: string[] }[]> = {
  student: [
    { id: "studentTeam", label: "Team Workspace", icon: "team", ids: ["teamRegistration", "myTeam", "projectMaterials", "studentProfile", "mentorInfo"] },
    { id: "studentPitch", label: "Pitch & Handoff", icon: "calendar", ids: ["schedule", "handoff"] },
    { id: "studentComms", label: "Communication", icon: "message", ids: ["messages", "support", "announcements"] },
    { id: "studentOutcome", label: "Results & Certificate", icon: "trophy", ids: ["results", "certificate"] },
  ],
  teacher: [
    { id: "teacherTeams", label: "Teams & Pitch", icon: "team", ids: ["assignedTeams", "schedule"] },
    { id: "teacherEval", label: "Evaluation", icon: "score", ids: ["assignedEvaluations", "scoring", "evaluationTeam", "results"] },
    { id: "teacherComms", label: "Communication", icon: "message", ids: ["messages", "support", "announcements"] },
  ],
  evaluator: [
    { id: "evaluatorEval", label: "Evaluation", icon: "score", ids: ["assignedEvaluations", "scoring", "evaluationTeam", "results"] },
    { id: "evaluatorComms", label: "Communication", icon: "message", ids: ["messages", "support", "announcements"] },
  ],
};
