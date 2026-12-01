/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

export function mountPrototypePortal() {
      const svgPaths = {
        user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/>',
        bot: '<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 3v4M8 12h.01M16 12h.01M8 16h8"/>',
        dashboard: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
        home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
        team: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M2 21v-2a6 6 0 0 1 12 0v2M14 21v-2a5 5 0 0 1 8-4"/>',
        calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
        message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>',
        score: '<path d="M12 2l3.1 6.3L22 9.3l-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z"/>',
        trophy: '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0zM7 6H4a2 2 0 0 0 2 4M17 6h3a2 2 0 0 1-2 4"/>',
        shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M9 12l2 2 4-4"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
        bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
        menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/>',
        edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
        send: '<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4z"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        filter: '<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
        download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
        upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 20h14"/>',
        x: '<path d="M18 6 6 18M6 6l12 12"/>',
        arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
        save: '<path d="M5 3h12l2 2v16H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
        lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
        info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
        file: '<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v6h6"/>',
        external: '<path d="M14 3h7v7M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
        settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9v-.1A1.7 1.7 0 0 0 7.9 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 3.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2V9h.1A1.7 1.7 0 0 0 3.6 7.9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 8 3.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2H14v.1A1.7 1.7 0 0 0 15.1 3.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 8c.18.4.55.75 1 .96.34.16.72.24 1.1.24H22V14h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
        audit: '<path d="M3 3v5h5"/><path d="M3.5 8A9 9 0 1 1 6 18.5"/><path d="M12 7v5l3 2"/>',
        sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>',
        help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 1 1 5.7 1.3c-.8 1-2.8 1.4-2.8 3.2"/><path d="M12 17h.01"/>',
        paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
        moreHorizontal: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
        inbox: '<path d="M4 4h16l2 10v6H2v-6z"/><path d="M2 14h5l2 3h6l2-3h5"/>',
        link: '<path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11.2 4.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-2.8 2.8a5 5 0 0 0 7.1 7.1l1.6-1.6"/>',
        trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 15H6L5 6"/><path d="M10 11v6M14 11v6"/>',
        phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
        award: '<circle cx="12" cy="8" r="5"/><path d="M8.5 12 7 22l5-3 5 3-1.5-10"/>',
        logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>'
      };
  
      const icon = (name, cls = '') => {
        const map = {
          dashboard: 'home',
          team: 'users',
          users: 'users',
          user: 'user',
          home: 'home',
          message: 'comments',
          score: 'star',
          check: 'check-circle',
          clock: 'clock',
          calendar: 'calendar-alt',
          trophy: 'trophy',
          shield: 'shield-alt',
          search: 'search',
          bell: 'bell',
          menu: 'bars',
          plus: 'plus',
          eye: 'eye',
          edit: 'pen',
          send: 'paper-plane',
          filter: 'filter',
          download: 'download',
          upload: 'upload',
          x: 'times',
          arrowRight: 'arrow-right',
          more: 'ellipsis-h',
          moreHorizontal: 'ellipsis-h',
          save: 'save',
          lock: 'lock',
          info: 'info-circle',
          file: 'file-alt',
          external: 'external-link-alt',
          settings: 'cog',
          audit: 'history',
          sliders: 'sliders-h',
          help: 'question-circle',
          paperclip: 'paperclip',
          inbox: 'inbox',
          link: 'link',
          trash: 'trash',
          phone: 'phone',
          mail: 'envelope',
          award: 'award',
          logout: 'sign-out-alt',
          bot: 'robot'
        };
        if (svgPaths[name]) {
          return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgPaths[name]}</svg>`;
        }
        const iconName = map[name] || name;
        return `<i class="las la-${iconName}${cls ? ' ' + cls : ''}"></i>`;
      };
      const avatarIcon = () => icon('user');
  
      const permissionCatalog = [
        {
          group: 'General', items: [
            { key: 'dashboard.view', label: 'View dashboard', description: 'Open the personal dashboard and summary panels.' }
          ]
        },
        {
          group: 'Student workspace', items: [
            { key: 'team_registration.manage', label: 'Team registration', description: 'Create and update the student team registration.' },
            { key: 'my_team.view', label: 'View my team', description: 'Open the student team profile and members.' },
            { key: 'student_profile.view', label: 'View student profile', description: 'Open a student resume with class, interests, skills and project contributions.' },
            { key: 'student_profile.edit', label: 'Edit student profile', description: 'Allow a student to maintain their own profile and resume details.' },
            { key: 'mentor_info.view', label: 'View mentor information', description: 'See the mentor assigned to the team.' },
            { key: 'handoff.view', label: 'View handoff feed', description: 'Follow live pitch handoff updates.' },
            { key: 'certificate.view', label: 'View certificate', description: 'Open the participation certificate when available.' }
          ]
        },
        {
          group: 'Teams', items: [
            { key: 'teams.view', label: 'View all teams', description: 'Browse all registered hackathon teams.' },
            { key: 'teams.assigned.view', label: 'View assigned teams', description: 'See teams assigned to a mentor.' },
            { key: 'teams.manage', label: 'Manage teams', description: 'Create and update team records.' }
          ]
        },
        {
          group: 'Pitch schedule', items: [
            { key: 'pitch_schedule.view', label: 'View schedule', description: 'See pitch dates, rooms and time slots.' },
            { key: 'pitch_schedule.create', label: 'Create schedule slots', description: 'Add a team to the pitch schedule.' },
            { key: 'pitch_schedule.edit', label: 'Edit schedule', description: 'Change dates, rooms and assigned slots.' },
            { key: 'pitch_schedule.publish', label: 'Publish schedule', description: 'Publish final pitch schedules.' }
          ]
        },
        {
          group: 'Communication & support', items: [
            { key: 'messages.view', label: 'View messages', description: 'Open direct and system conversations available to the account.' },
            { key: 'messages.send', label: 'Send messages', description: 'Send direct messages to permitted users and teams.' },
            { key: 'support.view', label: 'View support', description: 'Open the shared hackathon support queue and responses.' },
            { key: 'support.create', label: 'Create support request', description: 'Ask a question without requiring a mentor relationship.' },
            { key: 'support.reply', label: 'Reply to support requests', description: 'Respond to questions in the shared support queue.' }
          ]
        },
        {
          group: 'Announcements', items: [
            { key: 'announcements.view', label: 'View announcements', description: 'Read hackathon announcements.' },
            { key: 'announcements.manage', label: 'Manage announcements', description: 'Create, edit and publish announcements.' }
          ]
        },
        {
          group: 'Evaluation', items: [
            { key: 'evaluation_team.view', label: 'View evaluation team', description: 'See evaluators and panel assignments.' },
            { key: 'evaluations.assigned.view', label: 'View assigned evaluations', description: 'See teams assigned for evaluation.' },
            { key: 'scoring.view', label: 'View scoring', description: 'Open the scoring workspace.' },
            { key: 'scoring.submit', label: 'Submit scores', description: 'Enter and submit evaluation scores.' },
            { key: 'results.view', label: 'View results', description: 'View ranking and published outcomes.' },
            { key: 'results.publish', label: 'Publish results', description: 'Publish or update official results.' }
          ]
        },
        {
          group: 'Reports & history', items: [
            { key: 'reports.view', label: 'View reports', description: 'Open administrator reports for participation, stages and ranked teams.' },
            { key: 'reports.export', label: 'Export reports', description: 'Download a report summary for the current hackathon cycle.' },
            { key: 'hackathon_history.view', label: 'View past hackathons', description: 'Review previous hackathon cycles, winners and archived rankings.' },
            { key: 'stages.manage', label: 'Manage hackathon stages', description: 'Maintain the ideation, prototype and final awarding stages.' }
          ]
        },
        {
          group: 'Administration', items: [
            { key: 'users.manage', label: 'User management', description: 'View, update and manage user accounts.' },
            { key: 'roles.manage', label: 'Manage roles & permissions', description: 'Grant and revoke granular user permissions.' },
            { key: 'event_setup.manage', label: 'Event setup', description: 'Configure hackathon dates, venues and participation windows.' },
            { key: 'scoring_setup.manage', label: 'Scoring setup', description: 'Configure evaluation criteria and weights.' },
            { key: 'evaluation_templates.manage', label: 'Evaluation template library', description: 'Upload, review and activate stage-specific Excel or CSV evaluation templates.' },
            { key: 'mentor_assignment.request', label: 'Request mentor change', description: 'Allow a teacher or mentor to request a different mentor for an assigned team.' },
            { key: 'mentor_assignment.approve', label: 'Approve mentor changes', description: 'Review mentor-change reasons and approve or decline reassignment requests.' },
            { key: 'mentor_assignment.manage', label: 'Mentor assignment', description: 'Assign and reassign mentors to teams.' },
            { key: 'settings.manage', label: 'Settings', description: 'Manage portal-level settings.' },
            { key: 'audit.view', label: 'Audit log', description: 'Review administrative and permission activity.' }
          ]
        }
      ];
  
      const baseRolePermissions = {
        student: [
          'dashboard.view', 'team_registration.manage', 'my_team.view', 'mentor_info.view',
          'pitch_schedule.view', 'handoff.view', 'messages.view', 'messages.send',
          'support.view', 'support.create', 'results.view', 'certificate.view', 'student_profile.view', 'student_profile.edit'
        ],
        teacher: [
          'dashboard.view', 'teams.assigned.view', 'pitch_schedule.view',
          'messages.view', 'messages.send',
          'support.view', 'support.create', 'support.reply', 'announcements.view', 'mentor_assignment.request'
        ],
        evaluator: [
          'dashboard.view', 'pitch_schedule.view', 'evaluations.assigned.view',
          'scoring.view', 'scoring.submit', 'messages.view', 'messages.send',
          'support.view', 'support.create', 'announcements.view', 'results.view'
        ],
        admin: [
          'dashboard.view', 'teams.view', 'teams.manage', 'users.manage', 'roles.manage',
          'event_setup.manage', 'announcements.view', 'announcements.manage',
          'pitch_schedule.view', 'pitch_schedule.create', 'pitch_schedule.edit', 'pitch_schedule.publish',
          'scoring.view', 'scoring.submit', 'scoring_setup.manage', 'evaluation_templates.manage', 'mentor_assignment.manage',
          'mentor_assignment.approve',
          'evaluation_team.view', 'evaluations.assigned.view',
          'messages.view', 'messages.send', 'support.view', 'support.create', 'support.reply',
          'results.view', 'results.publish', 'reports.view', 'reports.export', 'hackathon_history.view', 'stages.manage',
          'student_profile.view', 'student_profile.edit', 'settings.manage', 'audit.view'
        ]
      };
  
      const roleNames = {
        student: 'Student',
        teacher: 'Teacher / Mentor',
        evaluator: 'Evaluator',
        admin: 'Super Admin'
      };
  
      const users = [
        { id: 'u1', name: 'Aline Mukamana', email: 'aline.mukamana@rca.ac.rw', role: 'student', team: 'Team Akagera', extra: [], profile: { classLevel: 'Year 3', interests: 'Accessibility, product design and education', skills: 'Figma, JavaScript, user research', bio: 'Student innovator focused on making campus services easier to access.', contributions: 'Led user interviews and redesigned the onboarding flow for the campus access prototype.', helpNeeded: 'Mentor feedback on user testing and final presentation.' } },
        { id: 'u2', name: 'Eric Niyonzima', email: 'eric.niyonzima@rca.ac.rw', role: 'teacher', team: '3 assigned teams', extra: [] },
        { id: 'u3', name: 'Diane Uwase', email: 'diane.uwase@rca.ac.rw', role: 'teacher', team: '2 assigned teams', extra: ['evaluations.assigned.view', 'scoring.view', 'scoring.submit', 'results.view', 'evaluation_team.view'] },
        { id: 'u4', name: 'Samuel Karemera', email: 'samuel.karemera@external.org', role: 'evaluator', team: '4 evaluations', extra: [] },
        { id: 'u5', name: 'Paola Admin', email: 'admin@rcahackathon.rw', role: 'admin', team: 'System wide', extra: [] },
        { id: 'u6', name: 'Kevin Habimana', email: 'kevin.habimana@rca.ac.rw', role: 'student', team: 'Team Virunga', extra: [], profile: { classLevel: 'Year 2', interests: 'Artificial intelligence, agriculture and climate', skills: 'Python, machine learning, embedded systems', bio: 'Builds practical tools that help communities make better environmental decisions.', contributions: 'Built the first waste-image classifier and tested it with sample campus data.', helpNeeded: 'Support with model evaluation and deployment planning.' } },
        { id: 'u7', name: 'Grace Ingabire', email: 'grace.ingabire@rca.ac.rw', role: 'teacher', team: '4 assigned teams', extra: ['scoring.view'] },
        { id: 'u8', name: 'Jean Claude Munezero', email: 'jc.munezero@external.org', role: 'evaluator', team: '3 evaluations', extra: [] },
        { id: 'u9', name: 'Nadine Uwera', email: 'nadine.uwera@rca.ac.rw', role: 'student', team: 'Team Nyungwe', extra: [], profile: { classLevel: 'Year 3', interests: 'Learning technology, writing and community building', skills: 'React, content design, project coordination', bio: 'Interested in building inclusive learning experiences for Rwandan students.', contributions: 'Coordinated student testing sessions and wrote the LearnLink content structure.', helpNeeded: 'Guidance on project scope and pilot partnerships.' } },
        { id: 'u10', name: 'Yves Nkurunziza', email: 'yves.nkurunziza@rca.ac.rw', role: 'student', team: 'Team Kivu', extra: [], profile: { classLevel: 'Year 1', interests: 'Internet of Things, water systems and robotics', skills: 'C++, Arduino, electronics', bio: 'Early-stage maker exploring sensors and real-world environmental problems.', contributions: 'Assembled the water sensor prototype and documented the first field readings.', helpNeeded: 'Help selecting reliable sensors for the prototype.' } },
        { id: 'u11', name: 'Alice Umutesi', email: 'alice.umutesi@rca.ac.rw', role: 'teacher', team: '2 assigned teams', extra: [] },
        { id: 'u12', name: 'Patrick Mugisha', email: 'patrick.mugisha@external.org', role: 'evaluator', team: '5 evaluations', extra: [] }
      ];
  
      const teams = [
        { id: 'T-001', name: 'Team Akagera', lead: 'Aline Mukamana', mentor: 'Eric Niyonzima', project: 'Smart Campus Access', category: 'Software', stage: 'Ready', members: 5, assigned: true },
        { id: 'T-002', name: 'Team Virunga', lead: 'Kevin Habimana', mentor: 'Grace Ingabire', project: 'EcoSort AI', category: 'AI / Embedded', stage: 'Ready', members: 4, assigned: true },
        { id: 'T-003', name: 'Team Nyungwe', lead: 'Nadine Uwera', mentor: 'Alice Umutesi', project: 'LearnLink', category: 'Education', stage: 'Needs review', members: 5, assigned: false },
        { id: 'T-004', name: 'Team Kivu', lead: 'Yves Nkurunziza', mentor: 'Eric Niyonzima', project: 'LakeGuard', category: 'IoT', stage: 'Ready', members: 4, assigned: true },
        { id: 'T-005', name: 'Team Imboni', lead: 'Claudine Musabyimana', mentor: 'Grace Ingabire', project: 'MediQueue', category: 'HealthTech', stage: 'Ready', members: 5, assigned: false },
        { id: 'T-006', name: 'Team Umurava', lead: 'Fabrice Iradukunda', mentor: 'Alice Umutesi', project: 'FarmSight', category: 'AgriTech', stage: 'Draft', members: 4, assigned: true },
        { id: 'T-007', name: 'Team Intore', lead: 'Bella Ishimwe', mentor: 'Eric Niyonzima', project: 'SafeRoute', category: 'Mobility', stage: 'Ready', members: 5, assigned: false },
        { id: 'T-008', name: 'Team Ihuriro', lead: 'Olivier Mutabazi', mentor: 'Grace Ingabire', project: 'SkillBridge', category: 'Education', stage: 'Ready', members: 4, assigned: false },
        { id: 'T-009', name: 'Team Muhazi', lead: 'Chantal Uwimana', mentor: 'Alice Umutesi', project: 'WaterPulse', category: 'Climate', stage: 'Needs review', members: 5, assigned: true },
        { id: 'T-010', name: 'Team Umucyo', lead: 'Didier Hakizimana', mentor: 'Eric Niyonzima', project: 'CampusPay', category: 'FinTech', stage: 'Ready', members: 4, assigned: false },
        { id: 'T-011', name: 'Team Rugezi', lead: 'Mireille Irakoze', mentor: 'Grace Ingabire', project: 'Wetland Watch', category: 'Climate', stage: 'Draft', members: 5, assigned: false },
        { id: 'T-012', name: 'Team Isaro', lead: 'Christian Nsengimana', mentor: 'Alice Umutesi', project: 'CareConnect', category: 'HealthTech', stage: 'Ready', members: 4, assigned: false }
      ];
  
      const mentorChangeRequests = [
        { id: 'MR-001', team: 'Team Nyungwe', requester: 'Alice Umutesi', requesterRole: 'Teacher / Mentor', currentMentor: 'Alice Umutesi', requestedMentor: 'Eric Niyonzima', reason: 'Requesting a frontend review specialist before the next prototype checkpoint.', status: 'Pending', created: 'Aug 14, 2026', decidedBy: '', decidedAt: '' }
      ];
  
      let pitches = [
        { id: 'P-01', date: '2026-08-18', time: '09:00', team: 'Team Akagera', room: 'Innovation Lab A', panel: 'Panel 1', status: 'Published' },
        { id: 'P-02', date: '2026-08-18', time: '09:20', team: 'Team Virunga', room: 'Innovation Lab A', panel: 'Panel 1', status: 'Published' },
        { id: 'P-03', date: '2026-08-18', time: '09:40', team: 'Team Kivu', room: 'Innovation Lab A', panel: 'Panel 1', status: 'Published' },
        { id: 'P-04', date: '2026-08-18', time: '10:20', team: 'Team Imboni', room: 'Innovation Lab B', panel: 'Panel 2', status: 'Published' },
        { id: 'P-05', date: '2026-08-18', time: '10:40', team: 'Team Umurava', room: 'Innovation Lab B', panel: 'Panel 2', status: 'Draft' },
        { id: 'P-06', date: '2026-08-18', time: '11:00', team: 'Team Intore', room: 'Innovation Lab B', panel: 'Panel 2', status: 'Published' },
        { id: 'P-07', date: '2026-08-19', time: '09:00', team: 'Team Ihuriro', room: 'Innovation Lab A', panel: 'Panel 3', status: 'Published' },
        { id: 'P-08', date: '2026-08-19', time: '09:20', team: 'Team Muhazi', room: 'Innovation Lab A', panel: 'Panel 3', status: 'Draft' },
        { id: 'P-09', date: '2026-08-19', time: '09:40', team: 'Team Umucyo', room: 'Innovation Lab A', panel: 'Panel 3', status: 'Published' },
        { id: 'P-10', date: '2026-08-19', time: '10:20', team: 'Team Rugezi', room: 'Innovation Lab B', panel: 'Panel 4', status: 'Draft' }
      ];
  
      const clarifications = [
        { id: 'C-001', team: 'Team Akagera', subject: 'Pitch deck submission format', message: 'Can we submit a PDF export in addition to the Figma deck?', status: 'Answered', created: 'Aug 12, 2026', reply: 'Yes. Submit the PDF export as the final version and keep the Figma link accessible.' },
        { id: 'C-002', team: 'Team Virunga', subject: 'Prototype demo duration', message: 'Does the seven-minute pitch include the live prototype demonstration?', status: 'Open', created: 'Aug 12, 2026', reply: '' },
        { id: 'C-003', team: 'Team Kivu', subject: 'Evaluator questions', message: 'How much time is reserved for evaluator questions after the pitch?', status: 'Answered', created: 'Aug 11, 2026', reply: 'Three minutes are reserved for panel questions after the main presentation.' },
        { id: 'C-004', team: 'Team Umurava', subject: 'Team member availability', message: 'One member may be absent on pitch day. Can the remaining members present?', status: 'Open', created: 'Aug 11, 2026', reply: '' },
        { id: 'C-005', team: 'Team Muhazi', subject: 'Updated prototype evidence', message: 'Can we upload an updated prototype video before final scoring?', status: 'Open', created: 'Aug 10, 2026', reply: '' },
        { id: 'C-006', team: 'Team Intore', subject: 'Room equipment', message: 'Will the pitch rooms have HDMI adapters and stable internet?', status: 'Answered', created: 'Aug 10, 2026', reply: 'HDMI adapters will be provided. Teams should keep an offline backup of the demo.' }
      ];
  
  
      const messages = [
        { id: 'M-001', from: 'Paola Admin', to: 'All participants', subject: 'Pitch day reminder', body: 'Please arrive at least 30 minutes before your scheduled presentation.', time: '9:15 AM', unread: true },
        { id: 'M-002', from: 'Eric Niyonzima', to: 'Team Akagera', subject: 'Prototype check-in', body: 'Your prototype review is confirmed. Bring the latest demo build.', time: 'Yesterday', unread: false },
        { id: 'M-003', from: 'Evaluation Desk', to: 'Evaluators', subject: 'Panel briefing', body: 'The evaluator briefing starts at 1:15 PM in the Main Hall.', time: 'Yesterday', unread: false }
      ];
  
      const announcements = [
        { id: 'A-001', title: 'Pitch schedule updated', body: 'Two team slots were adjusted for the afternoon session.', time: '10 min ago' },
        { id: 'A-002', title: 'Evaluation briefing', body: 'All mentors and evaluators should be in the Main Hall by 1:15 PM.', time: '1 hr ago' },
        { id: 'A-003', title: 'Submission window closed', body: 'Team registration edits are now locked for the current round.', time: 'Yesterday' }
      ];
  
      const evaluationTemplate = [
        {
          id: 'excellence', title: '(1) Excellence in work', max: 60,
          groups: [
            {
              id: 'creativity', title: 'Creativity', max: 20, description: 'Originality, Uniqueness, Innovativeness, and Integration of Latest Technology', items: [
                { id: 'originality', name: 'Originality', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'uniqueness', name: 'Uniqueness', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'innovativeness', name: 'Innovativeness', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'latest-tech', name: 'Integration of Latest Technologies', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } }
              ]
            },
            {
              id: 'convenience', title: 'Convenience of Use', max: 20, description: 'Completeness, User-friendliness, Ready-to-be-used, Interoperability', items: [
                { id: 'completeness', name: 'Completeness', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'user-friendly', name: 'User-friendliness', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'ready-use', name: 'Ready-to-be-used', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'interoperability', name: 'Interoperability/Compatibility', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } }
              ]
            },
            {
              id: 'versatility', title: 'Versatility', max: 20, description: 'Real-world applicability, feasibility, community impact, and alignment with SDGs', items: [
                { id: 'real-world', name: 'Applicability in Real-World Circumstances', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'feasibility', name: 'Feasibility of Presented Solution against the Problems', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'community-impact', name: 'Positivity of the Impact on Community', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } },
                { id: 'sdg', name: 'Alignment with Sustainable Development Goals (SDGs)', max: 5, options: { A: 5, B: 4.5, C: 4, D: 3.5, E: 3 } }
              ]
            }
          ]
        },
        {
          id: 'execution', title: '(2) Establishment of execution plan and contribution level of members within their team', max: 20,
          groups: [
            {
              id: 'execution-team', title: 'Execution Plan & Team Contribution', max: 20, description: 'Assess the execution plan and the visible contribution made by each team member.', items: [
                { id: 'execution-plan', name: 'Assessment of Execution Plan', max: 10, options: { A: 10, B: 9, C: 8, D: 7, E: 6 } },
                { id: 'team-contribution', name: 'The Contribution Level of Each Team Member', max: 10, options: { A: 10, B: 9, C: 8, D: 7, E: 6 } }
              ]
            }
          ]
        },
        {
          id: 'presentation', title: '(3) Presentation of work', max: 20,
          groups: [
            {
              id: 'presentation-work', title: 'Presentation & Exhibition', max: 20, description: 'Evaluate the presentation methodology and how clearly the project mechanism is exhibited.', items: [
                { id: 'presentation-content', name: 'Contents and Methodology of Presentation', max: 5, options: { A: 5, B: 4, C: 3, D: 2, E: 1 } },
                { id: 'exhibition', name: 'Exhibition', max: 15, options: { A: 15, B: 14, C: 13, D: 12, E: 11 } }
              ]
            }
          ]
        }
      ];
  
      function flatEvaluationCriteria() {
        return evaluationTemplate.flatMap(section => section.groups.flatMap(group => group.items.map(item => ({ ...item, sectionId: section.id, groupId: group.id }))));
      }
  
      const auditEntries = [
        { actor: 'Paola Admin', action: 'Updated pitch schedule', target: 'Team Virunga', time: 'Aug 13, 2026 · 09:12' },
        { actor: 'Paola Admin', action: 'Granted scoring permission', target: 'Diane Uwase', time: 'Aug 13, 2026 · 08:42' },
        { actor: 'Eric Niyonzima', action: 'Replied to support request', target: 'Team Akagera', time: 'Aug 12, 2026 · 16:20' },
        { actor: 'Paola Admin', action: 'Published announcement', target: 'All participants', time: 'Aug 12, 2026 · 14:05' },
        { actor: 'Samuel Karemera', action: 'Submitted evaluation score', target: 'Team Virunga', time: 'Aug 12, 2026 · 11:48' },
        { actor: 'Paola Admin', action: 'Assigned mentor', target: 'Team Kivu', time: 'Aug 11, 2026 · 15:31' }
      ];
  
      const scores = {
        'Team Akagera': { total: 86, status: 'Submitted' },
        'Team Virunga': { total: 91, status: 'Submitted' },
        'Team Kivu': { total: 78, status: 'Submitted' },
        'Team Imboni': { total: null, status: 'Pending' },
        'Team Umurava': { total: null, status: 'Pending' },
        'Team Intore': { total: 84, status: 'Submitted' },
        'Team Ihuriro': { total: null, status: 'Pending' },
        'Team Muhazi': { total: null, status: 'Pending' }
      };
  
      const results = [
        { team: 'Team Virunga', project: 'EcoSort AI', score: 91.4, status: 'Qualified' },
        { team: 'Team Akagera', project: 'Smart Campus Access', score: 88.7, status: 'Qualified' },
        { team: 'Team Intore', project: 'SafeRoute', score: 86.2, status: 'Qualified' },
        { team: 'Team Imboni', project: 'MediQueue', score: 84.9, status: 'Qualified' },
        { team: 'Team Kivu', project: 'LakeGuard', score: 82.6, status: 'Qualified' },
        { team: 'Team Ihuriro', project: 'SkillBridge', score: 80.1, status: 'Waitlist' },
        { team: 'Team Muhazi', project: 'WaterPulse', score: 78.8, status: 'Waitlist' },
        { team: 'Team Umucyo', project: 'CampusPay', score: 77.4, status: 'Waitlist' }
      ];
      const hackathonStages = [
        { id: 'ideation', label: 'Ideation', description: 'Problem discovery, research and the first project concept.', date: 'Aug 01 – Aug 05, 2026', status: 'Complete' },
        { id: 'firstPrototype', label: 'First Prototype', description: 'Build the first usable version and validate the core idea.', date: 'Aug 06 – Aug 10, 2026', status: 'Complete' },
        { id: 'secondPrototype', label: 'Second Prototype', description: 'Improve the solution with user feedback and prepare the pitch.', date: 'Aug 11 – Aug 17, 2026', status: 'Active' },
        { id: 'finalAwarding', label: 'Final Awarding', description: 'Final presentations, evaluation, ranking and award announcements.', date: 'Aug 18 – Aug 20, 2026', status: 'Upcoming' }
      ];
  
      const pastHackathons = [
        { id: 'history-2025', name: 'RCA Student Innovation Hackathon', year: '2024/2025', dates: 'Aug 04 – Aug 22, 2025', teams: 18, participants: 74, winner: 'Team Imizi', project: 'AgriLink', score: 92.6, venue: 'RCA Main Auditorium and Innovation Labs', judges: 'Six evaluators across two judging panels', summary: 'The 2025 cycle moved from student problem discovery into field-tested agricultural prototypes and ended with a public demonstration day.', incidents: [['Aug 09, 2025', 'Prototype upload delay', 'The submission portal slowed during the final hour. The deadline was extended by 90 minutes and all queued files were reviewed.', 'Resolved'], ['Aug 16, 2025', 'Power interruption', 'The Innovation Lab B presentation block was paused for 25 minutes. Teams were moved to the Main Auditorium without changing their rank order.', 'Resolved'], ['Aug 21, 2025', 'Score clarification', 'Team Umutekano requested a review of one rubric calculation. The panel verified the marks and published the original score.', 'Closed']], topTeams: [{ rank: 1, name: 'Team Imizi', project: 'AgriLink', category: 'AgriTech', score: 92.6, outcome: 'Winner', highlight: 'Connected smallholder farmers with local market and weather information.' }, { rank: 2, name: 'Team Umutekano', project: 'SafeSteps', category: 'Safety', score: 90.9, outcome: 'Runner-up', highlight: 'Created a community safety reporting workflow for students and neighborhoods.' }, { rank: 3, name: 'Team Ubwenge', project: 'ClassPulse', category: 'Education', score: 89.8, outcome: 'Third place', highlight: 'Used classroom feedback data to help teachers identify learning gaps.' }] },
        { id: 'history-2024', name: 'RCA Student Innovation Hackathon', year: '2023/2024', dates: 'Aug 05 – Aug 23, 2024', teams: 15, participants: 61, winner: 'Team Umuco', project: 'SafeCampus', score: 90.8, venue: 'RCA Main Auditorium and Digital Lab', judges: 'Five evaluators across two judging panels', summary: 'The 2024 cycle focused on safer, more inclusive campus services and introduced structured mentor check-ins before each prototype review.', incidents: [['Aug 11, 2024', 'Mentor reassignment', 'One mentor became unavailable during the first prototype stage. Two teams were reassigned before the next review checkpoint.', 'Resolved'], ['Aug 18, 2024', 'Network outage', 'The digital lab lost connectivity during a live demo. The panel accepted an offline recording and rescheduled the live test.', 'Resolved'], ['Aug 22, 2024', 'Accessibility adjustment', 'A finalist requested an accessible presentation route. The stage layout and judging order were adjusted before awarding.', 'Closed']], topTeams: [{ rank: 1, name: 'Team Umuco', project: 'SafeCampus', category: 'CivicTech', score: 90.8, outcome: 'Winner', highlight: 'Built a campus safety and emergency support platform.' }, { rank: 2, name: 'Team Ishema', project: 'CareLink', category: 'HealthTech', score: 88.7, outcome: 'Runner-up', highlight: 'Connected students to wellness resources and referral information.' }, { rank: 3, name: 'Team Inzira', project: 'RouteReady', category: 'Mobility', score: 87.5, outcome: 'Third place', highlight: 'Mapped safer, more accessible routes around the campus.' }] },
        { id: 'history-2023', name: 'RCA Student Innovation Hackathon', year: '2022/2023', dates: 'Aug 07 – Aug 25, 2023', teams: 12, participants: 49, winner: 'Team Isoko', project: 'HealthBridge', score: 89.4, venue: 'RCA Innovation Hub', judges: 'Four evaluators on one final judging panel', summary: 'The 2023 cycle established the first formal scoring and ranking workflow for student-led projects and concluded with a health innovation showcase.', incidents: [['Aug 12, 2023', 'Registration correction', 'Two student records were duplicated during team registration. The admin team merged the records and preserved the original timestamps.', 'Resolved'], ['Aug 19, 2023', 'Venue change', 'Heavy rain required the afternoon prototype review to move indoors. The schedule was updated and teams were notified.', 'Resolved'], ['Aug 24, 2023', 'Ranking verification', 'The top three scores were independently recalculated before the final results announcement.', 'Closed']], topTeams: [{ rank: 1, name: 'Team Isoko', project: 'HealthBridge', category: 'HealthTech', score: 89.4, outcome: 'Winner', highlight: 'Connected community health workers with patient follow-up tools.' }, { rank: 2, name: 'Team Ubuzima', project: 'MediTrack', category: 'HealthTech', score: 87.9, outcome: 'Runner-up', highlight: 'Improved medicine stock visibility for local clinics.' }, { rank: 3, name: 'Team Umurimo', project: 'WorkReady', category: 'Skills', score: 86.1, outcome: 'Third place', highlight: 'Matched students with practical career preparation resources.' }] }
      ];
  
      let evaluationTemplates = [
        { id: 'template-ideation-prototype', name: 'Ideation to First Prototype Evaluation', stage: 'Ideation → First Prototype', format: 'Excel workbook', version: 'v1.0', status: 'Active', updated: 'Aug 01, 2026', source: 'RCA evaluation team', description: 'Problem definition, user research, originality, feasibility and first prototype readiness.' },
        { id: 'template-second-prototype', name: 'Second Prototype Review Template', stage: 'Second Prototype', format: 'Excel workbook', version: 'v1.0', status: 'Active', updated: 'Aug 11, 2026', source: 'RCA evaluation team', description: 'Iteration quality, user feedback, technical progress, team contribution and pitch readiness.' },
        { id: 'template-final-awarding', name: 'Final Awarding Evaluation Template', stage: 'Final Awarding', format: 'Excel workbook', version: 'v1.0', status: 'Active', updated: 'Aug 18, 2026', source: 'RCA evaluation team', description: 'Final rubric for excellence, execution, contribution, presentation and exhibition.' }
      ];
      const activeEvaluationTemplateIds = {
        'Ideation → First Prototype': 'template-ideation-prototype',
        'Second Prototype': 'template-second-prototype',
        'Final Awarding': 'template-final-awarding'
      };
  
      const studentProfileDefaults = { classLevel: 'Not added', interests: 'Not added', skills: 'Not added', bio: 'No student summary has been added yet.', contributions: 'No project contribution has been added yet.', helpNeeded: 'No support request added.' };
      function studentProfileFor(user) { return { ...studentProfileDefaults, ...(user?.profile || {}) }; }
      function rankedTeams() {
        return [...teams].map(team => { const result = results.find(item => item.team === team.name); const phase = result?.score >= 90 ? 'Final Awarding' : result?.score >= 80 ? 'Second Prototype' : team.stage === 'Ready' ? 'First Prototype' : 'Ideation'; return { ...team, score: result?.score ?? null, outcome: result?.status || 'Pending', phase }; }).sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
      }
  
      const navMeta = {
        dashboard: { label: 'Dashboard', icon: 'home', subtitle: 'Hackathon workspace overview' },
        teamRegistration: { label: 'Team Registration', icon: 'team', subtitle: 'Register your student-led project team' },
        myTeam: { label: 'My Team', icon: 'user', subtitle: 'Team members, project details and readiness' },
        mentorInfo: { label: 'Mentor Info', icon: 'user', subtitle: 'Your assigned mentor and contact details' },
        teams: { label: 'Team Management', icon: 'team', subtitle: 'View and manage registered hackathon teams' },
        assignedTeams: { label: 'My Teams', icon: 'team', subtitle: 'Teams assigned to your mentorship workspace' },
        schedule: { label: 'Pitch Schedule', icon: 'calendar', subtitle: 'Pitch slots, rooms and presentation order' },
        handoff: { label: 'Handoff Feed', icon: 'file', subtitle: 'Live presentation handoff and team readiness' },
        assignedEvaluations: { label: 'Assigned Evaluations', icon: 'score', subtitle: 'Teams assigned to your evaluation panel' },
        scoring: { label: 'Evaluate Teams', icon: 'score', subtitle: 'Score the teams available to your evaluation role' },
        messages: { label: 'Messages', icon: 'message', subtitle: 'Direct and role-based hackathon communication' },
        support: { label: 'Support', icon: 'help', subtitle: 'Ask questions or respond through the shared support queue' },
        announcements: { label: 'Announcements', icon: 'bell', subtitle: 'Important hackathon updates and notices' },
        evaluationTeam: { label: 'Evaluation Team', icon: 'users', subtitle: 'Evaluation panel members and assignments' },
        results: { label: 'Results', icon: 'trophy', subtitle: 'Ranking and published evaluation outcomes' },
        certificate: { label: 'Certificate', icon: 'file', subtitle: 'Access your participation certificate when available' },
        userManagement: { label: 'User Management', icon: 'users', subtitle: 'Manage system users and account access' },
        studentProfiles: { label: 'Student Profiles', icon: 'users', subtitle: 'Review student resumes, interests and support needs' },
        roles: { label: 'Roles & Permissions', icon: 'shield', subtitle: 'Manage role access and granular user permissions' },
        eventSetup: { label: 'Event Setup', icon: 'calendar', subtitle: 'Configure hackathon dates, venue and participation windows' },
        scoringSetup: { label: 'Scoring Setup', icon: 'sliders', subtitle: 'Build and manage the evaluation scoring template' },
        mentorAssignment: { label: 'Mentor Assignment', icon: 'link', subtitle: 'Assign teachers and mentors to registered teams' },
        settings: { label: 'Settings', icon: 'settings', subtitle: 'Portal configuration and notification preferences' },
        audit: { label: 'Audit Log', icon: 'audit', subtitle: 'Administrative and permission activity history' },
        reports: { label: 'Reports', icon: 'file', subtitle: 'Participation, stage progress and ranking reports' },
        reportStudents: { label: 'Student Activity', icon: 'users', subtitle: 'Student participation, profiles and support data' },
        reportMentors: { label: 'Teacher & Mentor', icon: 'team', subtitle: 'Mentor assignments, pitch load and support coverage' },
        reportEvaluators: { label: 'Evaluator Activity', icon: 'score', subtitle: 'Evaluation panels, scoring progress and outcomes' },
        hackathonHistory: { label: 'Past Hackathons', icon: 'calendar', subtitle: 'Review previous hackathon cycles and winners' },
        studentProfile: { label: 'My Student Profile', icon: 'user', subtitle: 'Maintain your student resume and support details' },
        profile: { label: 'My Profile', icon: 'user', subtitle: 'Account details, portal role and access summary' }
      };
  
      const navigationRegistry = [
        { id: 'dashboard', permission: 'dashboard.view' },
        { id: 'teamRegistration', permission: 'team_registration.manage' },
        { id: 'myTeam', permission: 'my_team.view' },
        { id: 'studentProfile', permission: 'student_profile.view' },
        { id: 'mentorInfo', permission: 'mentor_info.view' },
        { id: 'teams', permission: 'teams.view' },
        { id: 'assignedTeams', permission: 'teams.assigned.view' },
        { id: 'schedule', permission: 'pitch_schedule.view' },
        { id: 'handoff', permission: 'handoff.view' },
        { id: 'assignedEvaluations', permission: 'evaluations.assigned.view' },
        { id: 'scoring', permission: 'scoring.view' },
        { id: 'messages', permission: 'messages.view' },
        { id: 'support', permission: 'support.view' },
        { id: 'announcements', permission: 'announcements.view' },
        { id: 'evaluationTeam', permission: 'evaluation_team.view' },
        { id: 'results', permission: 'results.view' },
        { id: 'certificate', permission: 'certificate.view' },
        { id: 'userManagement', permission: 'users.manage' },
        { id: 'roles', permission: 'roles.manage' },
        { id: 'eventSetup', permission: 'event_setup.manage' },
        { id: 'scoringSetup', permission: 'scoring_setup.manage' },
        { id: 'mentorAssignment', permission: 'mentor_assignment.manage' },
        { id: 'settings', permission: 'settings.manage' },
        { id: 'audit', permission: 'audit.view' },
        { id: 'studentProfiles', permission: 'student_profile.view' },
        { id: 'reports', permission: 'reports.view' },
        { id: 'reportStudents', permission: 'reports.view' },
        { id: 'reportMentors', permission: 'reports.view' },
        { id: 'reportEvaluators', permission: 'reports.view' },
        { id: 'hackathonHistory', permission: 'hackathon_history.view' }
      ];
  
      const roleNavOrder = {
        teacher: ['dashboard', 'assignedTeams', 'schedule', 'scoring', 'messages', 'support', 'announcements', 'results', 'evaluationTeam', 'assignedEvaluations'],
        student: ['dashboard', 'teamRegistration', 'myTeam', 'studentProfile', 'mentorInfo', 'schedule', 'handoff', 'messages', 'support', 'results', 'certificate', 'announcements'],
        evaluator: ['dashboard', 'schedule', 'scoring', 'assignedEvaluations', 'messages', 'support', 'announcements', 'results', 'evaluationTeam'],
        admin: ['dashboard', 'userManagement', 'roles', 'teams', 'eventSetup', 'schedule', 'mentorAssignment', 'announcements', 'messages', 'support', 'evaluationTeam', 'scoringSetup', 'scoring', 'results', 'reports', 'reportStudents', 'reportMentors', 'reportEvaluators', 'hackathonHistory', 'settings', 'audit']
      };
  
      const adminNavGroups = [
        { id: 'people', label: 'People & Access', icon: 'users', ids: ['userManagement', 'roles'] },
        { id: 'hackathon', label: 'Hackathon Management', icon: 'calendar', ids: ['teams', 'eventSetup', 'schedule', 'mentorAssignment', 'hackathonHistory'] },
        { id: 'communication', label: 'Communication', icon: 'message', ids: ['announcements', 'messages', 'support'] },
        { id: 'evaluation', label: 'Evaluation & Results', icon: 'score', ids: ['evaluationTeam', 'scoringSetup', 'scoring', 'results'] },
        { id: 'reports', label: 'Reports', icon: 'file', ids: ['reports', 'reportStudents', 'reportMentors', 'reportEvaluators'] },
        { id: 'system', label: 'System', icon: 'settings', ids: ['settings', 'audit'] }
      ];
  
  
      // Grouped sidebar sections for non-admin portals. Children are still filtered
      // by each user's effective permissions, so granted/revoked rights immediately
      // add or remove the corresponding sublink.
      const roleNavGroups = {
        student: [
          { id: 'studentTeam', label: 'Team Workspace', icon: 'team', ids: ['teamRegistration', 'myTeam', 'studentProfile', 'mentorInfo'] },
          { id: 'studentPitch', label: 'Pitch & Handoff', icon: 'calendar', ids: ['schedule', 'handoff'] },
          { id: 'studentComms', label: 'Communication', icon: 'message', ids: ['messages', 'support', 'announcements'] },
          { id: 'studentOutcome', label: 'Results & Certificate', icon: 'trophy', ids: ['results', 'certificate'] }
        ],
        teacher: [
          { id: 'teacherTeams', label: 'Teams & Pitch', icon: 'team', ids: ['assignedTeams', 'schedule'] },
          { id: 'teacherEval', label: 'Evaluation', icon: 'score', ids: ['assignedEvaluations', 'scoring', 'evaluationTeam', 'results'] },
          { id: 'teacherComms', label: 'Communication', icon: 'message', ids: ['messages', 'support', 'announcements'] }
        ],
        evaluator: [
          { id: 'evaluatorEval', label: 'Evaluation', icon: 'score', ids: ['assignedEvaluations', 'scoring', 'evaluationTeam', 'results'] },
          { id: 'evaluatorComms', label: 'Communication', icon: 'message', ids: ['messages', 'support', 'announcements'] }
        ]
      };
  
      function adminGroupForPage(page) {
        return adminNavGroups.find(group => group.ids.includes(page))?.id || null;
      }
  
      function navFor(user = currentUser()) {
        const available = navigationRegistry.filter(item => (adminReportingPage(item.id, user) || (item.id === 'mentorAssignment' ? hasAny(['mentor_assignment.manage', 'mentor_assignment.approve'], user) : has(item.permission, user))) && !(user.role === 'admin' && item.id === 'studentProfile') && !(user.role !== 'admin' && ['studentProfiles', 'reports', 'reportStudents', 'reportMentors', 'reportEvaluators', 'hackathonHistory'].includes(item.id)));
        const order = roleNavOrder[user.role] || [];
        return available
          .map(item => ({ ...navMeta[item.id], ...item }))
          .sort((a, b) => {
            const ai = order.indexOf(a.id), bi = order.indexOf(b.id);
            const av = ai === -1 ? 999 : ai, bv = bi === -1 ? 999 : bi;
            return av - bv;
          });
      }
  
  
      function effectiveRoleLabel(user) {
        const perms = permissionsFor(user);
        if (user.role === 'teacher' && perms.includes('evaluations.assigned.view')) {
          return 'Teacher / Mentor + Evaluator';
        }
        return roleNames[user.role];
      }
  
      function adminReportingPage(page, user = currentUser()) {
        return user.role === 'admin' && ['reports', 'reportStudents', 'reportMentors', 'reportEvaluators', 'hackathonHistory'].includes(page);
      }
  
  
  
      const roleRouteUserIds = { student: 'u1', teacher: 'u2', evaluator: 'u4', admin: 'u5' };
      const requestedRole = new URLSearchParams(window.location.search).get('role');
      const requestedView = new URLSearchParams(window.location.search).get('view');
      if (requestedRole && roleRouteUserIds[requestedRole]) {
        localStorage.setItem('rcaDemoUser', roleRouteUserIds[requestedRole]);
        localStorage.setItem('rcaAuthVerified', 'true');
      }
  
      const state = {
        userId: localStorage.getItem('rcaDemoUser') || 'u5',
        page: requestedView === 'roles' ? 'roles' : 'dashboard',
        roleFilter: 'all',
        accessMode: 'roles',
        selectedRole: 'student',
        userSearch: '',
        permissionSearch: '',
        selectedPermissionUser: null,
        tempPermissions: null,
        selectedChatKey: null,
        sidebarCollapsed: localStorage.getItem('rcaSidebarCollapsed') === '1',
        pagination: { users: 1, accessPeople: 1, teams: 1, pitches: 1, audit: 1, scoring: 1, results: 1, support: 1, announcements: 1, evaluationTeam: 1, assignedEvaluations: 1, studentProfiles: 1, reportStudents: 1, reportMentors: 1, reportEvaluators: 1 },
        filters: { users: '', userRole: 'all', teams: '', teamStage: 'all', pitches: '', pitchStatus: 'all', clarifications: '', clarificationStatus: 'all', messages: '', audit: '', auditActivity: 'all', auditActor: 'all', scoringStatus: 'all', resultStatus: 'all' },
        adminGroups: { people: false, hackathon: false, communication: false, evaluation: false, system: false },
        roleGroups: {}
      };
  
      function storedOverrides() {
        try {
          const data = JSON.parse(localStorage.getItem('rcaHackathonPermissionsV3') || '{}');
          let changed = false;
          Object.keys(data).forEach(id => {
            const user = users.find(item => item.id === id), permissions = Array.isArray(data[id]) ? data[id] : null;
            if (!user || !permissions) return;
            const additions = user.role === 'admin' ? ['mentor_assignment.approve'] : user.role === 'teacher' ? ['mentor_assignment.request'] : [];
            additions.forEach(permission => { if (!permissions.includes(permission)) { permissions.push(permission); changed = true; } });
          });
          if (changed) localStorage.setItem('rcaHackathonPermissionsV3', JSON.stringify(data));
          return data;
        } catch { return {}; }
      }
      function saveOverrides(data) { localStorage.setItem('rcaHackathonPermissionsV3', JSON.stringify(data)); }
  
      function currentUser() { return users.find(u => u.id === state.userId) || users[0]; }
      function permissionsFor(user) {
        const overrides = storedOverrides();
        if (overrides[user.id]) return overrides[user.id];
        return [...new Set([...(baseRolePermissions[user.role] || []), ...(user.extra || [])])];
      }
      function has(permission, user = currentUser()) { return permissionsFor(user).includes(permission); }
      function hasAny(list, user = currentUser()) { return list.some(p => has(p, user)); }
  
      function safeText(value) {
        return String(value ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
      }
  
      function statusBadge(status) {
        const map = {
          'Ready': 'success', 'Published': 'success', 'Answered': 'success', 'Submitted': 'success', 'Qualified': 'success',
          'Open': 'warning', 'Pending': 'warning', 'Waitlist': 'warning', 'Needs review': 'warning', 'Active': 'accent', 'Upcoming': 'neutral', 'Complete': 'success', 'Ideation': 'neutral', 'First Prototype': 'accent', 'Second Prototype': 'accent', 'Final Awarding': 'success',
          'Draft': 'neutral', 'Inactive': 'neutral', 'Registration Open': 'success', 'Coming Soon': 'accent', 'In Planning': 'warning'
        };
        return `<span class="badge ${map[status] || 'neutral'}">${safeText(status)}</span>`;
      }
  
      function notificationItems() {
        return [
          ['team', 'New team registered', 'Team Nyungwe joined the RCA Web Hackathon', '2 min ago'],
          ['bell', 'Announcement published', 'Pitch day information is now available', '1 hour ago'],
          ['send', 'Project submitted', 'Team Akagera uploaded final deliverables', '3 hours ago']
        ];
      }
  
      function refreshNotificationPopover() {
        const pop = document.getElementById('notificationPopover'); if (!pop) return;
        pop.innerHTML = `<div class="popover-head"><div><strong>Notifications</strong><span>Recent activity across your portal</span></div><button class="popover-action" id="dismissNotifications" type="button">Dismiss</button></div><div class="notification-list">${notificationItems().map(item => `<div class="notification-item"><div class="notification-icon">${icon(item[0])}</div><div class="notification-copy"><strong>${safeText(item[1])}</strong><span>${safeText(item[2])}</span><time>${safeText(item[3])}</time></div></div>`).join('')}</div><div class="popover-foot"><button class="btn" id="notificationsViewAll" type="button">View all activity</button></div>`;
        pop.querySelector('#dismissNotifications')?.addEventListener('click', () => { pop.hidden = true; document.getElementById('notificationBtn')?.setAttribute('aria-expanded', 'false'); });
        pop.querySelector('#notificationsViewAll')?.addEventListener('click', () => { pop.hidden = true; document.getElementById('notificationBtn')?.setAttribute('aria-expanded', 'false'); state.page = has('audit.view') ? 'audit' : 'announcements'; render(); });
      }
  
      function updateGlobalSearchResults(query) {
        const pop = document.getElementById('searchPopover'); if (!pop) return;
        const q = query.trim().toLowerCase();
        if (!q) { pop.hidden = true; pop.innerHTML = ''; return; }
        const matches = [];
        const visible = navFor(currentUser());
        visible.filter(item => item.label.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)).slice(0, 3).forEach(item => matches.push({ icon: item.icon, label: item.label, detail: item.subtitle, page: item.id }));
        teams.filter(team => `${team.name} ${team.project} ${team.category}`.toLowerCase().includes(q)).slice(0, 3).forEach(team => matches.push({ icon: 'team', label: team.name, detail: `${team.project} · Team Management`, page: 'teams', filter: 'teams', value: team.name }));
        users.filter(user => `${user.name} ${user.email} ${effectiveRoleLabel(user)}`.toLowerCase().includes(q)).slice(0, 3).forEach(user => matches.push({ icon: 'user', label: user.name, detail: `${effectiveRoleLabel(user)} · User Management`, page: 'userManagement', filter: 'users', value: user.name }));
        announcements.filter(item => `${item.title} ${item.body}`.toLowerCase().includes(q)).slice(0, 2).forEach(item => matches.push({ icon: 'bell', label: item.title, detail: 'Announcement · Open announcements', page: 'announcements' }));
        if (!matches.length) { pop.innerHTML = '<div class="search-empty">No matching teams, pages, users or activities.</div>'; pop.hidden = false; return; }
        pop.innerHTML = `<div class="search-results">${matches.slice(0, 7).map(match => `<button class="search-result" type="button" data-search-page="${safeText(match.page)}" data-search-filter="${safeText(match.filter || '')}" data-search-value="${safeText(match.value || '')}"><span class="search-result-icon">${icon(match.icon)}</span><span class="search-result-copy"><strong>${safeText(match.label)}</strong><span>${safeText(match.detail)}</span></span></button>`).join('')}</div>`;
        pop.hidden = false;
        pop.querySelectorAll('[data-search-page]').forEach(button => button.addEventListener('click', () => {
          state.page = button.dataset.searchPage;
          if (button.dataset.searchFilter) { state.filters[button.dataset.searchFilter] = button.dataset.searchValue; state.pagination[button.dataset.searchFilter === 'users' ? 'users' : 'teams'] = 1; }
          pop.hidden = true; document.getElementById('globalSearch').value = ''; render();
        }));
      }
  
      function syncSidebarState() {
        const app = document.querySelector('.app');
        const button = document.getElementById('mobileMenuBtn');
        const isMobile = window.matchMedia('(max-width: 900px)').matches;
        app?.classList.toggle('sidebar-collapsed', !isMobile && state.sidebarCollapsed);
        if (button) {
          const expanded = isMobile ? document.getElementById('sidebar')?.classList.contains('open') : !state.sidebarCollapsed;
          button.setAttribute('aria-expanded', String(expanded));
          button.setAttribute('aria-label', isMobile ? 'Open navigation' : state.sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar');
          button.title = isMobile ? 'Open navigation' : state.sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
        }
      }
  
      function updateShell() {
        const user = currentUser();
        document.getElementById('sidebarName').textContent = user.name;
        document.getElementById('sidebarRole').textContent = effectiveRoleLabel(user);
        document.getElementById('sidebarAvatar').innerHTML = avatarIcon();
        document.getElementById('topAvatar').innerHTML = avatarIcon();
        const portalLabel = user.role === 'admin' ? 'ADMIN PORTAL' : user.role === 'student' ? 'STUDENT PORTAL' : user.role === 'teacher' ? 'MENTOR PORTAL' : 'EVALUATOR PORTAL';
        const brandPortal = document.getElementById('brandPortal'); if (brandPortal) brandPortal.textContent = portalLabel;
        document.getElementById('notificationBtn').innerHTML = `${icon('bell')}<span class="notification-dot">3</span>`;
        document.getElementById('notificationBtn').classList.add('notification-btn');
        document.getElementById('mobileMenuBtn').innerHTML = icon('menu');
        document.getElementById('topAvatar').innerHTML = avatarIcon();
        refreshNotificationPopover();
        syncSidebarState();
  
        const sw = document.getElementById('userSwitcher');
        sw.innerHTML = users.map(u => `<option value="${u.id}" ${u.id === state.userId ? 'selected' : ''}>${safeText(u.name)} · ${safeText(effectiveRoleLabel(u))}</option>`).join('');
  
        const visibleNav = navFor(user);
        if (state.page !== 'profile' && !visibleNav.some(n => n.id === state.page)) state.page = visibleNav[0]?.id || 'dashboard';
        const renderNavItem = item => `
          <button type="button" class="nav-item ${state.page === item.id ? 'active' : ''}" data-nav="${item.id}">
            ${icon(item.icon)}<span class="label">${item.label}</span>
            ${item.id === 'support' && clarifications.filter(c => c.status === 'Open').length ? `<span class="nav-count">${clarifications.filter(c => c.status === 'Open').length}</span>` : ''}
          </button>`;
  
        if (user.role === 'admin') {
          const byId = Object.fromEntries(visibleNav.map(item => [item.id, item]));
          const currentGroup = adminGroupForPage(state.page);
          const dashboard = byId.dashboard ? renderNavItem(byId.dashboard) : '';
          const groups = adminNavGroups.map(group => {
            const children = group.ids.map(id => byId[id]).filter(Boolean);
            if (!children.length) return '';
            const open = state.adminGroups[group.id] ?? currentGroup === group.id;
            return `<div class="admin-nav-group ${open ? 'open' : ''}" data-admin-group="${group.id}">
              <button class="nav-group-trigger" type="button" data-nav-group="${group.id}" aria-expanded="${open}">
                ${icon(group.icon)}<span class="label">${group.label}</span><span class="nav-group-caret" aria-hidden="true"></span>
              </button>
              <div class="nav-group-children">${children.map(renderNavItem).join('')}</div>
            </div>`;
          }).join('');
          document.getElementById('mainNav').innerHTML = dashboard + groups;
          document.querySelectorAll('[data-nav-group]').forEach(btn => btn.addEventListener('click', () => {
            const id = btn.dataset.navGroup; state.adminGroups[id] = !state.adminGroups[id]; updateShell();
          }));
        } else {
          const groups = roleNavGroups[user.role] || [];
          const groupedIds = new Set(groups.flatMap(group => group.ids));
          const byId = Object.fromEntries(visibleNav.map(item => [item.id, item]));
          const dashboard = byId.dashboard ? renderNavItem(byId.dashboard) : '';
          // For evaluators, Pitch Schedule intentionally stays top-level for quick event access.
          const directItems = visibleNav.filter(item => item.id !== 'dashboard' && !groupedIds.has(item.id));
          const directBefore = user.role === 'evaluator' && byId.schedule ? renderNavItem(byId.schedule) : '';
          const directBeforeIds = new Set(user.role === 'evaluator' && byId.schedule ? ['schedule'] : []);
  
          const groupedHtml = groups.map(group => {
            const children = group.ids.map(id => byId[id]).filter(Boolean);
            if (!children.length) return '';
            const key = `${user.role}:${group.id}`;
            const open = state.roleGroups[key] ?? children.some(item => item.id === state.page);
            return `<div class="role-nav-group ${open ? 'open' : ''}" data-role-group="${group.id}">
              <button class="role-nav-trigger" type="button" data-role-nav-group="${group.id}" aria-expanded="${open}">
                ${icon(group.icon)}<span class="label">${group.label}</span><span class="nav-group-caret" aria-hidden="true"></span>
              </button>
              <div class="role-nav-children">${children.map(renderNavItem).join('')}</div>
            </div>`;
          }).join('');
  
          const directAfter = directItems.filter(item => !directBeforeIds.has(item.id)).map(renderNavItem).join('');
          document.getElementById('mainNav').innerHTML = dashboard + directBefore + groupedHtml + directAfter;
  
          document.querySelectorAll('[data-role-nav-group]').forEach(btn => btn.addEventListener('click', () => {
            const key = `${user.role}:${btn.dataset.roleNavGroup}`;
            const groupEl = btn.closest('.role-nav-group');
            state.roleGroups[key] = !groupEl.classList.contains('open');
            updateShell();
          }));
        }
  
        document.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => {
          const nextPage = btn.dataset.nav;
          if (!nextPage || !visibleNav.some(item => item.id === nextPage)) return;
          state.page = nextPage;
          btn.blur();
          const group = adminGroupForPage(state.page); if (group) state.adminGroups[group] = true;
          if (user.role !== 'admin') {
            const roleGroup = (roleNavGroups[user.role] || []).find(g => g.ids.includes(state.page));
            if (roleGroup) state.roleGroups[`${user.role}:${roleGroup.id}`] = true;
          }
          closeSidebar();
          render();
        }));
  
        const meta = state.page === 'profile' ? navMeta.profile : visibleNav.find(n => n.id === state.page) || visibleNav[0] || navMeta.dashboard;
        document.getElementById('topbarTitle').textContent = meta.label;
        document.getElementById('topbarSubtitle').textContent = meta.subtitle;
      }
  
      function render() {
        updateShell();
        const content = document.getElementById('content');
        const renderers = {
          dashboard: renderDashboard,
          teamRegistration: renderTeamRegistration,
          myTeam: renderMyTeam,
          mentorInfo: renderMentorInfo,
          teams: renderTeams,
          assignedTeams: renderAssignedTeams,
          schedule: renderSchedule,
          handoff: renderHandoff,
          messages: renderMessages,
          support: renderSupport,
          announcements: renderAnnouncements,
          evaluationTeam: renderEvaluationTeam,
          assignedEvaluations: renderAssignedEvaluations,
          scoring: renderScoring,
          results: renderResults,
          certificate: renderCertificate,
          userManagement: renderUserManagement,
          studentProfiles: renderStudentProfiles,
          studentProfile: renderStudentProfile,
          roles: renderRoles,
          eventSetup: renderEventSetup,
          scoringSetup: renderScoringSetup,
          mentorAssignment: renderMentorAssignment,
          settings: renderSettings,
          audit: renderAuditLog,
          reports: renderReports,
          reportStudents: renderReportStudents,
          reportMentors: renderReportMentors,
          reportEvaluators: renderReportEvaluators,
          hackathonHistory: renderHackathonHistory,
          profile: renderProfile
        };
        content.innerHTML = (renderers[state.page] || renderDashboard)();
        bindPageEvents();
        if (state.page === 'dashboard') initDashboardChartTooltips();
        if (state.page === 'dashboard') requestAnimationFrame(startDashboardLiveCounters);
        requestAnimationFrame(maybeStartTour);
      }
  
      function pageHead(title, description, actions = '') {
        return `<div class="page-head"><div><h2>${title}</h2><p>${description}</p></div><div class="page-actions">${actions}</div></div>`;
      }
  
      function statCard(iconName, value, label, trend = '', filterRole = '') {
        const interactive = Boolean(filterRole);
        const tag = interactive ? 'button' : 'div';
        const active = interactive && state.filters.userRole === filterRole;
        return `<${tag} class="card stat-card${active ? ' active' : ''}"${interactive ? ` type="button" data-user-stat-role="${filterRole}" aria-pressed="${active}"` : ''}><div class="stat-top"><div class="stat-icon">${icon(iconName)}</div>${trend ? `<span class="stat-trend">${trend}</span>` : ''}</div><div class="stat-value">${value}</div><div class="stat-label">${label}</div></${tag}>`;
      }
  
      let dashboardTicker = null;
  
      function dashboardVisualData(user) {
        if (user.role === 'student') return {
          title: 'Dashboard', subtitle: 'Your team progress, schedule and hackathon activity at a glance.',
          metrics: [
            { icon: 'team', label: 'Team Members', value: 5, note: 'Registration complete', tone: 'positive', page: 'myTeam' },
            { icon: 'check', label: 'Milestones Complete', value: 6, note: '+1 this week', tone: 'positive', page: 'handoff' },
            { icon: 'message', label: 'Unread Messages', value: 3, note: '2 new today', tone: '', live: true, liveStep: 1, page: 'messages' },
            { icon: 'score', label: 'Team Readiness', value: 86, suffix: '%', note: 'Pitch preparation', tone: 'positive', page: 'myTeam' }
          ],
          chartTitle: 'Class Progress Overview'
        };
        if (user.role === 'teacher') return {
          title: 'Dashboard', subtitle: 'Mentorship activity, team readiness and upcoming pitch work.',
          metrics: [
            { icon: 'team', label: 'Assigned Teams', value: user.id === 'u3' ? 2 : 3, note: 'Across active tracks', tone: '', page: 'assignedTeams' },
            { icon: 'check', label: 'Ready Teams', value: 2, note: '+1 this week', tone: 'positive', live: true, liveStep: 1, page: 'assignedTeams' },
            { icon: 'calendar', label: 'Upcoming Pitches', value: 4, note: 'Next session Aug 18', tone: '', page: 'schedule' },
            { icon: 'message', label: 'Open Support', value: clarifications.filter(c => c.status === 'Open').length, note: 'Needs response', tone: 'urgent', live: true, liveStep: 1, page: 'support' }
          ],
          chartTitle: 'Class Readiness Overview'
        };
        if (user.role === 'evaluator') return {
          title: 'Dashboard', subtitle: 'Evaluation progress, assigned teams and pitch activity.',
          metrics: [
            { icon: 'score', label: 'Assigned Evaluations', value: 4, note: 'Current panel', tone: '', page: 'assignedEvaluations' },
            { icon: 'check', label: 'Scores Submitted', value: 3, note: '+1 today', tone: 'positive', live: true, liveStep: 1, page: 'scoring' },
            { icon: 'clock', label: 'Pending Scores', value: 1, note: 'Complete after pitch', tone: 'urgent', page: 'scoring' },
            { icon: 'calendar', label: 'Upcoming Pitches', value: 4, note: 'Panel briefing 1:15 PM', tone: '', page: 'schedule' }
          ],
          chartTitle: 'Class Evaluation Overview'
        };
        const totalTeams = teams.length;
        const readyTeams = teams.filter(t => t.stage === 'Ready').length;
        const teamsNeedingReview = teams.filter(t => t.stage === 'Needs review').length;
        return {
          title: 'Dashboard', subtitle: 'Summary of registered teams, participant records and team readiness.',
          metrics: [
            { icon: 'users', label: 'Registered Teams', value: totalTeams, note: 'All teams in this cycle', tone: 'positive', page: 'teams', filterKey: 'teamStage', filterValue: 'all' },
            { icon: 'check', label: 'Ready Teams', value: readyTeams, note: 'Ready for the next stage', tone: 'positive', page: 'teams', filterKey: 'teamStage', filterValue: 'Ready' },
            { icon: 'users', label: 'Registered Users', value: users.length, note: 'All portal accounts', tone: 'positive', page: 'userManagement' },
            { icon: 'clock', label: 'Teams Needing Review', value: teamsNeedingReview, note: 'Readiness review required', tone: 'urgent', page: 'teams', filterKey: 'teamStage', filterValue: 'Needs review' }
          ],
          chartTitle: 'Registration Trends'
        };
      }
  
      function dashboardBarSeries(user) {
        if (user.role === 'student') return [[42, 55, 34], [55, 60, 44], [60, 68, 51], [66, 70, 57], [71, 76, 62], [76, 80, 68], [81, 84, 72], [84, 87, 76], [87, 91, 81], [91, 94, 86]];
        if (user.role === 'teacher') return [[45, 35, 28], [60, 42, 35], [72, 48, 41], [68, 52, 46], [78, 58, 52], [75, 61, 56], [82, 64, 61], [86, 68, 65], [89, 71, 68], [93, 74, 71]];
        if (user.role === 'evaluator') return [[25, 45, 18], [32, 52, 26], [40, 58, 34], [48, 64, 42], [56, 70, 50], [64, 75, 58], [73, 81, 67], [82, 86, 76], [90, 92, 84], [96, 98, 91]];
        return [[52, 61, 42], [66, 72, 55], [48, 78, 39], [69, 55, 47], [56, 58, 44], [62, 67, 52], [72, 64, 58], [57, 61, 49], [68, 74, 57], [63, 71, 53]];
      }
  
      function dashboardChartSeries() {
        return [
          { key: 'year3', label: 'Year 3', className: 'bar-year3', color: '#20b486' },
          { key: 'year2', label: 'Year 2', className: 'bar-year2', color: '#3578ef' },
          { key: 'year1', label: 'Year 1', className: 'bar-year1', color: '#8056e8' }
        ];
      }
  
      function initDashboardChartTooltips() {
        const chart = document.querySelector('.bar-chart');
        if (!chart) return;
        const tooltip = chart.querySelector('.chart-tooltip');
        const groups = [...chart.querySelectorAll('.bar-group')];
        const chartSeries = dashboardChartSeries();
        const hide = () => {
          tooltip.classList.remove('visible');
          tooltip.setAttribute('aria-hidden', 'true');
        };
        const show = group => {
          tooltip.innerHTML = `<strong>${safeText(group.dataset.period)}</strong>${chartSeries.map(series => `<div class="chart-tooltip-row"><span class="chart-tooltip-label"><i class="chart-tooltip-dot" style="background:${series.color}"></i>${safeText(series.label)}</span><span class="chart-tooltip-value">${safeText(group.dataset[series.key])}</span></div>`).join('')}`;
          tooltip.classList.add('visible');
          tooltip.setAttribute('aria-hidden', 'false');
          const chartRect = chart.getBoundingClientRect();
          const groupRect = group.getBoundingClientRect();
          const maxLeft = Math.max(8, chartRect.width - tooltip.offsetWidth - 8);
          const left = Math.min(Math.max(8, groupRect.left - chartRect.left + (groupRect.width / 2) - (tooltip.offsetWidth / 2)), maxLeft);
          tooltip.style.left = `${left}px`;
        };
        groups.forEach(group => {
          group.addEventListener('mouseenter', () => show(group));
          group.addEventListener('focus', () => show(group));
          group.addEventListener('mouseleave', hide);
          group.addEventListener('blur', hide);
        });
      }
  
      function metricCard(m) {
        const liveAttrs = m.live ? `data-live="true" data-live-step="${Number(m.liveStep) || 1}"` : '';
        const cardTag = m.page ? 'button' : 'div';
        const filterAttrs = m.filterKey ? `data-filter-key="${m.filterKey}" data-filter-value="${m.filterValue || ''}"` : '';
        return `<${cardTag} class="card figma-stat ${m.page ? 'metric-link' : ''}" ${m.page ? `type="button" data-page="${m.page}" ${filterAttrs} aria-label="Open ${safeText(m.label)} details" title="Open ${safeText(m.label)} details"` : ''}><div class="figma-stat-label">${icon(m.icon)}<span>${safeText(m.label)}</span></div><div class="figma-stat-value"><span class="live-counter" data-target="${Number(m.value) || 0}" data-suffix="${safeText(m.suffix || '')}" ${liveAttrs}>0${safeText(m.suffix || '')}</span></div><div class="figma-stat-note ${m.tone || ''}">${safeText(m.note || '')}</div></${cardTag}>`;
      }
  
      function renderDashboard() {
        const u = currentUser();
        const d = dashboardVisualData(u);
        const series = dashboardBarSeries(u);
        const chartSeries = dashboardChartSeries();
        const recent = [
          ['team', 'New team registered', 'Team Nyungwe joined the RCA Web Hackathon', '2 min ago'],
          ['bell', 'Announcement published', 'Pitch day information is now available', '1 hour ago'],
          ['send', 'Project submitted', 'Team Akagera uploaded final deliverables', '3 hours ago']
        ];
        const activeStage = hackathonStages.find(stage => stage.status === 'Active') || hackathonStages[0];
        const publishedPitches = pitches.filter(p => p.status === 'Published');
        const nextPitch = publishedPitches[0];
        const readyTeams = teams.filter(team => team.stage === 'Ready').length;
        const split = [
          ['Software', 14, '#2c5ddd'], ['AI / ML', 11, '#18b986'], ['Embedded / IoT', 8, '#ef7c27'], ['HealthTech', 6, '#8056e8'], ['Climate', 5, '#16acc1'], ['Other', 4, '#e84c4c']
        ];
        return `
          <div class="dashboard-head"><div><h2>${safeText(d.title)}</h2><p>${safeText(d.subtitle)}</p></div><span class="current-stage-pill" aria-label="Current hackathon stage: ${safeText(activeStage.label)}"><i class="live-dot"></i><span>Current stage</span><strong>${safeText(activeStage.label)}</strong><small>${safeText(activeStage.date)}</small></span></div>
          <div class="figma-stats">${d.metrics.map(metricCard).join('')}</div>
  
          <div class="dashboard-grid">
            <section class="card chart-card">
              <div class="dashboard-section-head"><div class="dashboard-section-title">${icon('score')} ${safeText(d.chartTitle)}</div><div class="chart-legend">${chartSeries.map(seriesItem => `<span class="legend-key"><i class="legend-swatch ${seriesItem.className}" style="background:${seriesItem.color}"></i>${safeText(seriesItem.label)}</span>`).join('')}</div></div>
              <div class="bar-chart" aria-label="${safeText(d.chartTitle)} chart">
                <div class="bar-y-labels"><span>120</span><span>90</span><span>60</span><span>30</span><span>0</span></div>
                ${series.map((values, i) => { const period = `Period ${i + 1}`; const aria = `${period}: ${chartSeries.map((seriesItem, index) => `${seriesItem.label} ${values[index]}`).join(', ')}`; return `<div class="bar-group" tabindex="0" data-period="${period}" ${chartSeries.map((seriesItem, index) => `data-${seriesItem.key}="${values[index]}"`).join(' ')} aria-label="${aria}">${chartSeries.map((seriesItem, index) => `<i class="bar ${seriesItem.className}" style="--h:${values[index]}%"></i>`).join('')}<span class="bar-label">${i + 1}</span></div>`; }).join('')}
                <div class="chart-tooltip" role="tooltip" aria-hidden="true"></div>
              </div>
            </section>
            <section class="card">
              <div class="dashboard-section-head"><div class="dashboard-section-title">${icon('bell')} Recent Activity</div></div>
              <div class="recent-list">${recent.map(r => `<div class="recent-item"><div class="recent-icon">${icon(r[0])}</div><div><strong>${safeText(r[1])}</strong><p>${safeText(r[2])}</p><time>${safeText(r[3])}</time></div></div>`).join('')}</div>
            </section>
          </div>
  
          <div class="dashboard-bottom">
            <section class="card dashboard-reference">
              <h3>Workspace summary</h3><p>Key operational references for this hackathon cycle.</p>
              <div class="reference-grid">
                <div class="reference-item"><span>Team readiness</span><strong>${readyTeams} of ${teams.length} ready</strong><small>${teams.length ? Math.round(readyTeams / teams.length * 100) : 0}% ready for the next stage</small></div>
                <div class="reference-item"><span>Presentation schedule</span><strong>${publishedPitches.length} published slots</strong><small>${nextPitch ? `${safeText(formatDate(nextPitch.date))} · ${safeText(nextPitch.time)}` : 'No published slot yet'}</small></div>
              </div>
            </section>
            <section class="card special-card">
              <h3>Project Track Split</h3><p>Active teams by specialization</p>
              <div class="donut-wrap"><div class="donut" aria-label="Project specialization donut chart"></div></div>
              <div class="special-list">${split.map(s => `<div class="special-row"><span class="special-name"><i class="special-dot" style="background:${s[2]}"></i>${safeText(s[0])}</span><b>${s[1]}</b></div>`).join('')}</div>
            </section>
          </div>`;
      }
  
      function startDashboardLiveCounters() {
        if (dashboardTicker) { clearInterval(dashboardTicker); dashboardTicker = null; }
        const counters = [...document.querySelectorAll('.live-counter')];
        counters.forEach(el => {
          const target = Number(el.dataset.target) || 0, suffix = el.dataset.suffix || '';
          const started = performance.now(), duration = 900;
          const tick = now => { const p = Math.min(1, (now - started) / duration); const eased = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(target * eased) + suffix; if (p < 1) requestAnimationFrame(tick); };
          requestAnimationFrame(tick);
        });
        let liveCounterIndex = 0;
        dashboardTicker = setInterval(() => {
          if (state.page !== 'dashboard') { clearInterval(dashboardTicker); dashboardTicker = null; return; }
          const liveCounters = [...document.querySelectorAll('.live-counter[data-live="true"]')];
          if (!liveCounters.length) return;
  
          // Medium-speed live updates: change one metric per cycle instead of all at once.
          const el = liveCounters[liveCounterIndex % liveCounters.length];
          liveCounterIndex++;
          const suffix = el.dataset.suffix || '';
          const step = Math.max(1, Number(el.dataset.liveStep) || 1);
          const old = Number(el.dataset.target) || 0, next = old + step;
          el.dataset.target = next;
          el.textContent = next + suffix;
          el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
        }, 8500);
      }
  
      function renderTeamRegistration() {
        const team = accessibleTeams()[0] || teams[0];
        const members = teamMembersFor(team);
        const mentors = users.filter(user => user.role === 'teacher');
        const sdgOptions = ['No Poverty', 'Good Health and Well-being', 'Quality Education', 'Gender Equality', 'Clean Water and Sanitation', 'Affordable and Clean Energy', 'Decent Work and Economic Growth', 'Industry, Innovation and Infrastructure', 'Reduced Inequalities', 'Sustainable Cities and Communities', 'Responsible Consumption and Production', 'Climate Action'];
        const sdgTags = team.sdgTags || ['Quality Education', 'Industry, Innovation and Infrastructure', 'Sustainable Cities and Communities'];
        return `
          ${pageHead('Team Registration', 'Register the project details and members that will represent your team.')}
          <div class="grid two-col">
            <section class="card">
              <div class="card-head"><div><h3>Project details</h3><p>Core information used during mentor review and evaluation.</p></div>${statusBadge(team.stage)}</div>
              <div class="registration-card-pad"><div class="form-grid"><div class="form-field"><label>Project name</label><input class="input" id="registrationProjectInput" value="${safeText(team.project)}"></div><div class="form-field"><label>Team name</label><input class="input" id="registrationTeamInput" value="${safeText(team.name)}"></div><div class="form-field full"><label>Project summary</label><textarea class="textarea">A practical student-led solution prepared for the RCA Hackathon evaluation cycle.</textarea></div><div class="form-field full"><label>SDG goals</label><div class="sdg-picker" id="registrationSdgPicker"><div class="sdg-selected" id="registrationSdgSelected">${sdgTags.map(tag => `<span class="sdg-chip" data-sdg-chip="${safeText(tag)}">${safeText(tag)}<button type="button" data-remove-sdg="${safeText(tag)}" title="Remove ${safeText(tag)}" aria-label="Remove ${safeText(tag)}">${icon('x')}</button></span>`).join('') || '<span class="sdg-empty">No SDG goals selected yet.</span>'}</div><div class="sdg-options" id="registrationSdgOptions">${sdgOptions.map(option => `<button type="button" class="sdg-option ${sdgTags.includes(option) ? 'selected' : ''}" data-add-sdg="${safeText(option)}">${safeText(option)}</button>`).join('')}</div></div><span class="help" id="sdgHelp">Choose up to 3 goals that align with your project. Remove a goal by clicking the x on its tag.</span></div></div>
                <div class="registration-members"><div class="registration-section-head"><div><h4>Team members</h4><p>Add students who already have accounts in the portal.</p></div><button class="btn soft small" type="button" id="addRegistrationMemberBtn">${icon('plus')} Add member</button></div><div class="registration-member-list" id="registrationMemberList">${members.map((member, index) => { const student = users.find(user => user.role === 'student' && user.name === member.name); return `<div class="registration-member-row"><input class="input registration-member-name" aria-label="Member ${index + 1} full name" list="registrationStudentNames" placeholder="Full name" value="${safeText(member.name)}"><input class="input registration-member-email" aria-label="Member ${index + 1} school email" list="registrationStudentEmails" type="email" placeholder="School email" value="${safeText(student?.email || member.email || '')}"><button class="remove-member-btn" type="button" data-remove-registration-member title="Remove member" aria-label="Remove member">${icon('trash')}</button></div>`; }).join('')}</div><datalist id="registrationStudentNames">${users.filter(user => user.role === 'student').map(student => `<option value="${safeText(student.name)}">${safeText(student.email)}</option>`).join('')}</datalist><datalist id="registrationStudentEmails">${users.filter(user => user.role === 'student').map(student => `<option value="${safeText(student.email)}">${safeText(student.name)}</option>`).join('')}</datalist></div>
                <div class="mentor-registration"><div class="registration-section-head"><div><h4>Team mentor</h4><p>Type a name and choose a mentor who already exists in the portal.</p></div><span class="badge accent">Required</span></div><div class="mentor-fields"><div class="form-field"><label for="registrationMentorInput">Mentor name</label><input class="input" id="registrationMentorInput" list="registrationMentorNames" placeholder="Start typing a mentor name" value="${safeText(team.mentor || '')}"><datalist id="registrationMentorNames">${mentors.map(mentor => `<option value="${safeText(mentor.name)}">${safeText(mentor.email || '')}</option>`).join('')}</datalist></div><div class="form-field"><label for="registrationMentorEmail">Mentor email</label><input class="input registration-mentor-email" id="registrationMentorEmail" type="email" readonly value="${safeText(mentors.find(mentor => mentor.name === team.mentor)?.email || '')}"></div></div><span class="help">Mentor email is filled from the registered account and cannot be changed by students.</span></div>
              </div>
            </section>
            <section class="card registration-summary-card"><div class="card-head"><div><h3>Registration status</h3><p>Your submission readiness.</p></div></div><div class="card-pad"><div class="score-total"><strong>Team members</strong><b id="registrationMemberCount">${members.length}</b></div><div class="score-total"><strong>Assigned mentor</strong><div><b style="font-size:13px" id="registrationMentorSummary">${safeText(team.mentor || 'Not selected')}</b><span class="registration-summary-email" id="registrationSummaryEmail">${safeText(mentors.find(mentor => mentor.name === team.mentor)?.email || '')}</span></div></div><div class="score-total"><strong>Readiness</strong><b style="font-size:13px">${safeText(team.stage)}</b></div><button class="btn primary" style="width:100%;margin-top:14px" id="saveRegistrationBtn">${icon('save')} Save registration</button></div></section>
          </div>`;
      }
  
      function teamMembersFor(team) {
        const extraByTeam = {
          'Team Akagera': ['Aline Mukamana', 'Ineza Uwase', 'Brian Ndayishimiye', 'Diane Mukamana', 'Kevin Mugisha'],
          'Team Virunga': ['Kevin Habimana', 'Alice Uwase', 'Eric Niyonzima Jr.', 'Diane Mukamana'],
          'Team Nyungwe': ['Nadine Uwera', 'Clarisse Iradukunda', 'Mugisha Yves', 'Sarah Ishimwe', 'Patrick Nshimiyimana'],
          'Team Kivu': ['Yves Nkurunziza', 'Linda Uwimana', 'Emmanuel Habineza', 'Grace Umutoni']
        };
        if (team.memberDetails?.length) return team.memberDetails.map(member => ({ name: member.name, role: member.role || 'Member' }));
        const names = extraByTeam[team.name] || [team.lead, 'Alice Uwase', 'Eric Niyonzima Jr.', 'Diane Mukamana', 'Kevin Mugisha'].slice(0, team.members);
        return names.slice(0, team.members).map((name, i) => ({ name, role: i === 0 ? 'Team Lead' : 'Member' }));
      }
  
      function renderMyTeam() {
        const team = accessibleTeams()[0];
        if (!team) return `${pageHead('My Team', 'Review your registered project and team members.')}<div class="empty"><strong>No team registered</strong><span>Your team will appear here after registration.</span></div>`;
        const members = teamMembersFor(team);
        const sdgTags = team.sdgTags || ['Quality Education', 'Industry, Innovation and Infrastructure', 'Sustainable Cities and Communities'];
        return `
          ${pageHead('My Team', 'Review your registered project and team members.')}
          <section class="card"><div class="team-profile-hero"><div class="team-profile-icon">${avatarIcon()}</div><div class="team-profile-copy"><h3>${safeText(team.project)}</h3><div class="team-tags">${sdgTags.map(tag => `<span class="badge ${tag === 'Climate Action' ? 'success' : 'warning'}">${safeText(tag)}</span>`).join('')}${statusBadge(team.stage)}</div><p>${safeText(team.project)} is the team’s registered student-led project. This workspace keeps the project summary, members, mentor and registration information together without exposing unnecessary technical IDs.</p></div></div></section>
          <div class="team-summary-grid">
            <section class="card team-summary-card"><span>Team Lead</span><strong>${safeText(team.lead)}</strong><small>Responsible for official submission</small></section>
            <section class="card team-summary-card"><span>Members</span><strong>${team.members} / ${team.members}</strong><small>Maximum team size reached</small></section>
            <section class="card team-summary-card"><span>Registration</span><strong style="color:#14a66f">Submitted</strong><small>Registered for the active cycle</small></section>
          </div>
          <div class="team-detail-grid">
            <section class="card"><div class="card-head"><div><h3>${icon('users')} Team Members</h3><p>Select a member to view their resume.</p></div></div><div class="member-list">${members.map((m, i) => `<div class="member-row"><div class="mini-avatar">${avatarIcon()}</div><div class="member-copy"><strong>${safeText(m.name)}</strong><span>${safeText(m.role)}</span></div><button class="btn small member-resume-btn" type="button" data-team-member-id="${safeText(team.id)}" data-team-member-index="${i}" aria-label="View ${safeText(m.name)} resume">${icon('eye')} Resume</button></div>`).join('')}</div></section>
            <section class="card"><div class="card-head"><div><h3>${icon('file')} Project Details</h3></div></div><dl class="detail-list clean"><div class="detail-row"><dt>${icon('file')} Project Name</dt><dd>${safeText(team.project)}</dd></div><div class="detail-row"><dt>${icon('calendar')} Submitted</dt><dd>Aug 10, 2026</dd></div><div class="detail-row"><dt>${icon('check')} Status</dt><dd><span class="badge success">Accepted</span></dd></div><div class="detail-row"><dt>${icon('user')} Mentor</dt><dd>${safeText(team.mentor)}</dd></div></dl></section>
          </div>`;
      }
  
      function renderMentorInfo() {
        const team = accessibleTeams()[0] || teams[0];
        const mentor = users.find(u => u.name === team.mentor) || { name: team.mentor, email: 'mentor@rca.ac.rw' };
        return `
          ${pageHead('Mentor Info', 'View your assigned mentor and contact them when you need guidance.')}
          <section class="card"><div class="mentor-hero"><div class="mentor-person"><div class="mentor-avatar">${avatarIcon()}</div><div class="mentor-copy"><h3>${safeText(mentor.name)}</h3><span class="badge success">Assigned Mentor</span><p>Mentor for ${safeText(team.name)}</p><div class="mentor-contact">${icon('mail')} ${safeText(mentor.email || 'mentor@rca.ac.rw')}</div><div class="mentor-contact">${icon('phone')} +250 788 123 456</div></div></div><div class="mentor-actions"><button class="btn primary" data-page="messages">${icon('message')} Send Message</button><button class="btn" data-page="support">${icon('help')} Ask Support</button></div></div></section>
          <div class="info-strip">${icon('info')} Your mentor was assigned on Aug 8, 2026.</div>
          <div class="mentor-lower">
            <section class="card"><div class="card-head"><div><h3>${icon('user')} Mentor Overview</h3></div></div><div class="overview-rows"><div class="overview-row"><div class="overview-icon">${icon('team')}</div><span>Team</span><strong>${safeText(team.name)}</strong></div><div class="overview-row"><div class="overview-icon">${icon('score')}</div><span>Expertise</span><strong>${safeText(team.category)}, Project Guidance</strong></div><div class="overview-row"><div class="overview-icon">${icon('calendar')}</div><span>Availability</span><strong>Mon – Fri, 9:00 AM – 5:00 PM</strong></div><div class="overview-row"><div class="overview-icon">${icon('mail')}</div><span>Preferred Contact</span><strong>Email</strong></div></div></section>
            <section class="card"><div class="card-head"><div><h3>${icon('file')} Guidance Notes</h3></div></div><ul class="guidance-list"><li>Reach out to your mentor for project questions and guidance.</li><li>Confirm pitch preparation and feedback with your mentor.</li><li>Use Support for official hackathon questions; any authorized teacher can respond.</li></ul></section>
          </div>`;
      }
  
      function renderAssignedTeams() {
        const base = renderTeams();
        if (!has('mentor_assignment.request')) return base;
        return `${base}<section class="card mentor-request-cta"><div><h3>Need a different mentor?</h3><p>Submit a short reason for an administrator to review. Your current mentor stays assigned until the request is approved.</p></div><button class="btn primary" id="requestMentorChangeBtn">${icon('link')} Request mentor change</button></section>`;
      }
  
      function renderAssignedEvaluations() {
        const list = assignedEvaluations();
        const p = paginate(list, state.pagination.assignedEvaluations, 5);
        return `
          ${pageHead('Assigned Evaluations', 'Teams currently assigned to your evaluation panel.')}
          <section class="card"><div class="table-scroll"><table><thead><tr><th>Team</th><th>Project</th><th>Pitch</th><th>Score status</th><th></th></tr></thead><tbody>${p.items.map((t, i) => `<tr><td><strong>${safeText(t.name)}</strong><div class="subtle">${safeText(t.category)}</div></td><td>${safeText(t.project)}</td><td>${pitches[p.start + i]?.time || '—'}<div class="subtle">${pitches[p.start + i]?.room || 'Room TBA'}</div></td><td>${statusBadge(scores[t.name]?.status || 'Pending')}</td><td><button class="btn small" data-page="scoring">Open scoring</button></td></tr>`).join('')}</tbody></table></div>${paginationHtml(p, 'assignedEvaluations')}</section>`;
      }
  
      function renderHandoff() {
        return `
          ${pageHead('Handoff Feed', 'Follow the presentation order and know exactly when your team should be ready.')}
          <div class="grid two-col"><section class="card"><div class="card-head"><div><h3>Live handoff activity</h3><p>Presentation movement for the current session.</p></div><span class="badge accent">Live</span></div><div class="activity-list">${[['check', 'AgroTech AI completed', 'Handoff completed successfully.', '1:48 PM'], ['calendar', 'MediLink presenting now', 'Main stage presentation is in progress.', '1:52 PM'], ['arrowRight', 'EcoVision is next', 'Your team should prepare near the stage.', 'Now'], ['clock', 'AquaPure waiting', 'Queued after EcoVision.', 'Upcoming']].map(a => `<div class="activity"><div class="activity-dot">${icon(a[0])}</div><div><strong>${a[1]}</strong><p>${a[2]}</p><time>${a[3]}</time></div></div>`).join('')}</div></section><section class="card"><div class="card-head"><div><h3>Your next step</h3><p>EcoVision · Pitch #3</p></div></div><div class="card-pad"><div class="stat-value" style="margin-top:0">2:30 PM</div><div class="stat-label">Main Auditorium · 15 minutes</div><div class="progress-wrap"><div class="progress-track"><div class="progress-bar" style="width:34%"></div></div><div class="progress-value">2/6</div></div><button class="btn primary" data-page="schedule" style="width:100%;margin-top:18px">View full pitch order</button></div></section></div>`;
      }
  
      function renderAnnouncements() {
        const actions = has('announcements.manage') ? `<button class="btn primary" id="newAnnouncementBtn">${icon('plus')} New announcement</button>` : '';
        const p = paginate(announcements, state.pagination.announcements, 6);
        return `${pageHead('Announcements', 'Important notices for participants, mentors and evaluators.', actions)}<section class="card"><div class="activity-list">${p.items.map(a => `<div class="activity"><div class="activity-dot">${icon('bell')}</div><div><strong>${safeText(a.title)}</strong><p>${safeText(a.body)}</p><time>${safeText(a.time)}</time></div>${has('announcements.manage') ? `<button class="ghost-action danger-icon" data-delete-announcement="${a.id}" aria-label="Delete ${safeText(a.title)}">${icon('trash')}</button>` : ''}</div>`).join('') || '<div class="empty"><strong>No announcements</strong><span>Publish an announcement to see it here.</span></div>'}</div>${paginationHtml(p, 'announcements')}</section>`;
      }
  
      function renderEvaluationTeam() {
        const evaluators = users.filter(u => u.role === 'evaluator' || (u.role === 'teacher' && permissionsFor(u).includes('scoring.view')));
        const p = paginate(evaluators, state.pagination.evaluationTeam, 6);
        const actions = has('users.manage') ? `<button class="btn primary" id="addEvaluatorBtn">${icon('plus')} Add evaluator</button>` : '';
        return `${pageHead('Evaluation Team', 'People participating in project scoring and panel assignments.', actions)}<section class="card"><div class="card-head"><div><h3>Evaluator directory</h3><p>Add evaluators and review who currently has access to project scoring.</p></div><span class="badge neutral">${evaluators.length} evaluators</span></div><div class="table-scroll"><table><thead><tr><th>Evaluator</th><th>Role</th><th>Assignment</th><th>Access</th></tr></thead><tbody>${p.items.map(u => `<tr><td><div class="name-cell"><div class="mini-avatar">${avatarIcon()}</div><div><strong>${safeText(u.name)}</strong><div class="subtle">${safeText(u.email)}</div></div></div></td><td>${safeText(roleNames[u.role])}</td><td>${safeText(u.team)}</td><td><span class="badge success">Scoring enabled</span></td></tr>`).join('')}</tbody></table></div>${paginationHtml(p, 'evaluationTeam')}</section>`;
      }
  
      function messageVisibleToUser(m, user) {
        return user.role === 'admin' || m.to === 'All participants' || m.to === effectiveRoleLabel(user) || m.to === user.name || m.from === user.name || (user.role === 'student' && m.to === 'Team Akagera') || (user.role === 'teacher' && (m.to === 'Teachers / Mentors' || m.from === user.name)) || (user.role === 'evaluator' && m.to === 'Evaluators');
      }
  
      function chatCounterpart(m, user) {
        if (m.from === user.name) return m.to;
        return m.from;
      }
  
      function chatKey(m, user) {
        return `chat:${chatCounterpart(m, user)}`;
      }
  
      function renderMessages() {
        const user = currentUser();
        const q = (state.filters.messages || '').trim().toLowerCase();
        const visible = messages.filter(m => messageVisibleToUser(m, user));
        const grouped = new Map();
        visible.forEach(m => {
          const key = chatKey(m, user), counterpart = chatCounterpart(m, user);
          if (!grouped.has(key)) grouped.set(key, { key, counterpart, items: [], unread: false, lastTime: m.time });
          const g = grouped.get(key); g.items.push(m); g.unread = g.unread || Boolean(m.unread && m.from !== user.name); g.lastTime = m.time;
        });
        let threads = [...grouped.values()];
        if (q) threads = threads.filter(t => [t.counterpart, ...t.items.map(m => `${m.subject} ${m.body}`)].join(' ').toLowerCase().includes(q));
        if (!threads.length) state.selectedChatKey = null;
        if (!state.selectedChatKey || !threads.some(t => t.key === state.selectedChatKey)) state.selectedChatKey = threads[0]?.key || null;
        const active = threads.find(t => t.key === state.selectedChatKey) || null;
        if (active) active.items.forEach(m => { if (m.from !== user.name) m.unread = false; });
        const canSend = has('messages.send');
        return `
          ${pageHead('Messages', 'Direct and role-based conversations available to your account.', canSend ? `<button class="btn primary" id="newMessageBtn">${icon('plus')} New conversation</button>` : '')}
          <section class="card chat-shell">
            <aside class="chat-list">
              <div class="chat-list-head">
                <div class="chat-list-title"><strong>Conversations</strong><span class="badge neutral">${threads.length}</span></div>
                <div class="search-wrap">${icon('search')}<input class="input" id="messageSearch" placeholder="Search conversations…" value="${safeText(state.filters.messages || '')}"></div>
              </div>
              <div class="chat-thread-list">
                ${threads.map(t => { const last = t.items[t.items.length - 1]; return `<button class="chat-thread ${t.key === state.selectedChatKey ? 'active' : ''}" data-chat-thread="${safeText(t.key)}"><div class="mini-avatar">${avatarIcon()}</div><div class="chat-thread-copy"><strong>${safeText(t.counterpart)}</strong><span>${safeText(truncate(last.body, 52))}</span></div><div class="chat-thread-meta"><span>${safeText(last.time)}</span>${t.unread ? '<span class="unread-dot"></span>' : ''}</div></button>`; }).join('') || `<div class="empty"><strong>No conversations</strong><span>No messages are currently visible to this account.</span></div>`}
              </div>
            </aside>
            <div class="chat-panel">
              ${active ? `
                <div class="chat-header"><div class="chat-person"><div class="mini-avatar">${avatarIcon()}</div><div><strong>${safeText(active.counterpart)}</strong><span>${active.counterpart === 'All participants' ? 'Broadcast conversation' : 'Hackathon conversation'}</span></div></div><button class="ghost-action" title="Conversation details">${icon('moreHorizontal')}</button></div>
                <div class="chat-body" id="chatBody"><div class="chat-day">Recent messages</div>${active.items.map(m => { const outgoing = m.from === user.name; return `<div class="bubble-row ${outgoing ? 'outgoing' : 'incoming'}"><div class="bubble-avatar">${avatarIcon()}</div><div class="bubble"><p>${safeText(m.body)}</p><div class="bubble-meta">${safeText(m.time)}${m.subject && m.subject !== 'Chat' ? ` · ${safeText(m.subject)}` : ''}</div></div></div>`; }).join('')}</div>
                ${canSend ? `<div class="chat-composer"><button class="ghost-action" id="chatAttachBtn" title="Attach file">${icon('paperclip')}</button><textarea class="textarea" id="chatComposer" placeholder="Write a message to ${safeText(active.counterpart)}…"></textarea><button class="btn primary chat-send" id="chatSendBtn" title="Send message">${icon('send')}</button></div>` : ''}
              `: `<div class="chat-empty"><div><div style="margin-bottom:8px">${icon('message')}</div><strong>No conversation selected</strong><div class="subtle" style="margin-top:4px">Choose a conversation or start a new one.</div></div></div>`}
            </div>
          </section>`;
      }
  
      function renderUserManagement() {
        if (!has('users.manage')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>User Management requires administrative permission.</span></div>`;
        const q = state.filters.users.toLowerCase();
        const filtered = users.filter(u => (state.filters.userRole === 'all' || u.role === state.filters.userRole) && (!q || [u.name, u.email, roleNames[u.role], effectiveRoleLabel(u)].join(' ').toLowerCase().includes(q)));
        const p = paginate(filtered, state.pagination.users, 7);
        return `
          ${pageHead('User Management', 'Filter users by role, then select a student to see their team and short resume.', `<button class="btn primary" id="inviteUserBtn">${icon('plus')} Invite user</button>`)}
          <div class="grid stats-grid">${statCard('users', users.filter(u => u.role === 'student').length, 'Students', '', 'student')}${statCard('team', users.filter(u => u.role === 'teacher').length, 'Teachers', '', 'teacher')}${statCard('score', users.filter(u => u.role === 'evaluator').length, 'Evaluators', '', 'evaluator')}${statCard('shield', users.filter(u => u.role === 'admin').length, 'Super admins', '', 'admin')}</div>
              <section class="card user-management-table" id="userManagementTable"><div class="table-tools figma-tools"><div class="search-wrap">${icon('search')}<input class="input" id="userManagementSearch" placeholder="Search name, email or role…" value="${safeText(state.filters.users)}"></div><button class="btn" id="exportUsersBtn">${icon('download')} Export</button><div class="filter-wrap"><button class="btn" data-filter-toggle="userFilters">${icon('filter')} Filters</button><div class="filter-popover" id="userFilters"><h4>Filter users</h4><label>Role</label><select class="select" id="userRoleFilter"><option value="all">All roles</option><option value="student" ${state.filters.userRole === 'student' ? 'selected' : ''}>Students</option><option value="teacher" ${state.filters.userRole === 'teacher' ? 'selected' : ''}>Teachers / Mentors</option><option value="evaluator" ${state.filters.userRole === 'evaluator' ? 'selected' : ''}>Evaluators</option><option value="admin" ${state.filters.userRole === 'admin' ? 'selected' : ''}>Super Admins</option></select></div></div></div><div class="table-scroll"><table><thead><tr><th>User / resume</th><th>Role</th><th>Context</th><th>Effective permissions</th><th>Action</th></tr></thead><tbody>
            ${p.items.map(u => { return `<tr><td><button class="user-profile-link" data-user-profile="${u.id}" aria-label="View ${safeText(u.name)} profile"><div class="mini-avatar">${avatarIcon()}</div><div><strong>${safeText(u.name)}</strong><div class="subtle">${safeText(u.email)}</div></div></button></td><td>${safeText(effectiveRoleLabel(u))}</td><td>${safeText(u.team)}</td><td>${permissionsFor(u).length}</td><td><div class="row-actions">${u.role === 'student' ? `<button class="btn small" data-user-profile="${u.id}">${icon('eye')} Resume</button>` : ''}<button class="btn small" data-user-access="${u.id}">Manage access</button>${u.id !== currentUser().id ? `<button class="ghost-action danger-icon" data-delete-user="${u.id}" aria-label="Delete ${safeText(u.name)}">${icon('trash')}</button>` : ''}</div></td></tr>`; }).join('') || `<tr><td colspan="5"><div class="empty"><strong>No users found</strong><span>Try changing the search or filters.</span></div></td></tr>`}
          </tbody></table></div>${paginationHtml(p, 'users')}</section>`;
      }
  
      function renderStudentProfile() {
        const user = currentUser();
        if (user.role !== 'student' || !has('student_profile.edit')) return `<div class="empty">${icon('lock')}<strong>Student profile unavailable</strong><span>This workspace is available to student accounts with profile access.</span></div>`;
        const profile = studentProfileFor(user);
        return `${pageHead('My Student Profile', 'Keep a short student resume available to authorized administrators and mentors.')}
          <div class="student-profile-layout">
            <section class="card"><div class="card-head"><div><h3>Profile details</h3><p>Add the information you want the hackathon team to use when supporting you.</p></div></div><div class="card-pad"><div class="form-grid">
              <div class="form-field"><label for="studentClassInput">Class / year</label><input class="input" id="studentClassInput" value="${safeText(profile.classLevel)}" placeholder="Year 3"></div>
              <div class="form-field"><label for="studentInterestsInput">Interests</label><input class="input" id="studentInterestsInput" value="${safeText(profile.interests)}" placeholder="AI, design, climate…"></div>
              <div class="form-field full"><label for="studentSkillsInput">Skills</label><input class="input" id="studentSkillsInput" value="${safeText(profile.skills)}" placeholder="Languages, tools or strengths"></div>
              <div class="form-field full"><label for="studentBioInput">Short resume</label><textarea class="textarea" id="studentBioInput" placeholder="Tell the team a little about your interests and goals.">${safeText(profile.bio)}</textarea></div>
              <div class="form-field full"><label for="studentContributionsInput">What I worked on</label><textarea class="textarea" id="studentContributionsInput" placeholder="Describe your contribution to the team project.">${safeText(profile.contributions)}</textarea></div>
              <div class="form-field full"><label for="studentHelpInput">Support I need</label><textarea class="textarea" id="studentHelpInput" placeholder="What kind of mentor or team support would help you?">${safeText(profile.helpNeeded)}</textarea></div>
            </div><button class="btn primary" id="saveStudentProfileBtn" style="margin-top:14px">${icon('save')} Save profile</button></div></section>
            <section class="card student-resume"><div class="student-resume-head"><div class="avatar">${avatarIcon()}</div><div><strong>${safeText(user.name)}</strong><span>${safeText(profile.classLevel)} · ${safeText(user.team)}</span></div></div><div class="resume-block"><h4>About this student</h4><p>${safeText(profile.bio)}</p></div><div class="resume-block"><h4>What this student worked on</h4><p>${safeText(profile.contributions)}</p></div><div class="resume-block"><h4>Interests</h4><p>${safeText(profile.interests)}</p></div><div class="resume-block"><h4>Skills</h4><p>${safeText(profile.skills)}</p></div><div class="resume-block"><h4>Support needs</h4><p>${safeText(profile.helpNeeded)}</p></div></section>
          </div>`;
      }
  
      function renderStudentProfiles() {
        if (!has('student_profile.view')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>Student Profiles requires student profile permission.</span></div>`;
        const students = users.filter(user => user.role === 'student');
        const p = paginate(students, state.pagination.studentProfiles, 6);
        return `${pageHead('Student Profiles', 'Review a concise student resume, including class, interests, skills, contributions and support needs.')}
          <div class="grid stats-grid">${statCard('users', students.length, 'Student profiles', '')}${statCard('team', students.filter(user => studentProfileFor(user).classLevel !== 'Not added').length, 'Profiles started', '')}${statCard('help', students.filter(user => studentProfileFor(user).helpNeeded !== 'No support request added.').length, 'Support notes', '')}</div>
          <section class="card"><div class="card-head"><div><h3>Student resume directory</h3><p>Open a student to view the full profile and current team context.</p></div></div><div class="table-scroll"><table><thead><tr><th>Student</th><th>Class / year</th><th>Interests</th><th>Skills</th><th>Team</th><th></th></tr></thead><tbody>${p.items.map(user => { const profile = studentProfileFor(user); return `<tr><td><button class="user-profile-link" data-user-profile="${user.id}" aria-label="View ${safeText(user.name)} resume"><div class="mini-avatar">${avatarIcon()}</div><div><strong>${safeText(user.name)}</strong><div class="subtle">${safeText(user.email)}</div></div></button></td><td>${safeText(profile.classLevel)}</td><td>${safeText(profile.interests)}</td><td>${safeText(profile.skills)}</td><td>${safeText(user.team)}</td><td><button class="btn small" data-user-profile="${user.id}">${icon('eye')} View resume</button></td></tr>`; }).join('')}</tbody></table></div>${paginationHtml(p, 'studentProfiles')}</section>`;
      }
  
      function reportSubnav(active) {
        const links = [['reports', 'Overview'], ['reportStudents', 'Student Activity'], ['reportMentors', 'Teacher & Mentor'], ['reportEvaluators', 'Evaluator Activity'], ['hackathonHistory', 'Past Hackathons']];
        return `<nav class="report-sublinks" aria-label="Report sections">${links.map(([id, label]) => `<button class="report-sublink ${active === id ? 'active' : ''}" type="button" data-page="${id}">${label}</button>`).join('')}</nav>`;
      }
  
      function reportStatCard(iconName, value, label, note, page) {
        return `<button class="card report-stat-card" type="button" data-page="${page}" aria-label="Open ${safeText(label)} report"><div class="stat-top"><div class="stat-icon">${icon(iconName)}</div></div><div class="stat-value">${safeText(value)}</div><div class="stat-label">${safeText(label)}</div><span class="stat-note">${safeText(note)}</span><span class="stat-link">Open details ${icon('arrowRight')}</span></button>`;
      }
  
      function reportPage(title, description, active, content, actions = '') {
        return `${pageHead(title, description, actions)}${reportSubnav(active)}${content}`;
      }
  
      function reportWorkspaceData() {
        const students = users.filter(user => user.role === 'student');
        const mentors = users.filter(user => user.role === 'teacher');
        const evaluators = users.filter(user => user.role === 'evaluator' || (user.role === 'teacher' && has('evaluations.assigned.view', user)));
        const ranked = rankedTeams();
        const scored = ranked.filter(team => team.score !== null);
        const average = scored.length ? scored.reduce((sum, team) => sum + team.score, 0) / scored.length : 0;
        const submitted = Object.values(scores).filter(score => score.status === 'Submitted').length;
        const pending = Object.values(scores).filter(score => score.status !== 'Submitted').length;
        const activeStage = hackathonStages.find(stage => stage.status === 'Active') || hackathonStages[0];
        const classCounts = students.reduce((acc, user) => { const key = studentProfileFor(user).classLevel; acc[key] = (acc[key] || 0) + 1; return acc; }, {});
        const completedProfiles = students.filter(user => studentProfileFor(user).classLevel !== 'Not added').length;
        const assignedTeams = teams.filter(team => team.mentor).length;
        return { students, mentors, evaluators, ranked, scored, average, submitted, pending, activeStage, classCounts, completedProfiles, assignedTeams, publishedPitches: pitches.filter(pitch => pitch.status === 'Published'), openSupport: clarifications.filter(item => item.status === 'Open') };
      }
  
      function renderReports() {
        if (currentUser().role !== 'admin' && !has('reports.view')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>Reports are available to administrators with report access.</span></div>`;
        const d = reportWorkspaceData();
        const reportAction = has('reports.export') ? `<button class="btn primary" id="exportReportsBtn">${icon('download')} Export report</button>` : '';
        const stageRows = hackathonStages.map(stage => { const progress = stage.status === 'Complete' ? 100 : stage.status === 'Active' ? 68 : 15; return `<div class="report-stage-row"><strong>${safeText(stage.label)}</strong><div><div class="report-progress"><i style="width:${progress}%"></i></div><span>${safeText(stage.date)}</span></div><span>${safeText(stage.status)}</span></div>`; }).join('');
        const rankedRows = d.ranked.slice(0, 8).map((team, index) => `<div class="rank-row"><div class="rank-number">${team.score === null ? '—' : index + 1}</div><div class="rank-copy"><strong>${safeText(team.name)}</strong><span>${safeText(team.project)} · ${safeText(team.phase)}</span></div><div class="rank-score">${team.score === null ? '—' : team.score.toFixed(1)}</div></div>`).join('');
        return reportPage('Reports', 'A complete cross-portal view of participation, mentorship, evaluation, stages and outcomes.', 'reports', `
          <div class="report-kpis">
            ${reportStatCard('users', d.students.length, 'Student activity', 'Profiles, classes and support', 'reportStudents')}
            ${reportStatCard('team', d.mentors.length, 'Teacher & mentor activity', 'Assignments and pitch coverage', 'reportMentors')}
            ${reportStatCard('score', d.evaluators.length, 'Evaluator activity', 'Panels and scoring progress', 'reportEvaluators')}
            ${reportStatCard('team', teams.length, 'Registered teams', 'Open ranked team management', 'teams')}
            ${reportStatCard('calendar', d.publishedPitches.length, 'Published pitches', 'Open the presentation schedule', 'schedule')}
            ${reportStatCard('help', d.openSupport.length, 'Open support requests', 'Review questions across portals', 'support')}
            ${reportStatCard('trophy', d.average.toFixed(1), 'Average score', 'Open published outcomes', 'results')}
            ${reportStatCard('calendar', d.activeStage.label, 'Current stage', 'Open hackathon stage setup', 'eventSetup')}
          </div>
          <div class="report-overview-grid">
            <section class="card report-overview-card"><div class="card-head"><div><h3>${icon('users')} Student portal data</h3><p>What students have entered, registered and requested.</p></div><button class="report-section-link" data-page="reportStudents">Full report ${icon('arrowRight')}</button></div><div class="card-pad">
              <div class="report-data-row"><div><strong>Profile completion</strong><span>${d.completedProfiles} of ${d.students.length} students added class and resume details.</span></div><b>${d.students.length ? Math.round(d.completedProfiles / d.students.length * 100) : 0}%</b></div>
              <div class="report-data-row"><div><strong>Class distribution</strong><span>${Object.entries(d.classCounts).map(([key, value]) => `${key}: ${value}`).join(' · ') || 'No class data yet'}</span></div><b>${d.students.length}</b></div>
              <div class="report-data-row"><div><strong>Team registration</strong><span>Students connected to a current team record.</span></div><b>${d.students.filter(user => teams.some(team => team.name === user.team)).length}</b></div>
              <div class="report-data-row"><div><strong>Support needs</strong><span>Student-facing support requests currently open.</span></div><b>${d.openSupport.length}</b></div>
              <button class="btn small" data-page="studentProfiles">Open student resumes</button>
            </div></section>
            <section class="card report-overview-card"><div class="card-head"><div><h3>${icon('team')} Teacher & mentor data</h3><p>Mentor assignments, team coverage and communication workload.</p></div><button class="report-section-link" data-page="reportMentors">Full report ${icon('arrowRight')}</button></div><div class="card-pad">
              <div class="report-data-row"><div><strong>Mentor accounts</strong><span>Teachers and mentors registered in the portal.</span></div><b>${d.mentors.length}</b></div>
              <div class="report-data-row"><div><strong>Teams with mentors</strong><span>Current teams with an assigned teacher or mentor.</span></div><b>${d.assignedTeams}/${teams.length}</b></div>
              <div class="report-data-row"><div><strong>Published pitch coverage</strong><span>Teams with a published presentation slot.</span></div><b>${d.publishedPitches.length}</b></div>
              <div class="report-data-row"><div><strong>Open questions</strong><span>Requests needing a response from a support role.</span></div><b>${d.openSupport.length}</b></div>
              <button class="btn small" data-page="mentorAssignment">Review mentor assignments</button>
            </div></section>
            <section class="card report-overview-card"><div class="card-head"><div><h3>${icon('score')} Evaluator portal data</h3><p>Panel membership, scoring completion and current outcomes.</p></div><button class="report-section-link" data-page="reportEvaluators">Full report ${icon('arrowRight')}</button></div><div class="card-pad">
              <div class="report-data-row"><div><strong>Evaluation panel</strong><span>Evaluators plus teachers granted evaluator access.</span></div><b>${d.evaluators.length}</b></div>
              <div class="report-data-row"><div><strong>Submitted evaluations</strong><span>Completed score records in the current cycle.</span></div><b>${d.submitted}</b></div>
              <div class="report-data-row"><div><strong>Pending evaluations</strong><span>Score records still awaiting submission.</span></div><b>${d.pending}</b></div>
              <div class="report-data-row"><div><strong>Average published score</strong><span>Average across the ranked outcomes.</span></div><b>${d.average.toFixed(1)}/100</b></div>
              <button class="btn small" data-page="scoring">Open scoring workspace</button>
            </div></section>
            <section class="card report-overview-card"><div class="card-head"><div><h3>${icon('settings')} Admin operations data</h3><p>Accounts, schedule, stage controls, announcements and audit history.</p></div><button class="report-section-link" data-page="userManagement">Full report ${icon('arrowRight')}</button></div><div class="card-pad">
              <div class="report-data-row"><div><strong>Active portal accounts</strong><span>Students, teachers, evaluators and administrators.</span></div><b>${users.length}</b></div>
              <div class="report-data-row"><div><strong>Current stage</strong><span>${safeText(d.activeStage.description)}</span></div><b>${safeText(d.activeStage.label)}</b></div>
              <div class="report-data-row"><div><strong>Announcements</strong><span>Published notices available to participants.</span></div><b>${announcements.length}</b></div>
              <div class="report-data-row"><div><strong>Audit entries</strong><span>Recent administrative and permission activity.</span></div><b>${auditEntries.length}</b></div>
              <button class="btn small" data-page="audit">Open audit log</button>
            </div></section>
          </div>
          <div class="grid two-col" style="margin-top:16px"><section class="card"><div class="card-head"><div><h3>Stage progress</h3><p>Ideation, prototype delivery and final awarding timeline.</p></div><button class="report-section-link" data-page="eventSetup">Manage stages ${icon('arrowRight')}</button></div><div class="card-pad">${stageRows}</div></section><section class="card"><div class="card-head"><div><h3>Ranked teams</h3><p>All current teams ordered by their latest submitted score.</p></div><button class="report-section-link" data-page="teams">View all teams ${icon('arrowRight')}</button></div><div class="ranking-list">${rankedRows}</div></section></div>`, reportAction);
      }
  
      function renderReportStudents() {
        if (currentUser().role !== 'admin' && !has('reports.view')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>Student activity reports require report access.</span></div>`;
        const d = reportWorkspaceData();
        const classRows = Object.entries(d.classCounts).map(([key, value]) => `<div class="report-data-row"><div><strong>${safeText(key)}</strong><span>Students currently listed in this class/year.</span></div><b>${value}</b></div>`).join('');
        const p = paginate(d.students, state.pagination.reportStudents, 6);
        const studentRows = p.items.map(user => { const profile = studentProfileFor(user); const team = teams.find(item => item.name === user.team); return `<tr><td><strong>${safeText(user.name)}</strong><div class="subtle">${safeText(user.email)}</div></td><td>${safeText(profile.classLevel)}</td><td>${safeText(user.team)}</td><td>${safeText(profile.interests)}</td><td>${team ? statusBadge(team.stage) : statusBadge('Pending')}</td><td><button class="btn small" data-user-profile="${safeText(user.id)}">${icon('eye')} Resume</button></td></tr>`; }).join('');
        return reportPage('Student Activity Report', 'Detailed student participation, profile, class, team and support information.', 'reportStudents', `
          <div class="report-kpis">
            ${reportStatCard('users', d.students.length, 'Student profiles', 'Open the student directory', 'studentProfiles')}
            ${reportStatCard('team', d.students.filter(user => teams.some(team => team.name === user.team)).length, 'Students in teams', 'Open team management', 'teams')}
            ${reportStatCard('help', d.openSupport.length, 'Open support requests', 'Review the support queue', 'support')}
            ${reportStatCard('trophy', d.scored.length, 'Students with ranked outcomes', 'Open published results', 'results')}
          </div>
          <div class="grid two-col"><section class="card"><div class="card-head"><div><h3>Class/year distribution</h3><p>Student records grouped by the class entered in their resume.</p></div></div><div class="card-pad">${classRows || '<div class="report-empty-note">No class/year information has been entered.</div>'}</div></section><section class="card"><div class="card-head"><div><h3>Student portal coverage</h3><p>Profile completion and current registration health.</p></div></div><div class="card-pad"><div class="report-data-row"><div><strong>Profiles started</strong><span>Students with class/year details entered.</span></div><b>${d.completedProfiles}/${d.students.length}</b></div><div class="report-data-row"><div><strong>Interests recorded</strong><span>Students with an interests summary.</span></div><b>${d.students.filter(user => studentProfileFor(user).interests !== 'Not added').length}</b></div><div class="report-data-row"><div><strong>Skills recorded</strong><span>Students with skills or tools listed.</span></div><b>${d.students.filter(user => studentProfileFor(user).skills !== 'Not added').length}</b></div><div class="report-data-row"><div><strong>Support notes</strong><span>Students who have shared support needs.</span></div><b>${d.students.filter(user => studentProfileFor(user).helpNeeded !== 'No support request added.').length}</b></div></div></section></div>
          <section class="card" style="margin-top:16px"><div class="card-head"><div><h3>Student participation directory</h3><p>Review the student resume, current team and readiness record together.</p></div><button class="btn" data-page="studentProfiles">Open full profiles</button></div><div class="table-scroll"><table class="report-table"><thead><tr><th>Student</th><th>Class / year</th><th>Team</th><th>Interests</th><th>Team stage</th><th></th></tr></thead><tbody>${studentRows}</tbody></table></div>${paginationHtml(p, 'reportStudents')}</section>`);
      }
  
      function renderReportMentors() {
        if (currentUser().role !== 'admin' && !has('reports.view')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>Teacher and mentor reports require report access.</span></div>`;
        const d = reportWorkspaceData();
        const p = paginate(d.mentors, state.pagination.reportMentors, 6);
        const mentorRows = p.items.map(mentor => { const assigned = teams.filter(team => team.mentor === mentor.name); const scheduled = assigned.filter(team => d.publishedPitches.some(pitch => pitch.team === team.name)).length; const support = d.openSupport.filter(item => assigned.some(team => team.name === item.team)).length; return `<tr><td><strong>${safeText(mentor.name)}</strong><div class="subtle">${safeText(mentor.email)}</div></td><td>${assigned.length}</td><td>${scheduled}</td><td>${support}</td><td>${assigned.map(team => safeText(team.name)).join(', ') || 'No direct team assignment'}</td><td><button class="btn small" data-page="userManagement">${icon('eye')} Account</button></td></tr>`; }).join('');
        return reportPage('Teacher & Mentor Report', 'Detailed mentor assignments, pitch coverage, student support and workload.', 'reportMentors', `
          <div class="report-kpis">
            ${reportStatCard('users', d.mentors.length, 'Mentor accounts', 'Open user management', 'userManagement')}
            ${reportStatCard('team', d.assignedTeams, 'Teams with mentors', 'Open mentor assignment', 'mentorAssignment')}
            ${reportStatCard('calendar', d.publishedPitches.length, 'Published pitches', 'Review presentation coverage', 'schedule')}
            ${reportStatCard('help', d.openSupport.length, 'Open support requests', 'Review questions needing help', 'support')}
          </div>
          <div class="grid two-col"><section class="card"><div class="card-head"><div><h3>Mentorship coverage</h3><p>How many current teams have a named mentor.</p></div></div><div class="card-pad"><div class="report-data-row"><div><strong>Covered teams</strong><span>Teams with a mentor selected in registration.</span></div><b>${d.assignedTeams}/${teams.length}</b></div><div class="report-data-row"><div><strong>Uncovered teams</strong><span>Teams that need a mentor assignment.</span></div><b>${Math.max(0, teams.length - d.assignedTeams)}</b></div><div class="report-data-row"><div><strong>Published pitch slots</strong><span>Published schedule entries visible to participants.</span></div><b>${d.publishedPitches.length}</b></div></div></section><section class="card"><div class="card-head"><div><h3>Mentor actions</h3><p>Jump directly to the work areas behind this report.</p></div></div><div class="card-pad"><div class="report-data-row"><div><strong>Assignment workspace</strong><span>Assign or reassign teachers to teams.</span></div><button class="report-section-link" data-page="mentorAssignment">Open ${icon('arrowRight')}</button></div><div class="report-data-row"><div><strong>Pitch schedule</strong><span>Check rooms, panels and published slots.</span></div><button class="report-section-link" data-page="schedule">Open ${icon('arrowRight')}</button></div><div class="report-data-row"><div><strong>Communication queue</strong><span>Respond to questions raised by teams.</span></div><button class="report-section-link" data-page="support">Open ${icon('arrowRight')}</button></div></div></section></div>
          <section class="card" style="margin-top:16px"><div class="card-head"><div><h3>Mentor workload directory</h3><p>Assignments, scheduled teams and support requests by mentor.</p></div></div><div class="table-scroll"><table class="report-table"><thead><tr><th>Mentor</th><th>Assigned teams</th><th>Published pitches</th><th>Open support</th><th>Teams</th><th></th></tr></thead><tbody>${mentorRows}</tbody></table></div>${paginationHtml(p, 'reportMentors')}</section>`);
      }
  
      function renderReportEvaluators() {
        if (currentUser().role !== 'admin' && !has('reports.view')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>Evaluator reports require report access.</span></div>`;
        const d = reportWorkspaceData();
        const p = paginate(d.evaluators, state.pagination.reportEvaluators, 6);
        const evaluatorRows = p.items.map(evaluator => { const assigned = evaluator.role === 'evaluator' ? Number((evaluator.team.match(/\d+/) || ['0'])[0]) : assignedEvaluations().length; const completed = evaluator.role === 'evaluator' ? Math.min(assigned, d.submitted) : d.submitted; return `<tr><td><strong>${safeText(evaluator.name)}</strong><div class="subtle">${safeText(evaluator.email)}</div></td><td>${safeText(effectiveRoleLabel(evaluator))}</td><td>${assigned}</td><td>${completed}</td><td>${assigned ? Math.round(completed / assigned * 100) : 0}%</td><td><button class="btn small" data-page="evaluationTeam">${icon('eye')} View panel</button></td></tr>`; }).join('');
        return reportPage('Evaluator Activity Report', 'Detailed evaluator panel membership, scoring completion, rankings and outcomes.', 'reportEvaluators', `
          <div class="report-kpis">
            ${reportStatCard('users', d.evaluators.length, 'Evaluation panel', 'Open evaluation team', 'evaluationTeam')}
            ${reportStatCard('score', d.submitted, 'Submitted evaluations', 'Open scoring workspace', 'scoring')}
            ${reportStatCard('clock', d.pending, 'Pending evaluations', 'Review unfinished scoring', 'scoring')}
            ${reportStatCard('trophy', d.average.toFixed(1), 'Average outcome score', 'Open published results', 'results')}
          </div>
          <div class="grid two-col"><section class="card"><div class="card-head"><div><h3>Scoring progress</h3><p>Current evaluation records grouped by completion status.</p></div></div><div class="card-pad"><div class="report-data-row"><div><strong>Submitted</strong><span>Scores ready for ranking and outcome review.</span></div><b>${d.submitted}</b></div><div class="report-data-row"><div><strong>Pending</strong><span>Teams still waiting for a completed score record.</span></div><b>${d.pending}</b></div><div class="report-data-row"><div><strong>Published outcomes</strong><span>Teams currently represented in results.</span></div><b>${results.length}</b></div><div class="report-data-row"><div><strong>Top score</strong><span>Highest current ranked team result.</span></div><b>${d.scored[0]?.score?.toFixed(1) || '—'}</b></div></div></section><section class="card"><div class="card-head"><div><h3>Evaluator actions</h3><p>Open the operational areas behind this report.</p></div></div><div class="card-pad"><div class="report-data-row"><div><strong>Evaluation panel</strong><span>Review evaluator accounts and assignments.</span></div><button class="report-section-link" data-page="evaluationTeam">Open ${icon('arrowRight')}</button></div><div class="report-data-row"><div><strong>Scoring workspace</strong><span>Continue or review evaluation records.</span></div><button class="report-section-link" data-page="scoring">Open ${icon('arrowRight')}</button></div><div class="report-data-row"><div><strong>Results leaderboard</strong><span>Review ranking and published outcomes.</span></div><button class="report-section-link" data-page="results">Open ${icon('arrowRight')}</button></div></div></section></div>
          <section class="card" style="margin-top:16px"><div class="card-head"><div><h3>Evaluator workload directory</h3><p>Panel roles, assigned evaluation volume and completion status.</p></div></div><div class="table-scroll"><table class="report-table"><thead><tr><th>Evaluator</th><th>Role</th><th>Assigned</th><th>Completed</th><th>Completion</th><th></th></tr></thead><tbody>${evaluatorRows}</tbody></table></div>${paginationHtml(p, 'reportEvaluators')}</section>`);
      }
  
      function renderHackathonHistory() {
        if (currentUser().role !== 'admin' && !has('hackathon_history.view')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>Past hackathons require archive permission.</span></div>`;
        return reportPage('Past Hackathons', 'Review previous hackathon cycles, winners and archived ranking highlights.', 'hackathonHistory', `
          <section class="card"><div class="archive-summary" style="display:flex; justify-content:space-between; align-items:center;"><div style="flex:1;"><strong>Hackathon archive</strong><span>${pastHackathons.length} completed cycles are available for review. Use the eye icon to see stage outcomes, teams that passed, rankings and incidents.</span></div><div style="display:flex; align-items:center; gap:8px;"><label for="academicYearFilter" style="font-weight:600; font-size:11.5px;">Academic Year</label><select id="academicYearFilter" class="select" style="min-width:180px;" onchange="const val = this.value; [...this.closest('section').querySelectorAll('tbody tr')].forEach(r => r.style.display = (val === 'all' || r.dataset.year === val) ? '' : 'none');"><option value="all">Select Academic Year</option>${[...new Set(pastHackathons.map(h=>h.year))].map(year=>`<option value="${safeText(year)}">${safeText(year)}</option>`).join('')}</select></div></div><div class="table-scroll"><table><thead><tr><th>Hackathon</th><th>Dates</th><th>Teams</th><th>Winner</th><th>Winning project</th><th>Score</th><th>Details</th></tr></thead><tbody>${pastHackathons.map(item => `<tr data-year="${safeText(item.year)}"><td><strong>${safeText(item.name)}</strong></td><td>${safeText(item.dates)}</td><td>${item.teams}</td><td>${safeText(item.winner)}</td><td>${safeText(item.project)}</td><td><strong>${item.score.toFixed(1)}</strong></td><td><button class="ghost-action history-details-action" data-past-hackathon="${safeText(item.id)}" aria-label="View ${safeText(item.year)} hackathon details" title="View hackathon details">${icon('eye')}</button></td></tr>`).join('')}</tbody></table></div></section>
          <section class="card" style="margin-top:16px"><div class="card-head"><div><h3>Current cycle stages</h3><p>The current hackathon follows the same progression used in reports.</p></div></div><div class="card-pad">${hackathonStages.map(stage => `<div class="report-stage-row"><strong>${safeText(stage.label)}</strong><span>${safeText(stage.description)}</span><span>${statusBadge(stage.status)}</span></div>`).join('')}</div></section>`);
      }
  
      function renderEventSetup() {
        return `${pageHead('Event Setup', 'Configure the hackathon cycle, submission period and presentation venue.')}
          <div class="grid two-col"><section class="card"><div class="card-head"><div><h3>Hackathon details</h3><p>Core information used throughout the portal.</p></div></div><div class="card-pad"><div class="form-grid"><div class="form-field full"><label>Event name</label><input class="input" id="eventName" value="RCA Student-led Projects Hackathon 2026"></div><div class="form-field"><label>Registration opens</label><input class="input" type="date" value="2026-08-01"></div><div class="form-field"><label>Registration closes</label><input class="input" type="date" value="2026-08-10"></div><div class="form-field"><label>Pitch day</label><input class="input" type="date" value="2026-08-18"></div><div class="form-field"><label>Results date</label><input class="input" type="date" value="2026-08-20"></div><div class="form-field full"><label>Main venue</label><input class="input" value="RCA Main Auditorium"></div></div><button class="btn primary" id="saveEventSetupBtn" style="margin-top:14px">${icon('save')} Save event setup</button></div></section><section class="card"><div class="card-head"><div><h3>Hackathon stages</h3><p>Content moves through the four official delivery stages. Set the current stage here.</p></div></div><div class="card-pad">${hackathonStages.map(stage => `<div class="score-total stage-management-row"><div><strong>${safeText(stage.label)}</strong><small>${safeText(stage.date)}</small></div><div class="stage-management-actions">${statusBadge(stage.status)}${has('stages.manage') ? `<button class="btn small ${stage.status === 'Active' ? '' : 'primary'}" data-set-stage="${stage.id}" ${stage.status === 'Active' ? 'disabled' : ''}>${stage.status === 'Active' ? 'Current' : 'Set current'}</button>` : ''}</div></div>`).join('')}</div></section></div>`;
      }
  
      function renderProfile() {
        const user = currentUser();
        const portal = user.role === 'admin' ? 'Admin portal' : user.role === 'student' ? 'Student portal' : user.role === 'teacher' ? 'Teacher / mentor portal' : 'Evaluator portal';
        const workContext = user.role === 'student' ? (user.team || 'Not assigned') : user.role === 'teacher' ? `${teams.filter(team => team.mentor === user.name).length} assigned team(s)` : user.role === 'evaluator' ? `${assignedEvaluations().length} assigned evaluation(s)` : 'Full administrator access';
        const notificationAction = has('settings.manage') ? 'data-page="settings"' : 'data-profile-action="notifications"';
        return `${pageHead('My Profile', 'Review your account details, portal role and current workspace access.')}
          <div class="profile-page-shell">
            <nav class="profile-breadcrumb" aria-label="Breadcrumb"><button type="button" data-page="dashboard">${icon('home')} Home</button><span>›</span><span>My Profile</span></nav>
            <section class="card profile-hero-card">
              <div class="profile-hero-main"><div class="profile-avatar">${avatarIcon()}</div><div class="profile-hero-copy"><h3>${safeText(user.name)}</h3><p><span class="profile-role-badge">${safeText(effectiveRoleLabel(user))}</span><span>${icon('mail')} ${safeText(user.email)}</span></p></div></div>
              <div class="profile-hero-facts"><div class="profile-hero-fact"><span class="profile-hero-fact-icon">${icon('calendar')}</span><div><small>Joined on</small><strong>${user.role === 'admin' ? 'April 12, 2024' : 'August 01, 2026'}</strong></div></div><div class="profile-hero-fact"><span class="profile-hero-fact-icon">${icon('clock')}</span><div><small>Last login</small><strong>Today · 7:24 PM</strong></div></div></div>
              <button class="btn profile-edit-btn" id="editProfileBtn">${icon('edit')} Edit Profile</button>
            </section>
            <div class="profile-layout">
              <section class="card"><div class="card-head"><div><h3 class="profile-card-title">Account Information</h3><p class="profile-card-subtitle">Your portal identity and access summary.</p></div></div><div class="profile-info-list">
                <div class="profile-info-row"><span class="profile-info-icon">${icon('dashboard')}</span><div class="profile-info-copy"><strong>Portal</strong><span>The workspace you are signed in to</span></div><span class="profile-info-value">${safeText(portal)}</span></div>
                <div class="profile-info-row"><span class="profile-info-icon">${icon('shield')}</span><div class="profile-info-copy"><strong>Workspace Access</strong><span>Current role-based access level</span></div><span class="profile-info-value">${safeText(workContext)}</span></div>
                <div class="profile-info-row"><span class="profile-info-icon">${icon('users')}</span><div class="profile-info-copy"><strong>Account Status</strong><span>Your account is ready to use</span></div><span class="profile-info-value"><span class="badge success">Active</span></span></div>
                <div class="profile-info-row"><span class="profile-info-icon">${icon('lock')}</span><div class="profile-info-copy"><strong>Effective Permissions</strong><span>Permissions applied to this account</span></div><span class="profile-info-value">${permissionsFor(user).length} permissions</span></div>
                ${user.role === 'admin' && has('roles.manage') ? `<div class="profile-page-footer-actions"><button class="btn" data-page="roles">${icon('settings')} Manage Access</button></div>` : ''}
              </div></section>
              <section class="card"><div class="card-head"><div><h3 class="profile-card-title">Account Settings</h3><p class="profile-card-subtitle">Manage your account preferences and security.</p></div></div><div class="profile-settings-list">
                <button class="profile-setting-link" type="button" data-profile-action="password"><span class="profile-setting-icon">${icon('lock')}</span><span class="profile-setting-copy"><strong>Change Password</strong><span>Update your account password</span></span><span class="profile-setting-arrow">${icon('arrowRight')}</span></button>
                <button class="profile-setting-link" type="button" ${notificationAction}><span class="profile-setting-icon">${icon('bell')}</span><span class="profile-setting-copy"><strong>Notification Preferences</strong><span>Manage how you receive notifications</span></span><span class="profile-setting-arrow">${icon('arrowRight')}</span></button>
                <button class="profile-setting-link" type="button" data-profile-action="security"><span class="profile-setting-icon">${icon('shield')}</span><span class="profile-setting-copy"><strong>Security &amp; Sessions</strong><span>View active sessions and devices</span></span><span class="profile-setting-arrow">${icon('arrowRight')}</span></button>
                <button class="profile-setting-link" type="button" data-profile-action="api"><span class="profile-setting-icon">${icon('link')}</span><span class="profile-setting-copy"><strong>API Access</strong><span>Manage API tokens and integrations</span></span><span class="profile-setting-arrow">${icon('arrowRight')}</span></button>
              </div></section>
            </div>
          </div>`;
      }
  
      function renderScoringSetup() {
        const criteriaCount = flatEvaluationCriteria().length;
        const canManageTemplates = has('evaluation_templates.manage') || has('scoring_setup.manage');
        const templateCards = evaluationTemplates.map(template => { const active = activeEvaluationTemplateIds[template.stage] === template.id; return `<article class="template-card ${active ? 'active' : ''}"><div class="template-card-top"><div class="template-icon">${icon('file')}</div><div>${active ? '<span class="badge success">Active template</span>' : statusBadge(template.status)}</div></div><h4>${safeText(template.name)}</h4><p>${safeText(template.description)}</p><div class="template-meta"><span>${safeText(template.stage)}</span><span>${safeText(template.format)} · ${safeText(template.version)}</span><span>Updated ${safeText(template.updated)}</span></div><div class="template-actions"><button class="btn small" type="button" data-template-review="${safeText(template.id)}">Review details</button>${canManageTemplates && !active ? `<button class="btn small primary" type="button" data-template-activate="${safeText(template.id)}">Set active</button>` : ''}${canManageTemplates ? `<button class="btn small danger" type="button" data-template-delete="${safeText(template.id)}">${icon('trash')} Delete</button>` : ''}</div></article>`; }).join('');
        const uploadPanel = canManageTemplates ? `<section class="card template-upload-card"><div class="template-upload-copy"><div class="template-icon">${icon('upload')}</div><div><h3>Upload evaluation template</h3><p>Add an Excel or CSV rubric for a specific hackathon stage. Uploaded templates start as drafts until an admin reviews and activates them.</p></div></div><div class="template-upload-controls"><select class="select" id="evaluationTemplateStage"><option>Ideation → First Prototype</option><option>Second Prototype</option><option>Final Awarding</option></select><label class="btn primary" for="evaluationTemplateInput">${icon('upload')} Choose Excel / CSV</label><input id="evaluationTemplateInput" type="file" accept=".xlsx,.xls,.csv" hidden></div></section>` : '';
        return `${pageHead('Scoring Setup', 'Manage stage-specific evaluation templates and the official scoring rubric.')}
          ${uploadPanel}
          <section class="card template-library"><div class="card-head"><div><h3>Evaluation template library</h3><p>Templates for ideation, prototype reviews and final awarding.</p></div><span class="badge neutral">${evaluationTemplates.length} templates</span></div><div class="template-grid">${templateCards}</div></section>
          <div class="score-summary">
            <div class="mini-stat"><strong>100</strong><span>Total evaluation points</span></div>
            <div class="mini-stat"><strong>${evaluationTemplate.length}</strong><span>Major sections</span></div>
            <div class="mini-stat"><strong>${criteriaCount}</strong><span>Scored criteria</span></div>
          </div>
          <div class="rubric-banner"><div class="rubric-banner-copy"><div class="rubric-banner-icon">${icon('score')}</div><div><strong>Official A–E marking scale</strong><p>Each row uses the exact marks defined in the provided Evaluation Criteria Template. The evaluator selects one grade and the mark is calculated automatically.</p></div></div><div class="rubric-points"><span class="rubric-point">Excellence · 60</span><span class="rubric-point">Execution & contribution · 20</span><span class="rubric-point">Presentation · 20</span></div></div>
          <section class="card"><div class="card-head"><div><h3>Evaluation rubric</h3><p>Structured exactly around the three official sections and their sub-criteria.</p></div><span class="badge success">Active · 100/100</span></div><div class="card-pad">
            ${evaluationTemplate.map(section => `<div class="rubric-setup-section"><div class="rubric-setup-head"><div><strong>${safeText(section.title)}</strong></div><span>${section.max} points</span></div>${section.groups.map(group => `<div class="rubric-setup-group"><div class="rubric-setup-group-head"><div><strong>${safeText(group.title)}</strong><div class="subtle">${safeText(group.description)}</div></div><span>${group.max} points</span></div><div class="rubric-criteria-list">${group.items.map(item => `<div class="rubric-criterion-item"><span title="${safeText(item.name)}">${safeText(item.name)}</span><b>${item.max} pts <span class="grade-scale">· ${Object.entries(item.options).map(([g, v]) => `${g}:${v}`).join('  ')}</span></b></div>`).join('')}</div></div>`).join('')}</div>`).join('')}
          </div></section>`;
      }
  
      function renderMentorAssignment() {
        const mentors = users.filter(u => u.role === 'teacher');
        const pending = mentorChangeRequests.filter(request => request.status === 'Pending').length;
        const canApprove = hasAny(['mentor_assignment.approve', 'mentor_assignment.manage']);
        const canManage = has('mentor_assignment.manage');
        const requestRows = mentorChangeRequests.map(request => `<tr><td><strong>${safeText(request.team)}</strong><div class="subtle">Requested by ${safeText(request.requester)}</div></td><td>${safeText(request.currentMentor)} → ${safeText(request.requestedMentor)}</td><td><div class="mentor-request-reason">${safeText(request.reason)}</div><div class="subtle">${safeText(request.created)}</div></td><td>${statusBadge(request.status)}</td><td>${canApprove && request.status === 'Pending' ? `<div class="row-actions"><button class="btn small primary" data-mentor-request-action="approve" data-mentor-request-id="${request.id}">Approve</button><button class="btn small danger" data-mentor-request-action="reject" data-mentor-request-id="${request.id}">Decline</button></div>` : `<span class="subtle">${safeText(request.decidedBy || 'No decision yet')}</span>`}</td></tr>`).join('');
        const requestPanel = canApprove ? `<section class="card mentor-requests-card"><div class="card-head"><div><h3>Mentor change requests</h3><p>Review the reason and approve a new assignment when the team needs different support.</p></div><span class="badge ${pending ? 'warning' : 'success'}">${pending} pending</span></div><div class="table-scroll"><table><thead><tr><th>Team / requester</th><th>Change requested</th><th>Reason</th><th>Status</th><th></th></tr></thead><tbody>${requestRows || '<tr><td colspan="5"><div class="empty"><strong>No mentor-change requests</strong><span>Requests submitted by teachers will appear here.</span></div></td></tr>'}</tbody></table></div></section>` : '';
        const assignmentWorkspace = canManage ? `
          <section class="card"><div class="table-tools"><div class="search-wrap">${icon('search')}<input class="input" placeholder="Search team or project…"></div><select class="select"><option>All assignment states</option><option>Assigned</option><option>Unassigned</option></select></div><div class="table-scroll"><table><thead><tr><th>Team</th><th>Project</th><th>Current mentor</th><th>Assign mentor</th><th></th></tr></thead><tbody>${teams.map(t => `<tr><td><strong>${safeText(t.name)}</strong><div class="subtle">${safeText(t.lead)}</div></td><td>${safeText(t.project)}</td><td>${safeText(t.mentor || 'Unassigned')}</td><td><select class="select" data-mentor-select="${t.id}">${mentors.map(m => `<option value="${m.id}" ${m.name === t.mentor ? 'selected' : ''}>${safeText(m.name)}</option>`).join('')}</select></td><td><button class="btn small" data-save-mentor="${t.id}">Save</button></td></tr>`).join('')}</tbody></table></div></section>` : '';
        return `${pageHead('Mentor Assignment', 'Teachers can request a change; administrators review the reason and approve the final reassignment.')}${requestPanel}${assignmentWorkspace}`;
      }
  
      function openMentorChangeRequestModal() {
        const user = currentUser();
        const assigned = teams.filter(team => team.mentor === user.name);
        const mentors = users.filter(candidate => candidate.role === 'teacher' && candidate.name !== user.name);
        if (!assigned.length) { toast('No assigned teams', 'You can request a change after a team is assigned to you.'); return; }
        openModal(`<div class="modal-head"><div><h3>Request mentor change</h3><p>Tell an administrator why a different mentor would better support the team.</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field full"><label for="mentorRequestTeam">Assigned team</label><select class="select" id="mentorRequestTeam">${assigned.map(team => `<option value="${team.name}">${safeText(team.name)} · ${safeText(team.project)}</option>`).join('')}</select></div><div class="form-field full"><label for="mentorRequestMentor">Requested mentor</label><select class="select" id="mentorRequestMentor">${mentors.map(mentor => `<option value="${mentor.name}">${safeText(mentor.name)}</option>`).join('')}</select></div><div class="form-field full"><label for="mentorRequestReason">Reason</label><textarea class="textarea" id="mentorRequestReason" placeholder="Explain the expertise, availability or support need behind this request."></textarea></div></div><div class="form-note">The current mentor remains assigned until an administrator approves this request.</div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="submitMentorRequestBtn">${icon('send')} Submit request</button></div>`);
        document.getElementById('submitMentorRequestBtn')?.addEventListener('click', () => {
          const teamName = document.getElementById('mentorRequestTeam').value;
          const requestedMentor = document.getElementById('mentorRequestMentor').value;
          const reason = document.getElementById('mentorRequestReason').value.trim();
          const team = teams.find(item => item.name === teamName);
          if (!reason) { toast('Reason required', 'Explain why the team needs a different mentor.'); return; }
          if (!team || mentorChangeRequests.some(request => request.team === teamName && request.status === 'Pending')) { toast('Request already pending', 'An administrator already has a pending request for this team.'); return; }
          mentorChangeRequests.unshift({ id: `MR-${String(mentorChangeRequests.length + 1).padStart(3, '0')}`, team: team.name, requester: user.name, requesterRole: effectiveRoleLabel(user), currentMentor: team.mentor, requestedMentor, reason, status: 'Pending', created: 'Today', decidedBy: '', decidedAt: '' });
          closeModal(); toast('Request submitted', 'An administrator will review the mentor change request.'); render();
        });
      }
  
      function reviewMentorChangeRequest(id, action) {
        const request = mentorChangeRequests.find(item => item.id === id); if (!request || request.status !== 'Pending') return;
        const team = teams.find(item => item.name === request.team); const admin = currentUser();
        if (action === 'approve' && team) { const previous = team.mentor; team.mentor = request.requestedMentor; request.status = 'Approved'; request.decidedBy = admin.name; request.decidedAt = 'Now'; auditEntries.unshift({ actor: admin.name, action: 'Approved mentor change request', target: `${team.name}: ${previous} → ${team.mentor}`, time: 'Now' }); toast('Mentor change approved', `${team.name} is now assigned to ${team.mentor}.`); }
        else if (action === 'reject') { request.status = 'Declined'; request.decidedBy = admin.name; request.decidedAt = 'Now'; auditEntries.unshift({ actor: admin.name, action: 'Declined mentor change request', target: request.team, time: 'Now' }); toast('Mentor change declined', `The request for ${request.team} was declined.`); }
        render();
      }
  
      function renderSettings() {
        return `${pageHead('Settings', 'Manage portal behavior and operational preferences.')}
          <section class="card" style="max-width:900px"><div class="card-head"><div><h3>Portal settings</h3><p>These prototype controls demonstrate administrator-only settings.</p></div></div><div class="card-pad"><div class="form-grid"><div class="form-field full"><label>Portal name</label><input class="input" value="RCA Hackathon"></div><div class="form-field"><label>Default timezone</label><select class="select"><option>Africa/Kigali</option></select></div><div class="form-field"><label>Default language</label><select class="select"><option>English</option></select></div><div class="form-field full"><label>Support contact</label><input class="input" value="hackathon@rca.ac.rw"></div></div><button class="btn primary" id="saveSettingsBtn" style="margin-top:14px">${icon('save')} Save settings</button></div></section>`;
      }
  
      function renderAuditLog() {
        const q = (state.filters.audit || '').toLowerCase();
        const activityTypes = [...new Set(auditEntries.map(a => a.action.includes('permission') ? 'Permissions' : a.action.includes('scor') ? 'Scoring' : a.action.includes('schedule') ? 'Scheduling' : 'Other'))];
        const actors = [...new Set(auditEntries.map(a => a.actor))];
        const filtered = auditEntries.filter(a => {
          const type = a.action.includes('permission') ? 'Permissions' : a.action.includes('scor') ? 'Scoring' : a.action.includes('schedule') ? 'Scheduling' : 'Other';
          return (!q || [a.actor, a.action, a.target, a.time].join(' ').toLowerCase().includes(q)) && (state.filters.auditActivity === 'all' || type === state.filters.auditActivity) && (state.filters.auditActor === 'all' || a.actor === state.filters.auditActor);
        });
        const p = paginate(filtered, state.pagination.audit || 1, 5);
        return `${pageHead('Audit Log', 'Administrative actions, scoring activity and permission changes.')}
            <section class="card"><div class="table-tools"><div class="search-wrap">${icon('search')}<input class="input" id="auditSearch" placeholder="Search audit activity…" value="${safeText(state.filters.audit)}"></div><div class="filter-wrap"><button class="btn" data-filter-toggle="auditFilters">${icon('filter')} Filters</button><div class="filter-popover" id="auditFilters"><h4>Filter audit log</h4><label>Activity</label><select class="select" id="auditActivityFilter"><option value="all">All activity</option>${activityTypes.map(x => `<option value="${safeText(x)}" ${state.filters.auditActivity === x ? 'selected' : ''}>${safeText(x)}</option>`).join('')}</select><label>Actor</label><select class="select" id="auditActorFilter"><option value="all">All actors</option>${actors.map(x => `<option value="${safeText(x)}" ${state.filters.auditActor === x ? 'selected' : ''}>${safeText(x)}</option>`).join('')}</select></div></div></div><div class="table-scroll"><table><thead><tr><th>Actor</th><th>Action</th><th>Target</th><th>Timestamp</th></tr></thead><tbody>${p.items.map(a => `<tr><td><strong>${safeText(a.actor)}</strong></td><td>${safeText(a.action)}</td><td>${safeText(a.target)}</td><td class="nowrap">${safeText(a.time)}</td></tr>`).join('') || '<tr><td colspan="4"><div class="empty"><strong>No audit entries found</strong><span>Try a different search or filter.</span></div></td></tr>'}</tbody></table></div>${paginationHtml(p, 'audit')}</section>`;
      }
  
      function renderCertificate() {
        const user = currentUser();
        const team = accessibleTeams()[0] || teams.find(t => t.lead === user.name) || teams[0];
        const result = results.find(r => r.team === team.name);
        const outcome = result?.status || 'Participation';
        return `${pageHead('Certificate', 'Preview and download your official RCA Hackathon certificate.')}
          <div class="certificate-alert"><div class="certificate-alert-icon">${icon('check')}</div><div><strong>Certificate available</strong><span>Your official RCA Hackathon 2026 certificate is ready to download.</span></div></div>
          <div class="certificate-layout">
            <section class="card"><div class="certificate-paper-wrap"><div class="certificate-paper" id="certificatePaper"><i class="certificate-corner tl"></i><i class="certificate-corner br"></i><div class="certificate-emblem">${icon('file')}</div><div class="certificate-kicker">— RCA HACKATHON 2026 —</div><h3>Certificate of Participation</h3><div class="presented">Proudly presented to</div><div class="certificate-name">${safeText(user.name)}</div><div class="certificate-rule"></div><div class="certificate-team">Team: ${safeText(team.name)}</div><p class="certificate-copy">In recognition of committed participation in the RCA Hackathon 2026 student-led projects programme.</p><div class="certificate-seal">RCA<br>HACKATHON<br>2026</div></div></div></section>
            <div class="certificate-side"><section class="card"><div class="card-head"><div><h3>${icon('award')} Certificate Details</h3></div></div><div class="card-pad"><dl class="detail-list clean"><div class="detail-row"><dt>${icon('file')} Certificate Type</dt><dd>Participation</dd></div><div class="detail-row"><dt>${icon('user')} Recipient</dt><dd>${safeText(user.name)}</dd></div><div class="detail-row"><dt>${icon('team')} Team</dt><dd>${safeText(team.name)}</dd></div><div class="detail-row"><dt>${icon('award')} Result</dt><dd>${safeText(outcome)}</dd></div><div class="detail-row"><dt>${icon('calendar')} Issue Date</dt><dd>Aug 20, 2026</dd></div></dl><div class="certificate-actions"><button class="btn primary" id="printCertificateBtn">${icon('download')} Download / Print PDF</button><button class="btn" data-page="results">${icon('eye')} View Results</button></div></div></section><div class="certificate-note"><strong>Auto-filled information</strong><br>The name and team information on this certificate come from your official registration records and cannot be edited.</div></div>
          </div>`;
      }
  
      function accessibleTeams() {
        const u = currentUser();
        if (has('teams.view')) return teams;
        if (u.role === 'student') return teams.filter(t => t.lead === u.name);
        if (u.role === 'teacher') return teams.filter(t => t.mentor === u.name || t.assigned).slice(0, u.id === 'u3' ? 2 : 4);
        return teams.filter(t => t.assigned).slice(0, 4);
      }
  
      function renderTeams() {
        const accessibleIds = new Set(accessibleTeams().map(team => team.id));
        const list = rankedTeams().filter(team => accessibleIds.has(team.id));
        const title = has('teams.view') ? 'Teams' : 'Assigned Teams';
        const desc = has('teams.view') ? 'Browse registered teams and their current readiness.' : 'Teams currently available to you based on your assignment.';
        const filtered = list.filter(t => {
          const q = state.filters.teams.toLowerCase();
          const matchesQ = !q || [t.name, t.lead, t.project, t.mentor].join(' ').toLowerCase().includes(q);
          const matchesStage = state.filters.teamStage === 'all' || t.stage === state.filters.teamStage;
          return matchesQ && matchesStage;
        });
        const p = paginate(filtered, state.pagination.teams, 6);
        return `
          ${pageHead(title, desc, has('teams.manage') ? `<button class="btn primary" id="newTeamBtn">${icon('plus')} New team</button>` : '')}
          <section class="card">
            <div class="table-tools figma-tools">
              <div class="search-wrap">${icon('search')}<input class="input" id="teamSearch" placeholder="Search team, lead or project…" value="${safeText(state.filters.teams)}"></div>
              <button class="btn" id="exportTeamsBtn">${icon('download')} Export</button>
              <div class="filter-wrap"><button class="btn" data-filter-toggle="teamFilters">${icon('filter')} Filters</button><div class="filter-popover" id="teamFilters"><h4>Filter teams</h4><label>Readiness</label><select class="select" id="teamStageFilter"><option value="all">All stages</option>${['Ready', 'Needs review', 'Draft'].map(x => `<option ${state.filters.teamStage === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div>
            </div>
            <div class="table-scroll"><table><thead><tr><th>Rank</th><th>Team</th><th>Project</th><th>Mentor</th><th>Stage</th><th>Score</th><th></th></tr></thead><tbody>
              ${p.items.map(t => { const rank = rankedTeams().findIndex(team => team.id === t.id) + 1; return `<tr><td><strong>${t.score === null ? '—' : '#' + rank}</strong></td><td><div class="name-cell"><div class="mini-avatar">${avatarIcon()}</div><div><strong>${safeText(t.name)}</strong><div class="subtle">Lead: ${safeText(t.lead)}</div></div></div></td><td><strong>${safeText(t.project)}</strong><div class="subtle">${safeText(t.category)}</div></td><td>${safeText(t.mentor)}</td><td>${statusBadge(t.phase)}</td><td>${t.score === null ? '—' : t.score.toFixed(1)}</td><td><div class="row-actions"><button class="ghost-action" aria-label="View team" data-team="${t.id}">${icon('eye')}</button>${has('teams.manage') ? `<button class="ghost-action" aria-label="Edit team" data-edit-team="${t.id}">${icon('edit')}</button><button class="ghost-action danger-icon" aria-label="Delete team" data-delete-team="${t.id}">${icon('trash')}</button>` : ''}</div></td></tr>`; }).join('') || `<tr><td colspan="7"><div class="empty"><strong>No teams found</strong><span>Try changing the search or stage filter.</span></div></td></tr>`}
            </tbody></table></div>
            ${paginationHtml(p, 'teams')}
          </section>`;
      }
  
      function renderSchedule() {
        const canManage = hasAny(['pitch_schedule.create', 'pitch_schedule.edit', 'pitch_schedule.publish']);
        const scheduledNames = new Set(pitches.map(p => p.team));
        const unassigned = teams.filter(t => !scheduledNames.has(t.name)).slice(0, 4);
        const timeline = pitches.filter(p => p.date === '2026-08-18').slice(0, 6);
        const filled = Math.min(16, pitches.length + 2);
        return `
          <div class="pitch-builder-head">
            <div><h2>${canManage ? 'Pitch Schedule Builder' : 'Pitch Schedule'}</h2><p>${canManage ? 'Create and manage the presentation schedule for hackathon teams.' : 'View the published presentation order, venue and evaluator panel.'}</p></div>
            <div class="pitch-top-actions"><button class="btn" id="exportPitchPdfBtn">${icon('download')} Export PDF</button>${canManage ? `<button class="btn" id="topCreatePitchBtn">${icon('plus')} Add Pitch Slot</button><button class="btn primary" id="generateScheduleBtn">${icon('sliders')} Generate Schedule</button>` : ''}</div>
          </div>
          <section class="card pitch-filter-card">
            <div class="pitch-filter-block"><label>Pitch Date</label><select id="builderDate"><option>Aug 18, 2026</option><option>Aug 19, 2026</option></select></div>
            <div class="pitch-filter-block"><label>Venue</label><select id="builderVenue"><option>Main Auditorium</option><option>Innovation Lab A</option><option>Innovation Lab B</option></select></div>
            <div class="pitch-filter-block"><label>Track</label><select id="builderTrack"><option>All Tracks</option><option>Software</option><option>AI / Embedded</option><option>IoT</option></select></div>
            <span class="slots-filled">${filled}/16 Slots Filled</span>
          </section>
  
          <div class="pitch-builder-grid">
            <section class="card timeline-card">
              <div class="timeline-head"><strong>${icon('calendar')} Pitch Timeline</strong><span class="timeline-hint">${canManage ? 'Drag to reorder slots' : 'Published presentation order'}</span></div>
              ${timeline.map((p, i) => `${i === 2 ? `<div class="pitch-slot-row break-row"><div class="slot-time"><strong>09:30</strong><span>AM</span></div><div class="break-block">☕ Morning Break — 15 mins</div></div>` : ''}<div class="pitch-slot-row" data-slot-id="${p.id}" ${canManage ? 'draggable="true"' : ''}><div class="slot-time"><strong>${safeText(p.time)}</strong><span>${Number(p.time.split(':')[0]) < 12 ? 'AM' : 'PM'}</span></div><div class="slot-team"><div class="slot-profile">${avatarIcon()}</div><div class="slot-copy"><strong>${safeText(p.team)}</strong><span>${safeText(teams.find(t => t.name === p.team)?.project || p.panel)} · ${safeText(p.room)}</span></div><span class="slot-status ${teams.find(t => t.name === p.team)?.stage === 'Ready' ? 'ready' : 'incomplete'}">${teams.find(t => t.name === p.team)?.stage === 'Ready' ? 'Ready' : 'Incomplete'}</span><button class="slot-more" data-pitch-${has('pitch_schedule.edit') ? 'edit' : 'view'}="${p.id}" aria-label="Open slot">${icon('more')}</button></div></div>`).join('')}
              ${canManage ? `<div class="pitch-slot-row"><div class="slot-time"><strong>11:20</strong><span>AM</span></div><button class="drop-block" id="emptySlotBtn">${icon('plus')} Drop team here to assign slot</button></div><button class="timeline-add" id="createPitchBtn">${icon('plus')} Add New Time Slot</button>` : ''}
            </section>
  
            <aside class="pitch-side">
              ${canManage ? `<section class="card side-card"><h3>Unassigned Teams (${unassigned.length})</h3><div class="unassigned-list">${unassigned.map(t => `<button class="unassigned-team" data-assign-team="${t.id}"><span class="mini-avatar">${avatarIcon()}</span><span><strong>${safeText(t.name)}</strong><span>${safeText(t.project)}</span></span><span class="assign-chip">Assign</span></button>`).join('') || '<div class="empty" style="padding:20px 8px"><strong>All teams assigned</strong><span>No teams are waiting for a slot.</span></div>'}</div></section>` : `<section class="card side-card"><h3>Schedule Details</h3><div class="builder-guides"><div class="guide"><i>✓</i><span>Standard slot: 15 min presentation + 5 min Q&amp;A.</span></div><div class="guide"><i>✓</i><span>Arrive at least 30 minutes before your assigned time.</span></div><div class="guide"><i>✓</i><span>Room and panel assignments are shown inside every slot.</span></div></div></section>`}
              <section class="card side-card"><h3>Builder Guidelines</h3><div class="builder-guides"><div class="guide"><i>✓</i><span>Standard slot is 15 mins (10m pitch + 5m Q&amp;A).</span></div><div class="guide"><i>✓</i><span>Ensure a 15-minute break is scheduled every 2 hours.</span></div><div class="guide warn"><i>▲</i><span>Teams must be in Ready status before the public schedule is final.</span></div></div></section>
            </aside>
          </div>
          ${canManage ? `<section class="card schedule-settings"><div class="schedule-settings-copy"><strong>Schedule Notification Settings</strong><span>Choose how teams are informed about their assigned pitch times.</span></div><label class="inline-toggle"><input type="checkbox" id="autoNotifyToggle" checked> Auto-notify affected teams</label><label class="inline-toggle"><input type="checkbox" id="smsReminderToggle"> SMS Reminders</label>${has('pitch_schedule.publish') ? `<button class="btn primary" id="publishScheduleBtn">Publish Schedule</button>` : ''}</section>` : ''}`;
      }
  
      function assignTeamToNextPitch(teamId) {
        if (!has('pitch_schedule.create')) return;
        const t = teams.find(x => x.id === teamId); if (!t) return;
        if (pitches.some(p => p.team === t.name)) { toast('Already scheduled', `${t.name} already has a pitch slot.`); return; }
        const day = '2026-08-18';
        const dayCount = pitches.filter(p => p.date === day).length;
        const mins = 9 * 60 + dayCount * 20 + (dayCount >= 3 ? 15 : 0);
        const hh = String(Math.floor(mins / 60)).padStart(2, '0'), mm = String(mins % 60).padStart(2, '0');
        pitches.push({ id: `P-${String(pitches.length + 1).padStart(2, '0')}`, date: day, time: `${hh}:${mm}`, team: t.name, room: 'Innovation Lab A', panel: 'Panel 1', status: 'Draft' });
        toast('Team assigned', `${t.name} was added to the next available pitch slot.`); render();
      }
  
      function autoGeneratePitchSchedule() {
        if (!has('pitch_schedule.create')) return;
        const scheduled = new Set(pitches.map(p => p.team));
        const next = teams.find(t => !scheduled.has(t.name));
        if (!next) { toast('Schedule complete', 'Every registered team already has a pitch slot.'); return; }
        assignTeamToNextPitch(next.id);
      }
  
      function renderSupport() {
        const user = currentUser();
        let list = [...clarifications];
        if (user.role === 'student') { const ownTeam = teams.find(t => t.lead === user.name)?.name; list = list.filter(c => c.team === ownTeam); }
        const q = state.filters.clarifications.toLowerCase();
        list = list.filter(c => {
          const mQ = !q || [c.team, c.subject, c.message].join(' ').toLowerCase().includes(q);
          const mS = state.filters.clarificationStatus === 'all' || c.status === state.filters.clarificationStatus;
          return mQ && mS;
        });
        const p = paginate(list, state.pagination.support, 6);
        return `
          ${pageHead('Support', 'A shared question queue. Students, teachers and evaluators can ask for help without needing a mentor relationship.', has('support.create') ? `<button class="btn primary" id="newSupportBtn">${icon('plus')} New support request</button>` : '')}
          <section class="card">
            <div class="table-tools figma-tools"><div class="search-wrap">${icon('search')}<input class="input" id="clarificationSearch" placeholder="Search requests…" value="${safeText(state.filters.clarifications)}"></div><div class="filter-wrap"><button class="btn" data-filter-toggle="supportFilters">${icon('filter')} Filters</button><div class="filter-popover" id="supportFilters"><h4>Filter support</h4><label>Status</label><select class="select" id="clarificationStatusFilter"><option value="all">All statuses</option><option ${state.filters.clarificationStatus === 'Open' ? 'selected' : ''}>Open</option><option ${state.filters.clarificationStatus === 'Answered' ? 'selected' : ''}>Answered</option></select></div></div></div>
            <div class="table-scroll"><table><thead><tr><th>Request</th><th>Team</th><th>Submitted</th><th>Status</th><th></th></tr></thead><tbody>
              ${p.items.map(c => `<tr><td><strong>${c.subject}</strong><div class="subtle">${truncate(c.message, 72)}</div></td><td>${c.team}</td><td class="nowrap">${c.created}</td><td>${statusBadge(c.status)}</td><td><div class="row-actions"><button class="ghost-action" data-support="${c.id}" aria-label="Open support request">${icon(c.status === 'Open' && has('support.reply') ? 'message' : 'eye')}</button></div></td></tr>`).join('') || `<tr><td colspan="5"><div class="empty"><strong>No requests found</strong><span>Try another filter.</span></div></td></tr>`}
            </tbody></table></div>
            ${paginationHtml(p, 'support')}
          </section>`;
      }
  
      function assignedEvaluations() {
        const user = currentUser();
        if (user.role === 'evaluator') return teams.slice(0, 4);
        if (user.role === 'teacher' && has('scoring.view')) return teams.slice(0, user.id === 'u3' ? 4 : 2);
        if (user.role === 'admin') return teams.slice(0, 8);
        return [];
      }
  
      function renderScoring() {
        const allAssigned = assignedEvaluations();
        let list = [...allAssigned];
        if (state.filters.scoringStatus !== 'all') list = list.filter(t => (scores[t.name]?.status || 'Pending') === state.filters.scoringStatus);
        const submitted = allAssigned.filter(t => scores[t.name]?.status === 'Submitted').length;
        const pending = allAssigned.length - submitted;
        const scored = allAssigned.filter(t => Number.isFinite(scores[t.name]?.total));
        const avg = scored.length ? Math.round(scored.reduce((a, t) => a + scores[t.name].total, 0) / scored.length) : 0;
        const p = paginate(list, state.pagination.scoring || 1, 5);
        return `
          ${pageHead('Scoring', 'Evaluate assigned projects using the official RCA 100-point evaluation criteria.')}
          <div class="rubric-banner"><div class="rubric-banner-copy"><div class="rubric-banner-icon">${icon('score')}</div><div><strong>Evaluation Criteria · Student-led Projects 2025–2026</strong><p>Select one A–E grade for every criterion. Section subtotals and the final /100 mark are calculated automatically.</p></div></div><div class="rubric-points"><span class="rubric-point">Excellence · 60</span><span class="rubric-point">Execution & contribution · 20</span><span class="rubric-point">Presentation · 20</span></div></div>
          <div class="score-summary">
            <button class="mini-stat actionable" type="button" data-score-summary="all"><strong>${allAssigned.length}</strong><span>Assigned evaluations</span><span class="stat-link">View assignments ${icon('arrowRight')}</span></button>
            <button class="mini-stat actionable" type="button" data-score-summary="submitted"><strong>${submitted}</strong><span>Submitted scores</span><span class="stat-link">Review submitted ${icon('arrowRight')}</span></button>
            <button class="mini-stat actionable" type="button" data-score-summary="insights"><strong>${avg || '—'}</strong><span>Average scored mark</span><span class="stat-link">View scoring insights ${icon('arrowRight')}</span></button>
          </div>
          <section class="card" id="assignedEvaluationsTable">
            <div class="card-head"><div><h3>Assigned evaluations</h3><p>${pending} evaluation${pending === 1 ? '' : 's'} still needs submission.</p></div><span class="badge success">Official rubric · 100 pts</span></div><div class="table-tools figma-tools"><div style="margin-right:auto" class="subtle">Use filters to focus on pending, draft or submitted evaluations.</div><div class="filter-wrap"><button class="btn" data-filter-toggle="scoringFilters">${icon('filter')} Filters</button><div class="filter-popover" id="scoringFilters"><h4>Filter evaluations</h4><label>Status</label><select class="select" id="scoringStatusFilter"><option value="all">All statuses</option>${['Pending', 'Draft', 'Submitted'].map(x => `<option ${state.filters.scoringStatus === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div></div>
            <div class="table-scroll"><table><thead><tr><th>Team</th><th>Project</th><th>Pitch</th><th>Score</th><th>Status</th><th></th></tr></thead><tbody>
              ${p.items.map((t) => { const s = scores[t.name] || { total: null, status: 'Pending' }; const pitch = pitches.find(p => p.team === t.name); const actionLabel = s.status === 'Submitted' ? 'Review' : s.status === 'Draft' ? 'Continue' : 'Score'; return `<tr><td><strong>${t.name}</strong><div class="subtle">${t.category}</div></td><td>${t.project}</td><td class="nowrap">${pitch ? `${formatDate(pitch.date)} · ${pitch.time}` : 'Not scheduled'}</td><td><strong>${Number.isFinite(s.total) ? s.total : '—'}</strong>/100</td><td>${statusBadge(s.status)}</td><td><div class="row-actions">${has('scoring.submit') ? `<button class="btn small ${s.status === 'Submitted' ? '' : 'primary'}" data-score-team="${t.id}">${actionLabel}</button>` : `<button class="ghost-action" data-team="${t.id}">${icon('eye')}</button>`}</div></td></tr>`; }).join('') || `<tr><td colspan="6"><div class="empty"><strong>No assigned evaluations</strong><span>Your account currently has no teams to score.</span></div></td></tr>`}
            </tbody></table></div>${paginationHtml(p, 'scoring')}
          </section>`;
      }
  
      function renderResults() {
        const visibleResults = state.filters.resultStatus === 'all' ? results : results.filter(r => r.status === state.filters.resultStatus);
        const rp = paginate(visibleResults, state.pagination.results || 1, 5);
        const actions = has('results.publish') ? `<button class="btn primary" id="publishResultsBtn">${icon('send')} Publish results</button>` : '';
        return `
          ${pageHead('Results', 'Current ranking based on submitted evaluator scores.', actions)}
          ${has('results.publish') ? '<div class="notice"><strong>Administrator view:</strong> publishing updates the visible ranking for participants.</div>' : ''}
          <div class="grid two-col">
            <section class="card">
              <div class="card-head"><div><h3>Leaderboard</h3><p>Ranked by combined evaluation score.</p></div><button class="btn small" id="downloadResultsBtn">${icon('download')} Export</button></div>
              <div class="table-tools figma-tools"><div style="margin-right:auto" class="subtle">${visibleResults.length} ranked team${visibleResults.length === 1 ? '' : 's'}</div><div class="filter-wrap"><button class="btn" data-filter-toggle="resultFilters">${icon('filter')} Filters</button><div class="filter-popover" id="resultFilters"><h4>Filter results</h4><label>Outcome</label><select class="select" id="resultStatusFilter"><option value="all">All outcomes</option>${[...new Set(results.map(r => r.status))].map(x => `<option ${state.filters.resultStatus === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div></div><div class="table-scroll"><table><thead><tr><th>Rank</th><th>Team</th><th>Project</th><th>Score</th><th>Outcome</th></tr></thead><tbody>
                ${rp.items.map((r, i) => `<tr><td><strong>#${rp.start + i + 1}</strong></td><td>${r.team}</td><td>${r.project}</td><td><strong>${r.score.toFixed(1)}</strong></td><td>${statusBadge(r.status)}</td></tr>`).join('')}
              </tbody></table></div>${paginationHtml(rp, 'results')}
            </section>
            <section class="card">
              <div class="card-head"><div><h3>Top teams</h3><p>Highest current evaluation scores.</p></div></div>
              <div class="ranking-list">${results.slice(0, 5).map((r, i) => `<div class="rank-row"><div class="rank-number">${i + 1}</div><div class="rank-copy"><strong>${r.team}</strong><span>${r.project}</span></div><div class="rank-score">${r.score.toFixed(1)}</div></div>`).join('')}</div>
            </section>
          </div>`;
      }
  
      function renderRoles() {
        if (!has('roles.manage')) return `<div class="empty">${icon('lock')}<strong>Access restricted</strong><span>You do not have permission to manage roles.</span></div>`;
        const roles = [['student','Students','Team members participating in the hackathon.'],['teacher','Teachers / Mentors','Mentors and teaching staff.'],['evaluator','Evaluators','Evaluation panel members.'],['admin','Super Admins','Full platform management.']];
        const counts = Object.fromEntries(roles.map(([key]) => [key, users.filter(user => user.role === key).length]));
        const allPermissions = permissionCatalog.flatMap(group => group.items.map(item => ({ ...item, group: group.group })));
        const mode = state.accessMode || 'roles';
        if (mode === 'matrix') {
          return `${pageHead('Comprehensive permissions matrix', 'Compare and update default access for every base role.', '<button class="btn" data-access-back>← Back to roles</button>')}
            <div class="permission-note">${icon('info')} Role defaults apply to everyone in that role. Individual overrides remain separate.</div>
            <section class="card matrix-card"><div class="table-tools"><div class="search-wrap">${icon('search')}<input class="input" id="permissionSearch" placeholder="Search permissions across all roles…" value="${safeText(state.permissionSearch || '')}"></div></div>
            <div class="table-scroll"><table class="permission-matrix"><thead><tr><th>Capability / action</th>${roles.map(([key, label]) => `<th class="role-head role-${key}">${label}<small>${counts[key]} members</small></th>`).join('')}</tr></thead><tbody>
            ${permissionCatalog.map(group => { const visible = group.items.filter(item => !state.permissionSearch || `${item.label} ${item.description}`.toLowerCase().includes(state.permissionSearch.toLowerCase())); if (!visible.length) return ''; return `<tr class="permission-section"><td colspan="5">${safeText(group.group)}</td></tr>${visible.map(item => `<tr><td><strong>${safeText(item.label)}</strong><span class="subtle">${safeText(item.description)}</span></td>${roles.map(([key]) => `<td><button class="permission-cell ${(baseRolePermissions[key] || []).includes(item.key) ? 'is-granted' : ''}" data-role-cell="${key}:${item.key}" aria-label="Toggle ${safeText(item.label)} for ${key}">${(baseRolePermissions[key] || []).includes(item.key) ? '✓' : '—'}</button></td>`).join('')}</tr>`).join('')}`; }).join('')}
            </tbody></table></div></section>`;
        }
        if (mode === 'people') {
          const matchingPeople = users.filter(user => !state.userSearch || `${user.name} ${user.email} ${roleNames[user.role]}`.toLowerCase().includes(state.userSearch.toLowerCase()));
          const peoplePage = paginate(matchingPeople, state.pagination.accessPeople, 6);
          return `${pageHead('Individual access', 'Search for a person and apply a specific permission override.', '<button class="btn" data-access-back="roles">← Back to roles</button>')}
            <section class="card"><div class="table-tools"><div class="search-wrap">${icon('search')}<input class="input" id="personAccessSearch" placeholder="Search a user — e.g. Teacher Pascal" value="${safeText(state.userSearch || '')}"></div><span class="subtle">${peoplePage.total} people</span></div><div class="table-scroll"><table><thead><tr><th>User</th><th>Base role</th><th>Scope</th><th>Access</th></tr></thead><tbody>${peoplePage.items.map(user => `<tr><td><div class="name-cell"><div class="mini-avatar">${avatarIcon()}</div><div><strong>${safeText(user.name)}</strong><div class="subtle">${safeText(user.email)}</div></div></div></td><td><span class="role-badge role-${user.role}">${safeText(roleNames[user.role])}</span></td><td>${safeText(user.team)}</td><td><button class="btn small" data-open-individual="${user.id}">Manage person</button></td></tr>`).join('') || '<tr><td colspan="4"><div class="empty"><strong>No people found</strong><span>Try another name, role, or email.</span></div></td></tr>'}</tbody></table></div>${paginationHtml(peoplePage, 'accessPeople')}</section>`;
        }
        if (mode === 'individual') {
          const person = users.find(user => user.id === state.selectedPermissionUser) || users[0];
          const defaults = baseRolePermissions[person.role] || [];
          const effective = permissionsFor(person);
          return `${pageHead('Manage individual access', `Set permission overrides for ${person.name}.`, '<button class="btn" data-access-back="people">← Back to people</button>')}
            <section class="card individual-access"><div class="permission-user role-${person.role}"><div class="avatar">${avatarIcon()}</div><div><strong>${safeText(person.name)}</strong><span>${safeText(roleNames[person.role])} · ${safeText(person.email)}</span></div><span class="badge neutral">Base role: ${safeText(roleNames[person.role])}</span></div>
            <div class="permission-note">${icon('info')} Choose Inherit, Grant, or Revoke for a specific person. No long toggle list.</div>
            <div class="table-scroll"><table><thead><tr><th>Capability</th><th>Role default</th><th>Effective access</th><th>Access setting</th></tr></thead><tbody>
            ${allPermissions.map(item => { const inherited = defaults.includes(item.key); const current = effective.includes(item.key); const setting = current === inherited ? 'inherit' : current ? 'grant' : 'revoke'; return `<tr><td><strong>${safeText(item.label)}</strong><span class="subtle">${safeText(item.description)}</span></td><td>${inherited ? 'Allowed' : 'Restricted'}</td><td>${current ? '<span class="badge success">Allowed</span>' : '<span class="badge neutral">Restricted</span>'}</td><td><select data-person-setting="${item.key}"><option value="inherit" ${setting === 'inherit' ? 'selected' : ''}>Inherit role</option><option value="grant" ${setting === 'grant' ? 'selected' : ''}>Grant access</option><option value="revoke" ${setting === 'revoke' ? 'selected' : ''}>Revoke access</option></select></td></tr>`; }).join('')}
            </tbody></table></div></section>`;
        }
        const totalPermissions = allPermissions.length;
        return `${pageHead('Roles & Permissions', 'Manage system roles, baseline permissions, and individual authorization defaults.', '<button class="btn" data-open-matrix>Permissions Matrix</button><button class="btn primary" data-open-people>Manage individual access</button>')}
          <section class="card role-list-card"><div class="table-tools"><div class="search-wrap">${icon('search')}<input class="input" id="roleSearch" placeholder="Search roles by title or identifier…" value="${safeText(state.roleSearch || '')}"></div><span class="subtle">Showing 4 roles</span></div><div class="table-scroll"><table><thead><tr><th>Role</th><th>Type</th><th>Assigned members</th><th>Permissions</th><th>Actions</th></tr></thead><tbody>
          ${roles.filter(([key,label]) => !state.roleSearch || `${key} ${label}`.toLowerCase().includes(state.roleSearch.toLowerCase())).map(([key,label]) => { const permissionCount = (baseRolePermissions[key] || []).length; return `<tr><td><div class="role-row-title"><span class="role-icon role-${key}">${icon(key === 'teacher' ? 'team' : key === 'evaluator' ? 'score' : key === 'admin' ? 'shield' : 'users')}</span><div><strong>${label}</strong><small>${key.toUpperCase()}</small></div></div></td><td><span class="badge neutral">System</span></td><td><strong>${counts[key]} member${counts[key] === 1 ? '' : 's'}</strong></td><td><strong>${permissionCount} / ${totalPermissions}</strong> <span class="badge neutral">${Math.max(1, Math.ceil(permissionCount / 5))} modules</span></td><td><button class="btn small" data-open-matrix="${key}">Configure</button></td></tr>`; }).join('')}</tbody></table></div><div class="pagination"><span>4 roles</span></div></section>`;
      }

      function bindPageEvents() {
        document.querySelectorAll('[data-page]').forEach(el => el.addEventListener('click', () => {
          if (el.dataset.filterKey) {
            state.filters[el.dataset.filterKey] = el.dataset.filterValue || 'all';
            state.pagination[el.dataset.filterKey === 'userRole' ? 'users' : 'teams'] = 1;
            if (el.dataset.filterKey === 'userRole') state.filters.users = '';
            if (el.dataset.filterKey === 'teamStage') state.filters.teams = '';
          }
          state.page = el.dataset.page;
          render();
        }));
        document.querySelectorAll('[data-user-stat-role]').forEach(card => card.addEventListener('click', () => {
          state.filters.userRole = card.dataset.userStatRole;
          state.filters.users = '';
          state.pagination.users = 1;
          render();
          setTimeout(() => document.getElementById('userManagementTable')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
        }));
        document.querySelectorAll('[data-team]').forEach(el => el.addEventListener('click', () => openTeamDrawer(el.dataset.team)));
        document.querySelectorAll('[data-team-member-id]').forEach(el => el.addEventListener('click', () => openTeamMemberResumeDrawer(el.dataset.teamMemberId, el.dataset.teamMemberIndex)));
        document.querySelectorAll('[data-edit-team]').forEach(el => el.addEventListener('click', () => openTeamModal(el.dataset.editTeam)));
        document.querySelectorAll('[data-pitch-view]').forEach(el => el.addEventListener('click', () => openPitchDrawer(el.dataset.pitchView)));
        document.querySelectorAll('[data-pitch-edit]').forEach(el => el.addEventListener('click', () => openPitchModal(el.dataset.pitchEdit)));
        document.querySelectorAll('[data-support]').forEach(el => el.addEventListener('click', () => openClarificationDrawer(el.dataset.support)));
        document.querySelectorAll('[data-message]').forEach(el => el.addEventListener('click', () => openMessageDrawer(el.dataset.message)));
        document.querySelectorAll('[data-user-access]').forEach(el => el.addEventListener('click', () => { state.selectedPermissionUser = el.dataset.userAccess; state.page = 'roles'; render(); }));
        document.querySelectorAll('[data-user-profile]').forEach(el => el.addEventListener('click', () => openUserProfileDrawer(el.dataset.userProfile)));
        document.getElementById('editProfileBtn')?.addEventListener('click', openProfileEditModal);
        document.querySelectorAll('[data-profile-action]').forEach(el => el.addEventListener('click', () => {
          const action = el.dataset.profileAction;
          if (action === 'password') openChangePasswordModal();
          if (action === 'notifications') openNotificationPreferencesModal();
          if (action === 'security') openSecuritySessionsModal();
          if (action === 'api') openApiAccessModal();
        }));
        document.querySelectorAll('[data-past-hackathon]').forEach(el => el.addEventListener('click', () => openPastHackathonDrawer(el.dataset.pastHackathon)));
        document.querySelectorAll('[data-mentor-request-action]').forEach(btn => btn.addEventListener('click', () => reviewMentorChangeRequest(btn.dataset.mentorRequestId, btn.dataset.mentorRequestAction)));
        document.querySelectorAll('[data-score-team]').forEach(el => el.addEventListener('click', () => openScoreModal(el.dataset.scoreTeam)));
        document.querySelectorAll('[data-score-summary]').forEach(card => card.addEventListener('click', () => {
          const action = card.dataset.scoreSummary;
          if (action === 'all') { state.filters.scoringStatus = 'all'; state.pagination.scoring = 1; render(); setTimeout(() => document.getElementById('assignedEvaluationsTable')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); return; }
          if (action === 'submitted') { state.filters.scoringStatus = 'Submitted'; state.pagination.scoring = 1; render(); setTimeout(() => document.getElementById('assignedEvaluationsTable')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); return; }
          if (action === 'insights') { openScoringInsights(); }
        }));
        document.querySelectorAll('[data-filter-toggle]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); const pop = document.getElementById(btn.dataset.filterToggle); if (!pop) return; document.querySelectorAll('.filter-popover.open').forEach(x => { if (x !== pop) x.classList.remove('open') }); pop.classList.toggle('open'); }));
        document.querySelectorAll('.filter-popover').forEach(pop => pop.addEventListener('click', e => e.stopPropagation()));
        document.querySelectorAll('[data-delete-user]').forEach(btn => btn.addEventListener('click', () => { const u = users.find(x => x.id === btn.dataset.deleteUser); if (u) openDeleteConfirm('user', u.id, u.name); }));
        document.querySelectorAll('[data-delete-team]').forEach(btn => btn.addEventListener('click', () => { const t = teams.find(x => x.id === btn.dataset.deleteTeam); if (t) openDeleteConfirm('team', t.id, t.name); }));
        document.querySelectorAll('[data-delete-announcement]').forEach(btn => btn.addEventListener('click', () => { const a = announcements.find(x => x.id === btn.dataset.deleteAnnouncement); if (a) openDeleteConfirm('announcement', a.id, a.title); }));
        document.getElementById('evaluationTemplateInput')?.addEventListener('change', handleEvaluationTemplateUpload);
        document.querySelectorAll('[data-template-review]').forEach(el => el.addEventListener('click', () => reviewEvaluationTemplate(el.dataset.templateReview)));
        document.querySelectorAll('[data-template-activate]').forEach(el => el.addEventListener('click', () => activateEvaluationTemplate(el.dataset.templateActivate)));
        document.querySelectorAll('[data-template-delete]').forEach(btn => btn.addEventListener('click', () => { const template = evaluationTemplates.find(x => x.id === btn.dataset.templateDelete); if (template) openDeleteConfirm('template', template.id, template.name); }));
  
        bindInput('teamSearch', v => { state.filters.teams = v; state.pagination.teams = 1; render(); });
        bindChange('teamStageFilter', v => { state.filters.teamStage = v; state.pagination.teams = 1; render(); });
        bindChange('userRoleFilter', v => { state.filters.userRole = v; state.pagination.users = 1; render(); });
        bindChange('scoringStatusFilter', v => { state.filters.scoringStatus = v; state.pagination.scoring = 1; render(); });
        bindChange('resultStatusFilter', v => { state.filters.resultStatus = v; state.pagination.results = 1; render(); });
        bindInput('pitchSearch', v => { state.filters.pitches = v; state.pagination.pitches = 1; render(); });
        bindChange('pitchStatusFilter', v => { state.filters.pitchStatus = v; state.pagination.pitches = 1; render(); });
        bindInput('clarificationSearch', v => { state.filters.clarifications = v; render(); });
        bindInput('userManagementSearch', v => { state.filters.users = v; state.pagination.users = 1; render(); });
        bindChange('clarificationStatusFilter', v => { state.filters.clarificationStatus = v; render(); });
        bindInput('userSearch', v => { state.filters.users = v; state.pagination.users = 1; render(); });
        bindInput('messageSearch', v => { state.filters.messages = v; render(); });
        bindInput('auditSearch', v => { state.filters.audit = v; state.pagination.audit = 1; render(); });
        bindChange('auditActivityFilter', v => { state.filters.auditActivity = v; state.pagination.audit = 1; render(); });
        bindChange('auditActorFilter', v => { state.filters.auditActor = v; state.pagination.audit = 1; render(); });
        document.querySelectorAll('[data-chat-thread]').forEach(btn => btn.addEventListener('click', () => { state.selectedChatKey = btn.dataset.chatThread; render(); }));
        document.getElementById('chatSendBtn')?.addEventListener('click', () => {
          const text = document.getElementById('chatComposer')?.value.trim();
          if (!text) { toast('Message required', 'Write a message before sending.'); return; }
          const user = currentUser();
          const visible = messages.filter(m => messageVisibleToUser(m, user));
          const active = visible.find(m => chatKey(m, user) === state.selectedChatKey);
          if (!active) { toast('Conversation unavailable', 'Choose a conversation first.'); return; }
          const recipient = chatCounterpart(active, user);
          messages.push({ id: `M-${String(messages.length + 1).padStart(3, '0')}`, from: user.name, to: recipient, subject: 'Chat', body: text, time: 'Now', unread: false });
          toast('Message sent', `Sent to ${recipient}.`); render();
        });
        document.getElementById('chatComposer')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); document.getElementById('chatSendBtn')?.click(); } });
        document.getElementById('chatAttachBtn')?.addEventListener('click', () => toast('Attachment ready', 'Attachment upload can be connected to your backend storage in production.'));
        document.getElementById('exportPitchPdfBtn')?.addEventListener('click', () => { toast('Print view opened', 'Choose “Save as PDF” in the browser print dialog.'); setTimeout(() => window.print(), 250); });
        document.getElementById('generateScheduleBtn')?.addEventListener('click', autoGeneratePitchSchedule);
        document.getElementById('topCreatePitchBtn')?.addEventListener('click', () => openPitchModal());
        document.getElementById('emptySlotBtn')?.addEventListener('click', () => { const scheduled = new Set(pitches.map(p => p.team)); const t = teams.find(x => !scheduled.has(x.name)); if (t) assignTeamToNextPitch(t.id); else toast('No unassigned teams', 'Every registered team already has a slot.'); });
        document.querySelectorAll('[data-assign-team]').forEach(btn => btn.addEventListener('click', () => assignTeamToNextPitch(btn.dataset.assignTeam)));
        document.getElementById('autoNotifyToggle')?.addEventListener('change', e => toast('Notification setting', e.target.checked ? 'Affected teams will be notified automatically.' : 'Automatic team notifications are off.'));
        document.getElementById('smsReminderToggle')?.addEventListener('change', e => toast('SMS reminders', e.target.checked ? 'SMS reminders are enabled for this prototype.' : 'SMS reminders are disabled.'));
        ['builderDate', 'builderVenue', 'builderTrack'].forEach(id => document.getElementById(id)?.addEventListener('change', e => toast('Schedule filter updated', `${e.target.closest('.pitch-filter-block').querySelector('label').textContent}: ${e.target.value}`)));
        let draggedSlot = null;
        document.querySelectorAll('.pitch-slot-row[draggable="true"]').forEach(row => {
          row.addEventListener('dragstart', () => { draggedSlot = row.dataset.slotId; row.classList.add('dragging'); });
          row.addEventListener('dragend', () => row.classList.remove('dragging'));
          row.addEventListener('dragover', e => e.preventDefault());
          row.addEventListener('drop', e => { e.preventDefault(); const target = row.dataset.slotId; if (!draggedSlot || !target || draggedSlot === target) return; const a = pitches.findIndex(p => p.id === draggedSlot), b = pitches.findIndex(p => p.id === target); if (a < 0 || b < 0) return;[pitches[a], pitches[b]] = [pitches[b], pitches[a]]; toast('Pitch order updated', 'The presentation slots were reordered.'); render(); });
        });
  
        document.querySelectorAll('[data-pager]').forEach(btn => btn.addEventListener('click', () => {
          const [key, page] = btn.dataset.pager.split(':'); state.pagination[key] = Number(page); render();
        }));
        document.querySelectorAll('[data-role-filter]').forEach(btn => btn.addEventListener('click', () => { state.roleFilter = btn.dataset.roleFilter; state.pagination.users = 1; state.selectedPermissionUser = null; state.tempPermissions = null; render(); }));
        document.querySelectorAll('[data-open-matrix]').forEach(btn => btn.addEventListener('click', () => { state.accessMode = 'matrix'; state.selectedRole = btn.dataset.openMatrix || state.selectedRole; render(); }));
        document.querySelectorAll('[data-open-people]').forEach(btn => btn.addEventListener('click', () => { state.accessMode = 'people'; state.userSearch = ''; state.pagination.accessPeople = 1; render(); }));
        document.querySelectorAll('[data-open-individual]').forEach(btn => btn.addEventListener('click', () => { state.accessMode = 'individual'; state.selectedPermissionUser = btn.dataset.openIndividual; render(); }));
        document.querySelectorAll('[data-access-back]').forEach(btn => btn.addEventListener('click', () => { state.accessMode = btn.dataset.accessBack || 'roles'; render(); }));
        document.querySelectorAll('[data-role-cell]').forEach(btn => btn.addEventListener('click', () => { const [role, permission] = btn.dataset.roleCell.split(':'); const list = baseRolePermissions[role] || []; baseRolePermissions[role] = list.includes(permission) ? list.filter(item => item !== permission) : [...list, permission]; render(); }));
        document.querySelectorAll('[data-person-setting]').forEach(select => select.addEventListener('change', () => { const person = users.find(user => user.id === state.selectedPermissionUser); if (!person) return; const defaults = baseRolePermissions[person.role] || []; const saved = storedOverrides(); const next = new Set(saved[person.id] || permissionsFor(person)); const inherited = defaults.includes(select.dataset.personSetting); if (select.value === 'inherit') { if (inherited) next.add(select.dataset.personSetting); else next.delete(select.dataset.personSetting); } if (select.value === 'grant') next.add(select.dataset.personSetting); if (select.value === 'revoke') next.delete(select.dataset.personSetting); saved[person.id] = [...next]; saveOverrides(saved); render(); }));
        bindInput('personAccessSearch', value => { state.userSearch = value; state.pagination.accessPeople = 1; render(); });
        bindInput('roleSearch', value => { state.roleSearch = value; render(); });
        bindInput('permissionSearch', value => { state.permissionSearch = value; render(); });
        document.querySelectorAll('[data-permission-user]').forEach(btn => btn.addEventListener('click', () => { state.selectedPermissionUser = btn.dataset.permissionUser; state.tempPermissions = null; render(); }));
        document.querySelectorAll('[data-permission-toggle]').forEach(cb => cb.addEventListener('change', () => {
          const user = users.find(u => u.id === state.selectedPermissionUser); if (!user) return;
          const current = state.tempPermissions && state.tempPermissions.userId === user.id ? [...state.tempPermissions.permissions] : [...permissionsFor(user)];
          if (cb.checked && !current.includes(cb.dataset.permissionToggle)) current.push(cb.dataset.permissionToggle);
          if (!cb.checked) current.splice(current.indexOf(cb.dataset.permissionToggle), 1);
          state.tempPermissions = { userId: user.id, permissions: current };
          render();
        }));
  
        document.getElementById('previewPermissionUserBtn')?.addEventListener('click', () => {
          const user = users.find(u => u.id === state.selectedPermissionUser); if (!user) return;
          state.userId = user.id;
          localStorage.setItem('rcaDemoUser', state.userId);
          state.page = 'dashboard';
          state.tempPermissions = null;
          render();
          toast('Previewing user access', `Sidebar links now reflect ${user.name}’s effective permissions.`);
        });
  
        document.getElementById('savePermissionsBtn')?.addEventListener('click', () => {
          if (!state.tempPermissions) { toast('No changes to save', 'Permission settings are already up to date.'); return; }
          const data = storedOverrides(); data[state.tempPermissions.userId] = state.tempPermissions.permissions; saveOverrides(data); state.tempPermissions = null; toast('Permissions updated', 'The user navigation and actions now reflect the saved permissions.'); render();
        });
        document.getElementById('resetPermissionsBtn')?.addEventListener('click', () => {
          const user = users.find(u => u.id === state.selectedPermissionUser); if (!user) return;
          const data = storedOverrides(); delete data[user.id]; saveOverrides(data); state.tempPermissions = null; toast('Permissions reset', 'The user is back to the default permissions for their base role.'); render();
        });
  
        document.getElementById('createPitchBtn')?.addEventListener('click', () => openPitchModal());
        document.getElementById('publishScheduleBtn')?.addEventListener('click', () => { pitches = pitches.map(p => ({ ...p, status: 'Published' })); toast('Pitch schedule published', 'All draft pitch slots are now published.'); render(); });
        document.getElementById('newSupportBtn')?.addEventListener('click', openClarificationModal);
        document.getElementById('newMessageBtn')?.addEventListener('click', openMessageModal);
        document.getElementById('newAnnouncementBtn')?.addEventListener('click', openAnnouncementModal);
        document.getElementById('inviteUserBtn')?.addEventListener('click', openInviteUserModal);
        document.getElementById('addEvaluatorBtn')?.addEventListener('click', openEvaluatorModal);
        document.getElementById('requestMentorChangeBtn')?.addEventListener('click', openMentorChangeRequestModal);
        document.getElementById('saveStudentProfileBtn')?.addEventListener('click', () => {
          const user = currentUser();
          if (user.role !== 'student' || !has('student_profile.edit')) return;
          user.profile = { classLevel: document.getElementById('studentClassInput').value.trim() || 'Not added', interests: document.getElementById('studentInterestsInput').value.trim() || 'Not added', skills: document.getElementById('studentSkillsInput').value.trim() || 'Not added', bio: document.getElementById('studentBioInput').value.trim() || studentProfileDefaults.bio, contributions: document.getElementById('studentContributionsInput').value.trim() || studentProfileDefaults.contributions, helpNeeded: document.getElementById('studentHelpInput').value.trim() || studentProfileDefaults.helpNeeded };
          toast('Profile saved', 'Your student resume is now available to authorized portal users.');
          render();
        });
        document.getElementById('exportReportsBtn')?.addEventListener('click', exportReports);
        document.getElementById('saveEventSetupBtn')?.addEventListener('click', () => toast('Event setup saved', 'Hackathon configuration has been updated.'));
        document.querySelectorAll('[data-set-stage]').forEach(btn => btn.addEventListener('click', () => {
          const targetIndex = hackathonStages.findIndex(stage => stage.id === btn.dataset.setStage); if (targetIndex < 0) return;
          hackathonStages.forEach((stage, index) => { stage.status = index < targetIndex ? 'Complete' : index === targetIndex ? 'Active' : 'Upcoming'; });
          auditEntries.unshift({ actor: currentUser().name, action: 'Changed current hackathon stage', target: hackathonStages[targetIndex].label, time: 'Now' });
          toast('Current stage updated', `${hackathonStages[targetIndex].label} is now the active hackathon stage.`); render();
        }));
        document.getElementById('saveSettingsBtn')?.addEventListener('click', () => toast('Settings saved', 'Portal settings have been updated.'));
        document.querySelectorAll('[data-save-mentor]').forEach(btn => btn.addEventListener('click', () => { const t = teams.find(x => x.id === btn.dataset.saveMentor), sel = document.querySelector(`[data-mentor-select="${btn.dataset.saveMentor}"]`), m = users.find(u => u.id === sel.value); if (t && m) { const previous = t.mentor || 'Unassigned'; t.mentor = m.name; auditEntries.unshift({ actor: currentUser().name, action: previous === m.name ? 'Confirmed mentor assignment' : 'Updated mentor assignment', target: `${t.name}: ${previous} → ${m.name}`, time: 'Now' }); toast(previous === m.name ? 'Mentor assignment confirmed' : 'Mentor assignment updated', `${m.name} is now assigned to ${t.name}.`); render(); } }));
        document.getElementById('newTeamBtn')?.addEventListener('click', () => openTeamModal());
        document.getElementById('publishResultsBtn')?.addEventListener('click', () => toast('Results published', 'The latest ranking is now visible to participants.'));
        document.getElementById('downloadResultsBtn')?.addEventListener('click', exportResults);
        document.getElementById('printCertificateBtn')?.addEventListener('click', () => { toast('Certificate print view', 'Choose “Save as PDF” in your browser print dialog.'); document.body.classList.add('print-certificate'); setTimeout(() => window.print(), 180); setTimeout(() => document.body.classList.remove('print-certificate'), 1200); });
        document.getElementById('exportUsersBtn')?.addEventListener('click', () => exportSimpleCsv('rca-users.csv', ['Name,Email,Role,Context', ...users.map(u => `"${u.name}","${u.email}","${effectiveRoleLabel(u)}","${u.team}"`)]));
        document.getElementById('exportTeamsBtn')?.addEventListener('click', () => exportSimpleCsv('rca-teams.csv', ['Team,Lead,Project,Mentor,Members,Readiness', ...teams.map(t => `"${t.name}","${t.lead}","${t.project}","${t.mentor}",${t.members},"${t.stage}"`)]));
        const memberList = document.getElementById('registrationMemberList');
        const updateMemberCount = () => { const count = document.querySelectorAll('.registration-member-row').length; const el = document.getElementById('registrationMemberCount'); if (el) el.textContent = count; };
        document.getElementById('addRegistrationMemberBtn')?.addEventListener('click', () => {
          if (!memberList) return;
          if (memberList.children.length >= 10) { toast('Team size reached', 'A team can have a maximum of 10 students.'); return; }
          const row = document.createElement('div');
          row.className = 'registration-member-row';
          row.innerHTML = `<input class="input registration-member-name" aria-label="New member full name" list="registrationStudentNames" placeholder="Full name"><input class="input registration-member-email" aria-label="New member school email" list="registrationStudentEmails" type="email" placeholder="School email"><button class="remove-member-btn" type="button" data-remove-registration-member title="Remove member" aria-label="Remove member">${icon('trash')}</button>`;
          memberList.appendChild(row); row.querySelector('.registration-member-name').focus(); updateMemberCount();
        });
        memberList?.addEventListener('click', event => {
          const removeButton = event.target.closest('[data-remove-registration-member]');
          if (!removeButton) return;
          if (memberList.children.length <= 1) { toast('At least one member required', 'A team registration must include the team lead.'); return; }
          removeButton.closest('.registration-member-row').remove(); updateMemberCount();
        });
        document.getElementById('registrationMentorInput')?.addEventListener('change', event => {
          const summary = document.getElementById('registrationMentorSummary');
          const mentorEmail = document.getElementById('registrationMentorEmail');
          const summaryEmail = document.getElementById('registrationSummaryEmail');
          const mentor = users.find(user => user.role === 'teacher' && user.name === event.target.value.trim());
          if (summary) summary.textContent = event.target.value || 'Not selected';
          if (mentorEmail) mentorEmail.value = mentor?.email || '';
          if (summaryEmail) summaryEmail.textContent = mentor?.email || '';
        });
        const sdgPicker = document.getElementById('registrationSdgPicker');
        sdgPicker?.addEventListener('click', event => {
          const addButton = event.target.closest('[data-add-sdg]');
          const removeButton = event.target.closest('[data-remove-sdg]');
          if (addButton) {
            const selected = document.querySelectorAll('[data-sdg-chip]').length;
            if (selected >= 3) { toast('SDG limit reached', 'You can select a maximum of 3 goals for this project.'); return; }
            const tag = addButton.dataset.addSdg;
            const selectedTags = document.getElementById('registrationSdgSelected');
            selectedTags.querySelector('.sdg-empty')?.remove();
            const chip = document.createElement('span');
            chip.className = 'sdg-chip'; chip.dataset.sdgChip = tag;
            chip.innerHTML = `${safeText(tag)}<button type="button" data-remove-sdg="${safeText(tag)}" title="Remove ${safeText(tag)}" aria-label="Remove ${safeText(tag)}">${icon('x')}</button>`;
            selectedTags.appendChild(chip); addButton.classList.add('selected');
          }
          if (removeButton) {
            const tag = removeButton.dataset.removeSdg;
            removeButton.closest('[data-sdg-chip]')?.remove();
            sdgPicker.querySelector(`[data-add-sdg="${CSS.escape(tag)}"]`)?.classList.remove('selected');
            if (!document.querySelectorAll('[data-sdg-chip]').length) document.getElementById('registrationSdgSelected').innerHTML = '<span class="sdg-empty">No SDG goals selected yet.</span>';
          }
        });
        document.getElementById('saveRegistrationBtn')?.addEventListener('click', () => {
          const team = accessibleTeams()[0] || teams[0];
          const rows = [...document.querySelectorAll('.registration-member-row')];
          const members = rows.map(row => ({ name: row.querySelector('.registration-member-name').value.trim(), email: row.querySelector('.registration-member-email').value.trim() }));
          const mentor = document.getElementById('registrationMentorInput')?.value.trim() || '';
          const validStudents = members.every(member => users.some(user => user.role === 'student' && user.name === member.name && user.email === member.email));
          const validMentor = users.some(user => user.role === 'teacher' && user.name === mentor);
          if (!validStudents || !validMentor) { toast('Choose registered users', 'Every member must match an existing student account, and the mentor must match an existing mentor account.'); return; }
          const sdgTags = [...document.querySelectorAll('[data-sdg-chip]')].map(chip => chip.dataset.sdgChip);
          if (sdgTags.length === 0 || sdgTags.length > 3) { toast('Choose up to 3 SDG goals', 'Select at least one and no more than three goals aligned with your project.'); return; }
          Object.assign(team, { name: document.getElementById('registrationTeamInput').value.trim() || team.name, project: document.getElementById('registrationProjectInput').value.trim() || team.project, mentor, members: members.length, lead: members[0].name, sdgTags, memberDetails: members.map((member, index) => ({ ...member, role: index === 0 ? 'Team Lead' : 'Member' })) });
          toast('Registration saved', 'Your team members and mentor have been added to the registration.'); render();
        });
      }
  
      function bindInput(id, fn) { const el = document.getElementById(id); if (el) { let t; el.addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => fn(e.target.value), 120); }); } }
      function bindChange(id, fn) { document.getElementById(id)?.addEventListener('change', e => fn(e.target.value)); }
  
      function formatTemplateFileSize(bytes) { if (bytes < 1024) return `${bytes} B`; if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`; return `${(bytes / 1024 / 1024).toFixed(1)} MB`; }
      function handleEvaluationTemplateUpload(event) {
        const file = event.target.files?.[0]; if (!file) return;
        const ext = (file.name.split('.').pop() || '').toUpperCase();
        if (!['XLSX', 'XLS', 'CSV'].includes(ext)) { toast('Unsupported template', 'Choose an Excel workbook or CSV file.'); event.target.value = ''; return; }
        const stage = document.getElementById('evaluationTemplateStage')?.value || 'Ideation → First Prototype';
        const id = `uploaded-template-${Date.now()}`;
        evaluationTemplates.unshift({ id, name: file.name.replace(/\.(xlsx|xls|csv)$/i, '') || 'Uploaded evaluation template', stage, format: ext === 'CSV' ? 'CSV file' : 'Excel workbook', version: 'Draft', status: 'Draft', updated: 'Just now', source: 'Admin upload', size: formatTemplateFileSize(file.size), description: `Uploaded ${ext} template for ${stage}. Review the file structure before making it active.` });
        render();
        toast('Template uploaded', `${file.name} was added to the ${stage} template library as a draft.`);
        event.target.value = '';
      }
      function reviewEvaluationTemplate(id) {
        const template = evaluationTemplates.find(x => x.id === id); if (!template) return;
        openModal(`<div class="modal-head"><div><h3>${safeText(template.name)}</h3><p>Evaluation template details and change review</p></div><button class="icon-btn" id="modalClose" aria-label="Close template details">${icon('x')}</button></div><div class="modal-body"><dl class="detail-list"><div class="detail-row"><dt>Stage</dt><dd>${safeText(template.stage)}</dd></div><div class="detail-row"><dt>Format</dt><dd>${safeText(template.format)}</dd></div><div class="detail-row"><dt>Version</dt><dd>${safeText(template.version)}</dd></div><div class="detail-row"><dt>Source</dt><dd>${safeText(template.source)}</dd></div>${template.size ? `<div class="detail-row"><dt>File size</dt><dd>${safeText(template.size)}</dd></div>` : ''}<div class="detail-row"><dt>Last updated</dt><dd>${safeText(template.updated)}</dd></div></dl><div class="notice" style="margin-top:14px"><strong>Review note:</strong> ${safeText(template.description)}</div></div><div class="modal-foot"><button class="btn" id="modalCancel">Close</button></div>`);
      }
      function activateEvaluationTemplate(id) {
        const template = evaluationTemplates.find(x => x.id === id); if (!template) return;
        activeEvaluationTemplateIds[template.stage] = id;
        evaluationTemplates = evaluationTemplates.map(item => item.stage === template.stage ? { ...item, status: item.id === id ? 'Active' : item.status === 'Active' ? 'Archived' : item.status } : item);
        render();
        toast('Template activated', `${template.name} is now the active template for ${template.stage}.`);
      }
  
      function paginate(items, page, perPage) {
        const totalPages = Math.max(1, Math.ceil(items.length / perPage)); const current = Math.min(Math.max(1, page), totalPages); const start = (current - 1) * perPage;
        return { items: items.slice(start, start + perPage), page: current, totalPages, total: items.length, start };
      }
      function paginationHtml(p, key) {
        if (p.totalPages <= 1) return `<div class="pagination"><span>${p.total} item${p.total === 1 ? '' : 's'}</span></div>`;
        return `<div class="pagination"><span>Showing ${p.start + 1}–${Math.min(p.start + p.items.length, p.total)} of ${p.total}</span><div class="pager-buttons"><button class="page-btn" data-pager="${key}:${p.page - 1}" ${p.page === 1 ? 'disabled' : ''}>‹</button>${Array.from({ length: p.totalPages }, (_, i) => i + 1).map(n => `<button class="page-btn ${n === p.page ? 'active' : ''}" data-pager="${key}:${n}">${n}</button>`).join('')}<button class="page-btn" data-pager="${key}:${p.page + 1}" ${p.page === p.totalPages ? 'disabled' : ''}>›</button></div></div>`;
      }
  
      function openModal(html) {
        const wrap = document.getElementById('modalBackdrop'), modal = document.getElementById('modal'); modal.className = 'modal'; modal.innerHTML = html; wrap.classList.add('open'); wrap.setAttribute('aria-hidden', 'false');
        document.getElementById('modalClose')?.addEventListener('click', closeModal); document.getElementById('modalCancel')?.addEventListener('click', closeModal);
      }
      function closeModal() { const w = document.getElementById('modalBackdrop'); w.classList.remove('open'); w.setAttribute('aria-hidden', 'true'); }
      function openDrawer(html) { document.getElementById('drawer').innerHTML = html; document.getElementById('drawer').classList.add('open'); document.getElementById('drawer').setAttribute('aria-hidden', 'false'); document.getElementById('drawerBackdrop').classList.add('open'); document.getElementById('drawerClose')?.addEventListener('click', closeDrawer); }
      function closeDrawer() { document.getElementById('drawer').classList.remove('open'); document.getElementById('drawer').setAttribute('aria-hidden', 'true'); document.getElementById('drawerBackdrop').classList.remove('open'); }
  
      function openPastHackathonDrawer(id) {
        const item = pastHackathons.find(x => x.id === id); if (!item) return;
        const topTeams = item.topTeams.map(team => `<div class="history-team-row"><div class="history-rank">${team.rank}</div><div class="history-team-copy"><strong>${safeText(team.name)}</strong><span>${safeText(team.project)} · ${safeText(team.category)}</span><small>${safeText(team.highlight)}</small></div><div class="history-team-result"><span class="badge success">${safeText(team.outcome || 'Passed')}</span><b>${team.score.toFixed(1)}</b></div></div>`).join('');
        const incidents = item.incidents.map(incident => `<div class="history-incident"><div class="history-incident-top"><strong>${safeText(incident[1])}</strong><span class="badge ${incident[3] === 'Closed' ? 'success' : 'neutral'}">${safeText(incident[3])}</span></div><time>${safeText(incident[0])}</time><p>${safeText(incident[2])}</p></div>`).join('');
        openDrawer(`<div class="drawer-head"><div><h3>${safeText(item.year)} hackathon details</h3><p>${safeText(item.name)}</p></div><button class="icon-btn" id="drawerClose" aria-label="Close archive details">${icon('x')}</button></div><div class="drawer-body"><section class="history-summary"><strong>${safeText(item.summary)}</strong><div class="history-meta-grid"><div><small>Dates</small><b>${safeText(item.dates)}</b></div><div><small>Teams registered</small><b>${item.teams}</b></div><div><small>Participants</small><b>${item.participants}</b></div><div><small>Winner</small><b>${safeText(item.winner)} · ${item.score.toFixed(1)}</b></div><div><small>Top teams shown</small><b>${item.topTeams.length} passed to final ranking</b></div><div><small>Recorded incidents</small><b>${item.incidents.length}</b></div></div></section><section class="history-drawer-section"><div class="drawer-section-kicker">Teams that passed to final ranking</div><div class="history-team-list">${topTeams}</div></section><section class="history-drawer-section"><div class="drawer-section-kicker">Incidents and resolutions</div><div class="history-incident-list">${incidents}</div></section><section class="history-drawer-section"><div class="drawer-section-kicker">Operations</div><div class="history-operations"><div><small>Venue</small><strong>${safeText(item.venue)}</strong></div><div><small>Judging panel</small><strong>${safeText(item.judges)}</strong></div></div></section></div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button></div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer);
      }
  
      function openUserProfileDrawer(id) {
        const user = users.find(x => x.id === id); if (!user) return;
        const profile = studentProfileFor(user);
        const isStudent = user.role === 'student';
        const teamRecord = isStudent ? teams.find(team => team.name === user.team) : null;
        openDrawer(`<div class="drawer-head"><div><h3>${isStudent ? 'Student resume' : 'User profile'}</h3><p>Profile, team and portal context</p></div><button class="icon-btn" id="drawerClose" aria-label="Close profile">${icon('x')}</button></div><div class="drawer-body"><section class="drawer-profile-hero"><div class="drawer-profile-avatar">${avatarIcon()}</div><div class="drawer-profile-copy"><strong>${safeText(user.name)}</strong><span>${safeText(effectiveRoleLabel(user))}</span><small>${safeText(user.email)}</small></div></section><div class="drawer-profile-tags"><span class="drawer-profile-tag"><small>Class / year</small><strong>${isStudent ? safeText(profile.classLevel) : '—'}</strong></span><span class="drawer-profile-tag"><small>${isStudent ? 'Team' : 'Team / context'}</small><strong>${safeText(user.team || 'Not assigned')}</strong></span></div><dl class="detail-list"><div class="detail-row"><dt>Role</dt><dd>${safeText(effectiveRoleLabel(user))}</dd></div>${teamRecord ? `<div class="detail-row"><dt>Team project</dt><dd>${safeText(teamRecord.project)}</dd></div>` : ''}<div class="detail-row"><dt>Account status</dt><dd><span class="badge success">Active</span></dd></div><div class="detail-row"><dt>Effective permissions</dt><dd>${permissionsFor(user).length}</dd></div></dl>${isStudent ? `<section class="drawer-resume-section"><div class="drawer-section-kicker">Student resume</div><div class="drawer-resume-item"><h4>About</h4><p>${safeText(profile.bio)}</p></div><div class="drawer-resume-item"><h4>What this student worked on</h4><p>${safeText(profile.contributions)}</p></div><div class="drawer-resume-item"><h4>Interests</h4><p>${safeText(profile.interests)}</p></div><div class="drawer-resume-item"><h4>Skills</h4><p>${safeText(profile.skills)}</p></div><div class="drawer-resume-item drawer-resume-support"><h4>Support needs</h4><p>${safeText(profile.helpNeeded)}</p></div></section>` : `<div class="drawer-profile-note">This profile belongs to a ${safeText(effectiveRoleLabel(user))} account. Use Manage access to review role permissions.</div>`}</div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button>${has('roles.manage') ? `<button class="btn primary" id="drawerManageAccess">${icon('settings')} Manage access</button>` : ''}</div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer);
        document.getElementById('drawerManageAccess')?.addEventListener('click', () => { closeDrawer(); state.selectedPermissionUser = user.id; state.page = 'roles'; render(); });
      }
  
      function openTeamMemberResumeDrawer(teamId, index) {
        const team = teams.find(item => item.id === teamId); const member = team && teamMembersFor(team)[Number(index)];
        if (!team || !member) return;
        const user = users.find(item => item.name === member.name);
        if (user) { openUserProfileDrawer(user.id); return; }
        openDrawer(`<div class="drawer-head"><div><h3>Student resume</h3><p>Team member profile</p></div><button class="icon-btn" id="drawerClose" aria-label="Close profile">${icon('x')}</button></div><div class="drawer-body"><section class="drawer-profile-hero"><div class="drawer-profile-avatar">${avatarIcon()}</div><div class="drawer-profile-copy"><strong>${safeText(member.name)}</strong><span>${safeText(member.role)}</span><small>${safeText(team.name)}</small></div></section><div class="drawer-profile-note">This member is registered on ${safeText(team.name)}, but a full resume has not been added to the portal yet.</div><dl class="detail-list"><div class="detail-row"><dt>Team</dt><dd>${safeText(team.name)}</dd></div><div class="detail-row"><dt>Project</dt><dd>${safeText(team.project)}</dd></div><div class="detail-row"><dt>Role</dt><dd>${safeText(member.role)}</dd></div></dl></div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button></div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer);
      }
  
      function openProfileEditModal() {
        const user = currentUser();
        openModal(`<div class="modal-head"><div><h3>Edit Profile</h3><p>Update the name and email shown across your portal.</p></div><button class="icon-btn" id="modalClose" aria-label="Close edit profile dialog">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field full"><label for="profileNameInput">Full name</label><input class="input" id="profileNameInput" value="${safeText(user.name)}"></div><div class="form-field full"><label for="profileEmailInput">Email</label><input class="input" id="profileEmailInput" type="email" value="${safeText(user.email)}"></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="saveProfileBtn">${icon('save')} Save Profile</button></div>`);
        document.getElementById('saveProfileBtn')?.addEventListener('click', () => {
          const name = document.getElementById('profileNameInput').value.trim();
          const email = document.getElementById('profileEmailInput').value.trim();
          if (!name || !email) { toast('Missing information', 'Name and email are required.'); return; }
          if (users.some(item => item.id !== user.id && item.email.toLowerCase() === email.toLowerCase())) { toast('Email already in use', 'Use a different email address.'); return; }
          const previousName = user.name;
          Object.assign(user, { name, email });
          teams.forEach(team => { if (team.lead === previousName) team.lead = name; if (team.mentor === previousName) team.mentor = name; });
          auditEntries.unshift({ actor: name, action: 'Updated profile details', target: name, time: 'Now' });
          closeModal(); toast('Profile updated', 'Your profile details have been saved.'); render();
        });
      }
  
      function openChangePasswordModal() {
        openModal(`<div class="modal-head"><div><h3>Change Password</h3><p>Choose a strong password for your portal account.</p></div><button class="icon-btn" id="modalClose" aria-label="Close change password dialog">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field full"><label for="currentPasswordInput">Current password</label><input class="input" id="currentPasswordInput" type="password" autocomplete="current-password"></div><div class="form-field"><label for="newPasswordInput">New password</label><input class="input" id="newPasswordInput" type="password" autocomplete="new-password"></div><div class="form-field"><label for="confirmPasswordInput">Confirm password</label><input class="input" id="confirmPasswordInput" type="password" autocomplete="new-password"></div></div><div class="notice" style="margin-top:14px">Use at least 8 characters with a mix of letters and numbers.</div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="savePasswordBtn">${icon('lock')} Update password</button></div>`);
        document.getElementById('savePasswordBtn')?.addEventListener('click', () => {
          const next = document.getElementById('newPasswordInput').value;
          const confirm = document.getElementById('confirmPasswordInput').value;
          if (next.length < 8) { toast('Password too short', 'Use at least 8 characters.'); return; }
          if (next !== confirm) { toast('Passwords do not match', 'Enter the same new password twice.'); return; }
          localStorage.setItem('rcaDemoPasswordUpdated', '1');
          closeModal(); toast('Password updated', 'Your account password has been changed for this prototype session.');
        });
      }
  
      function openNotificationPreferencesModal() {
        openModal(`<div class="modal-head"><div><h3>Notification Preferences</h3><p>Choose which portal updates you want to receive.</p></div><button class="icon-btn" id="modalClose" aria-label="Close notification preferences dialog">${icon('x')}</button></div><div class="modal-body"><div class="permission-groups"><div class="permission-row"><div class="permission-copy"><strong>Hackathon announcements</strong><span>Important event notices and schedule changes.</span></div><label class="switch"><input type="checkbox" checked><span class="switch-track"></span></label></div><div class="permission-row"><div class="permission-copy"><strong>Messages and support</strong><span>Replies to conversations and support requests.</span></div><label class="switch"><input type="checkbox" checked><span class="switch-track"></span></label></div><div class="permission-row"><div class="permission-copy"><strong>Evaluation updates</strong><span>Scoring assignments and evaluation reminders.</span></div><label class="switch"><input type="checkbox" checked><span class="switch-track"></span></label></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="saveNotificationPrefsBtn">${icon('save')} Save preferences</button></div>`);
        document.getElementById('saveNotificationPrefsBtn')?.addEventListener('click', () => { closeModal(); toast('Preferences saved', 'Your notification preferences have been updated.'); });
      }
  
      function openSecuritySessionsModal() {
        openModal(`<div class="modal-head"><div><h3>Security &amp; Sessions</h3><p>Review the devices currently connected to your account.</p></div><button class="icon-btn" id="modalClose" aria-label="Close security sessions dialog">${icon('x')}</button></div><div class="modal-body"><div class="profile-info-row" style="border-top:1px solid #eef1f4"><span class="profile-info-icon">${icon('dashboard')}</span><div class="profile-info-copy"><strong>Current browser session</strong><span>Windows · Chrome · Kigali, Rwanda</span></div><span class="profile-info-value"><span class="badge success">Active now</span></span></div><div class="notice" style="margin-top:16px">This prototype has one active session. A production version can connect this view to session management and sign-out controls.</div></div><div class="modal-foot"><button class="btn" id="modalCancel">Close</button></div>`);
      }
  
      function openApiAccessModal() {
        openModal(`<div class="modal-head"><div><h3>API Access</h3><p>Manage API tokens and integrations for this portal.</p></div><button class="icon-btn" id="modalClose" aria-label="Close API access dialog">${icon('x')}</button></div><div class="modal-body"><div class="profile-info-row" style="border-top:1px solid #eef1f4"><span class="profile-info-icon">${icon('link')}</span><div class="profile-info-copy"><strong>API access</strong><span>No active API tokens are connected to this workspace.</span></div><span class="profile-info-value"><span class="badge neutral">Not configured</span></span></div><div class="notice" style="margin-top:16px">API integrations can be configured from the administrator Settings page when this workspace is connected to a backend service.</div></div><div class="modal-foot"><button class="btn" id="modalCancel">Close</button>${has('settings.manage') ? `<button class="btn primary" id="openSettingsFromApiBtn">${icon('settings')} Open Settings</button>` : ''}</div>`);
        document.getElementById('openSettingsFromApiBtn')?.addEventListener('click', () => { closeModal(); state.page = 'settings'; render(); });
      }
  
      function openDeleteConfirm(kind, id, label) {
        const isUser = kind === 'user';
        const isTemplate = kind === 'template';
        const kindLabel = isUser ? 'user' : kind === 'team' ? 'team' : isTemplate ? 'template' : 'announcement';
        openModal(`<div class="modal-head"><div><h3>Delete ${kindLabel}?</h3><p>This action removes the record from this prototype workspace.</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="confirm-visual">${icon('trash')}</div><h3 style="margin:0 0 7px;font-size:15px">Are you sure?</h3><p style="margin:0;color:var(--muted);font-size:11px;line-height:1.6">You are about to delete <strong>${safeText(label)}</strong>. This cannot be undone in the current session.</p></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn danger" id="confirmDeleteBtn">${icon('trash')} Delete</button></div>`);
        document.getElementById('confirmDeleteBtn')?.addEventListener('click', () => {
          if (isUser) { const i = users.findIndex(x => x.id === id); if (i >= 0) users.splice(i, 1); }
          else if (kind === 'team') { const i = teams.findIndex(x => x.id === id); if (i >= 0) teams.splice(i, 1); }
          else if (kind === 'announcement') { const i = announcements.findIndex(x => x.id === id); if (i >= 0) announcements.splice(i, 1); }
          else if (isTemplate) { const template = evaluationTemplates.find(x => x.id === id); evaluationTemplates = evaluationTemplates.filter(x => x.id !== id); if (template && activeEvaluationTemplateIds[template.stage] === id) delete activeEvaluationTemplateIds[template.stage]; }
          closeModal(); toast(`${kindLabel.charAt(0).toUpperCase() + kindLabel.slice(1)} deleted`, `${label} was removed.`); render();
        });
      }
  
      function openTeamDrawer(id) {
        const t = teams.find(x => x.id === id); if (!t) return;
        const ranked = rankedTeams().find(team => team.id === id);
        const members = teamMembersFor(t);
        openDrawer(`<div class="drawer-head"><div><h3>${safeText(t.name)}</h3><p>${safeText(t.project)}</p></div><button class="icon-btn" id="drawerClose">${icon('x')}</button></div><div class="drawer-body"><dl class="detail-list"><div class="detail-row"><dt>Current rank</dt><dd>${ranked?.score === null ? '—' : '#' + (rankedTeams().findIndex(team => team.id === id) + 1)}</dd></div><div class="detail-row"><dt>Team lead</dt><dd>${safeText(t.lead)}</dd></div><div class="detail-row"><dt>Mentor</dt><dd>${safeText(t.mentor)}</dd></div><div class="detail-row"><dt>Project category</dt><dd>${safeText(t.category)}</dd></div><div class="detail-row"><dt>Members</dt><dd>${t.members}</dd></div><div class="detail-row"><dt>Hackathon stage</dt><dd>${statusBadge(ranked?.phase || 'Ideation')}</dd></div><div class="detail-row"><dt>Latest score</dt><dd>${ranked?.score === null ? 'Pending' : ranked.score.toFixed(1)}</dd></div></dl><div style="margin-top:18px"><h4 style="margin:0 0 7px;font-size:12px">Project summary</h4><p style="margin:0;color:var(--muted);font-size:11.5px">${safeText(t.project)} is the team’s registered hackathon project. This preview keeps the operational details needed by mentors and evaluators.</p></div><section class="drawer-members"><div class="drawer-section-kicker">Team members · select to view resume</div>${members.map((member, i) => `<button class="drawer-member-row" type="button" data-team-member-id="${safeText(t.id)}" data-team-member-index="${i}"><span class="mini-avatar">${avatarIcon()}</span><span><strong>${safeText(member.name)}</strong><small>${safeText(member.role)}</small></span>${icon('arrowRight')}</button>`).join('')}</section></div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button></div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer);
        document.querySelectorAll('[data-team-member-id]').forEach(button => button.addEventListener('click', () => openTeamMemberResumeDrawer(button.dataset.teamMemberId, button.dataset.teamMemberIndex)));
      }
  
      function openTeamModal(id) {
        const t = teams.find(x => x.id === id);
        openModal(`<div class="modal-head"><div><h3>${t ? 'Edit team' : 'Create team'}</h3><p>${t ? 'Update the visible team information.' : 'Register a new hackathon team.'}</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field"><label>Team name</label><input class="input" id="teamNameInput" value="${safeText(t?.name || '')}"></div><div class="form-field"><label>Project name</label><input class="input" id="teamProjectInput" value="${safeText(t?.project || '')}"></div><div class="form-field"><label>Team lead</label><input class="input" id="teamLeadInput" value="${safeText(t?.lead || '')}"></div><div class="form-field"><label>Mentor</label><input class="input" id="teamMentorInput" value="${safeText(t?.mentor || '')}"></div><div class="form-field"><label>Category</label><input class="input" id="teamCategoryInput" value="${safeText(t?.category || 'Software')}"></div><div class="form-field"><label>Members</label><input class="input" id="teamMembersInput" type="number" min="1" max="10" value="${t?.members || 4}"></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="saveTeamBtn">${icon('save')} Save team</button></div>`);
        document.getElementById('saveTeamBtn').addEventListener('click', () => {
          const name = document.getElementById('teamNameInput').value.trim(), project = document.getElementById('teamProjectInput').value.trim();
          if (!name || !project) { toast('Missing information', 'Team name and project name are required.'); return; }
          if (t) { Object.assign(t, { name, project, lead: document.getElementById('teamLeadInput').value.trim(), mentor: document.getElementById('teamMentorInput').value.trim(), category: document.getElementById('teamCategoryInput').value.trim(), members: Number(document.getElementById('teamMembersInput').value) || 4 }); }
          else teams.push({ id: `T-${String(teams.length + 1).padStart(3, '0')}`, name, project, lead: document.getElementById('teamLeadInput').value.trim(), mentor: document.getElementById('teamMentorInput').value.trim(), category: document.getElementById('teamCategoryInput').value.trim(), members: Number(document.getElementById('teamMembersInput').value) || 4, stage: 'Draft', assigned: false });
          closeModal(); toast('Team saved', `${name} has been ${t ? 'updated' : 'created'}.`); render();
        });
      }
  
      function openPitchDrawer(id) {
        const p = pitches.find(x => x.id === id); if (!p) return;
        openDrawer(`<div class="drawer-head"><div><h3>${p.team}</h3><p>Pitch slot ${p.id}</p></div><button class="icon-btn" id="drawerClose">${icon('x')}</button></div><div class="drawer-body"><dl class="detail-list"><div class="detail-row"><dt>Date</dt><dd>${formatDate(p.date)}</dd></div><div class="detail-row"><dt>Time</dt><dd>${p.time}</dd></div><div class="detail-row"><dt>Room</dt><dd>${p.room}</dd></div><div class="detail-row"><dt>Evaluator panel</dt><dd>${p.panel}</dd></div><div class="detail-row"><dt>Status</dt><dd>${statusBadge(p.status)}</dd></div></dl></div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button>${has('pitch_schedule.edit') ? `<button class="btn primary" id="drawerEditPitch">${icon('edit')} Edit slot</button>` : ''}</div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer); document.getElementById('drawerEditPitch')?.addEventListener('click', () => { closeDrawer(); openPitchModal(p.id); });
      }
  
      function openPitchModal(id) {
        const p = pitches.find(x => x.id === id);
        openModal(`<div class="modal-head"><div><h3>${p ? 'Edit pitch slot' : 'Add pitch slot'}</h3><p>Assign a team, time, room and evaluation panel.</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field full"><label>Team</label><select class="input" id="pitchTeam">${teams.map(t => `<option ${p?.team === t.name ? 'selected' : ''}>${t.name}</option>`).join('')}</select></div><div class="form-field"><label>Date</label><input class="input" type="date" id="pitchDate" value="${p?.date || '2026-08-18'}"></div><div class="form-field"><label>Time</label><input class="input" type="time" id="pitchTime" value="${p?.time || '09:00'}"></div><div class="form-field"><label>Room</label><select class="input" id="pitchRoom">${['Innovation Lab A', 'Innovation Lab B', 'Main Hall'].map(r => `<option ${p?.room === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div><div class="form-field"><label>Panel</label><select class="input" id="pitchPanel">${['Panel 1', 'Panel 2', 'Panel 3', 'Panel 4'].map(r => `<option ${p?.panel === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div><div class="form-field full"><label>Status</label><select class="input" id="pitchStatus"><option ${p?.status === 'Draft' ? 'selected' : ''}>Draft</option><option ${p?.status === 'Published' ? 'selected' : ''}>Published</option></select></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="savePitchBtn">${icon('save')} Save slot</button></div>`);
        document.getElementById('savePitchBtn').addEventListener('click', () => {
          const data = { team: document.getElementById('pitchTeam').value, date: document.getElementById('pitchDate').value, time: document.getElementById('pitchTime').value, room: document.getElementById('pitchRoom').value, panel: document.getElementById('pitchPanel').value, status: document.getElementById('pitchStatus').value };
          if (p) Object.assign(p, data); else pitches.push({ id: `P-${String(pitches.length + 1).padStart(2, '0')}`, ...data });
          closeModal(); toast('Pitch slot saved', `${data.team} is scheduled for ${formatDate(data.date)} at ${data.time}.`); render();
        });
      }
  
      function openClarificationDrawer(id) {
        const c = clarifications.find(x => x.id === id); if (!c) return;
        const canReply = has('support.reply');
        openDrawer(`<div class="drawer-head"><div><h3>${c.subject}</h3><p>${c.team} · ${c.created}</p></div><button class="icon-btn" id="drawerClose">${icon('x')}</button></div><div class="drawer-body"><div style="margin-bottom:18px"><span>${statusBadge(c.status)}</span><h4 style="margin:14px 0 6px;font-size:12px">Support request</h4><p style="margin:0;color:var(--muted);font-size:12px;line-height:1.65">${c.message}</p></div>${c.reply ? `<div style="border-top:1px solid var(--line);padding-top:16px"><h4 style="margin:0 0 6px;font-size:12px">Response</h4><p style="margin:0;color:var(--muted);font-size:12px;line-height:1.65">${c.reply}</p></div>` : ''}${canReply ? `<div style="border-top:1px solid var(--line);padding-top:16px;margin-top:16px"><div class="form-field"><label>${c.reply ? 'Update response' : 'Reply to request'}</label><textarea class="textarea" id="clarificationReply">${safeText(c.reply)}</textarea></div></div>` : ''}</div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button>${canReply ? `<button class="btn primary" id="saveClarificationReply">${icon('send')} Save response</button>` : ''}</div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer);
        document.getElementById('saveClarificationReply')?.addEventListener('click', () => { const val = document.getElementById('clarificationReply').value.trim(); if (!val) { toast('Response required', 'Enter a reply before saving.'); return; } c.reply = val; c.status = 'Answered'; closeDrawer(); toast('Response saved', `${c.team} can now see the support response.`); render(); });
      }
  
      function openClarificationModal() {
        openModal(`<div class="modal-head"><div><h3>New support request</h3><p>Ask the hackathon support team. This request is not limited to your assigned mentor.</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field full"><label>Subject</label><input class="input" id="clarificationSubject" placeholder="e.g. Pitch format"></div><div class="form-field full"><label>Question</label><textarea class="textarea" id="clarificationMessage" placeholder="Describe what you need help with…"></textarea></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="submitClarificationBtn">${icon('send')} Submit request</button></div>`);
        document.getElementById('submitClarificationBtn').addEventListener('click', () => { const subject = document.getElementById('clarificationSubject').value.trim(), message = document.getElementById('clarificationMessage').value.trim(); if (!subject || !message) { toast('Missing information', 'Add both a subject and question.'); return; } clarifications.unshift({ id: `C-${String(clarifications.length + 1).padStart(3, '0')}`, team: currentUser().role === 'student' ? (teams.find(t => t.lead === currentUser().name)?.name || currentUser().team) : 'General Support', subject, message, status: 'Open', created: 'Aug 13, 2026', reply: '' }); closeModal(); toast('Support request submitted', 'Your question is now visible to permitted support responders.'); render(); });
      }
  
      function openMessageDrawer(id) {
        const m = messages.find(x => x.id === id); if (!m) return;
        m.unread = false;
        openDrawer(`<div class="drawer-head"><div><h3>${safeText(m.subject)}</h3><p>${safeText(m.from)} → ${safeText(m.to)}</p></div><button class="icon-btn" id="drawerClose">${icon('x')}</button></div><div class="drawer-body"><p style="margin:0;color:var(--muted);font-size:12.5px;line-height:1.7">${safeText(m.body)}</p><div class="subtle" style="margin-top:18px">${safeText(m.time)}</div></div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button>${has('messages.send') ? `<button class="btn primary" id="replyMessageBtn">${icon('send')} Reply</button>` : ''}</div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer);
        document.getElementById('replyMessageBtn')?.addEventListener('click', () => { closeDrawer(); openMessageModal(m.from, m.subject); });
      }
  
      function openMessageModal(to = '', subject = '') {
        const recipients = ['All participants', 'Teachers / Mentors', 'Evaluators', 'Paola Admin', ...users.filter(u => u.id !== currentUser().id).map(u => u.name)];
        openModal(`<div class="modal-head"><div><h3>New message</h3><p>Send a direct or role-based message.</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field full"><label>Recipient</label><select class="input" id="messageTo">${recipients.map(r => `<option ${r === to ? 'selected' : ''}>${safeText(r)}</option>`).join('')}</select></div><div class="form-field full"><label>Subject</label><input class="input" id="messageSubject" value="${safeText(subject ? `Re: ${subject}` : '')}"></div><div class="form-field full"><label>Message</label><textarea class="textarea" id="messageBody" placeholder="Write your message…"></textarea></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="sendMessageBtn">${icon('send')} Send message</button></div>`);
        document.getElementById('sendMessageBtn').addEventListener('click', () => { const rec = document.getElementById('messageTo').value, sub = document.getElementById('messageSubject').value.trim(), body = document.getElementById('messageBody').value.trim(); if (!sub || !body) { toast('Missing information', 'Add a subject and message.'); return; } messages.unshift({ id: `M-${String(messages.length + 1).padStart(3, '0')}`, from: currentUser().name, to: rec, subject: sub, body, time: 'Now', unread: false }); closeModal(); toast('Message sent', `Your message was sent to ${rec}.`); render(); });
      }
  
      function openAnnouncementModal() {
        openModal(`<div class="modal-head"><div><h3>New announcement</h3><p>Publish an update to the hackathon audience.</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field full"><label>Audience</label><select class="input" id="announcementAudience"><option>All participants</option><option>Students</option><option>Teachers / Mentors</option><option>Evaluators</option></select></div><div class="form-field full"><label>Title</label><input class="input" id="announcementTitle"></div><div class="form-field full"><label>Announcement</label><textarea class="textarea" id="announcementBody"></textarea></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="publishAnnouncementBtn">${icon('send')} Publish</button></div>`);
        document.getElementById('publishAnnouncementBtn').addEventListener('click', () => { const title = document.getElementById('announcementTitle').value.trim(), body = document.getElementById('announcementBody').value.trim(); if (!title || !body) { toast('Missing information', 'Add a title and announcement.'); return; } announcements.unshift({ id: `A-${String(announcements.length + 1).padStart(3, '0')}`, title, body, time: 'Just now' }); closeModal(); toast('Announcement published', `${title} is now visible to the selected audience.`); render(); });
      }
  
      function openInviteUserModal() {
        openModal(`<div class="modal-head"><div><h3>Invite user</h3><p>Add a user and assign the initial base role.</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field"><label>Full name</label><input class="input" id="inviteName"></div><div class="form-field"><label>Email</label><input class="input" id="inviteEmail" type="email"></div><div class="form-field full"><label>Base role</label><select class="input" id="inviteRole"><option value="student">Student</option><option value="teacher">Teacher / Mentor</option><option value="evaluator">Evaluator</option><option value="admin">Super Admin</option></select></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="inviteSaveBtn">${icon('send')} Add user</button></div>`);
        document.getElementById('inviteSaveBtn').addEventListener('click', () => { const name = document.getElementById('inviteName').value.trim(), email = document.getElementById('inviteEmail').value.trim(), role = document.getElementById('inviteRole').value; if (!name || !email) { toast('Missing information', 'Name and email are required.'); return; } users.push({ id: `u${users.length + 1}`, name, email, role, team: role === 'student' ? 'Unassigned team' : role === 'teacher' ? 'No assigned teams' : role === 'evaluator' ? 'No evaluations' : 'System wide', extra: [] }); closeModal(); toast('User added', `${name} was added as ${roleNames[role]}.`); render(); });
      }
  
      function openEvaluatorModal() {
        if (!has('users.manage')) return;
        openModal(`<div class="modal-head"><div><h3>Add evaluator</h3><p>Create an evaluator account for the hackathon scoring panel.</p></div><button class="icon-btn" id="modalClose" aria-label="Close add evaluator dialog">${icon('x')}</button></div><div class="modal-body"><div class="form-grid"><div class="form-field"><label for="evaluatorNameInput">Full name</label><input class="input" id="evaluatorNameInput" placeholder="Evaluator name"></div><div class="form-field"><label for="evaluatorEmailInput">Email</label><input class="input" id="evaluatorEmailInput" type="email" placeholder="name@example.org"></div><div class="form-field full"><label for="evaluatorAssignmentInput">Panel / assignment</label><input class="input" id="evaluatorAssignmentInput" value="No evaluations" placeholder="Panel 1 or No evaluations"></div></div></div><div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn primary" id="saveEvaluatorBtn">${icon('plus')} Add evaluator</button></div>`);
        document.getElementById('saveEvaluatorBtn')?.addEventListener('click', () => {
          const name = document.getElementById('evaluatorNameInput').value.trim();
          const email = document.getElementById('evaluatorEmailInput').value.trim();
          const assignment = document.getElementById('evaluatorAssignmentInput').value.trim() || 'No evaluations';
          if (!name || !email) { toast('Missing information', 'Evaluator name and email are required.'); return; }
          if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) { toast('Email already in use', 'Use a different email address for this evaluator.'); return; }
          users.push({ id: `evaluator-${Date.now()}`, name, email, role: 'evaluator', team: assignment, extra: [] });
          auditEntries.unshift({ actor: currentUser().name, action: 'Added evaluator', target: name, time: 'Now' });
          closeModal(); toast('Evaluator added', `${name} can now be assigned to evaluation work.`); render();
        });
      }
  
      function gradeSelectionsForTotal(total) {
        const criteria = flatEvaluationCriteria();
        if (!Number.isFinite(total)) return {};
        let states = new Map([[0, []]]);
        for (const item of criteria) {
          const next = new Map();
          for (const [sum, letters] of states.entries()) {
            for (const [grade, value] of Object.entries(item.options)) {
              const ns = sum + Math.round(Number(value) * 2);
              if (ns <= 200 && !next.has(ns)) next.set(ns, [...letters, grade]);
            }
          }
          states = next;
        }
        const letters = states.get(Math.round(total * 2));
        if (!letters) return {};
        return Object.fromEntries(criteria.map((item, i) => [item.id, letters[i]]));
      }
  
      function collectEvaluationSelection() {
        const grades = {};
        document.querySelectorAll('.grade-choice.selected').forEach(btn => { grades[btn.dataset.criterion] = btn.dataset.grade; });
        return grades;
      }
  
      function calculateEvaluation(grades) {
        const result = { total: 0, sectionTotals: {}, groupTotals: {}, count: 0 };
        evaluationTemplate.forEach(section => {
          result.sectionTotals[section.id] = 0;
          section.groups.forEach(group => {
            result.groupTotals[group.id] = 0;
            group.items.forEach(item => {
              const grade = grades[item.id];
              if (!grade) return;
              const value = Number(item.options[grade]);
              result.total += value; result.sectionTotals[section.id] += value; result.groupTotals[group.id] += value; result.count++;
            });
          });
        });
        return result;
      }
  
      function updateEvaluationUI() {
        const grades = collectEvaluationSelection(), calc = calculateEvaluation(grades), totalCriteria = flatEvaluationCriteria().length;
        flatEvaluationCriteria().forEach(item => {
          const mark = document.getElementById(`mark-${item.id}`), grade = grades[item.id];
          if (mark) mark.innerHTML = grade ? `<strong>${item.options[grade]}</strong> / ${item.max}` : `<span class="subtle">— / ${item.max}</span>`;
        });
        evaluationTemplate.forEach(section => {
          const el = document.getElementById(`section-total-${section.id}`); if (el) el.textContent = `${calc.sectionTotals[section.id]}/${section.max}`;
          section.groups.forEach(group => { const g = document.getElementById(`group-total-${group.id}`); if (g) g.textContent = `${calc.groupTotals[group.id]}/${group.max}`; });
        });
        const total = document.getElementById('evaluationTotal'), count = document.getElementById('evaluationCount'), fill = document.getElementById('evaluationProgressFill'), submit = document.getElementById('submitScoreBtn');
        if (total) total.textContent = Number.isInteger(calc.total) ? calc.total : calc.total.toFixed(1);
        if (count) count.textContent = `${calc.count}/${totalCriteria} criteria scored`;
        if (fill) fill.style.width = `${Math.round(calc.count / totalCriteria * 100)}%`;
        if (submit) { submit.disabled = calc.count !== totalCriteria; submit.title = calc.count === totalCriteria ? 'Submit completed evaluation' : 'Score every criterion before submitting'; }
        return calc;
      }
  
      function openScoringInsights() {
        const list = assignedEvaluations();
        const submittedTeams = list.filter(t => scores[t.name]?.status === 'Submitted' && Number.isFinite(scores[t.name]?.total));
        const avg = submittedTeams.length ? submittedTeams.reduce((sum, t) => sum + scores[t.name].total, 0) / submittedTeams.length : 0;
        const ordered = [...submittedTeams].sort((a, b) => scores[b.name].total - scores[a.name].total);
        const high = ordered[0], low = ordered[ordered.length - 1];
        openDrawer(`<div class="drawer-head"><div><h3>Scoring insights</h3><p>Summary of your currently assigned evaluations.</p></div><button class="icon-btn" id="drawerClose">${icon('x')}</button></div>
          <div class="drawer-body">
            <div class="score-summary" style="grid-template-columns:1fr 1fr"><div class="mini-stat"><strong>${submittedTeams.length}/${list.length}</strong><span>Submitted evaluations</span></div><div class="mini-stat"><strong>${submittedTeams.length ? avg.toFixed(1) : '—'}</strong><span>Average mark /100</span></div></div>
            <dl class="detail-list">
              <div class="detail-row"><dt>Highest submitted mark</dt><dd>${high ? `${safeText(high.name)} · ${scores[high.name].total}/100` : 'No submitted scores'}</dd></div>
              <div class="detail-row"><dt>Lowest submitted mark</dt><dd>${low ? `${safeText(low.name)} · ${scores[low.name].total}/100` : 'No submitted scores'}</dd></div>
              <div class="detail-row"><dt>Remaining evaluations</dt><dd>${Math.max(0, list.length - submittedTeams.length)}</dd></div>
            </dl>
            <div class="notice" style="margin-top:14px"><strong>How to use this:</strong> open Submitted Scores to review completed evaluations, or Assigned Evaluations to continue pending work.</div>
          </div><div class="drawer-foot"><button class="btn" id="drawerClose2">Close</button>${has('results.view') ? `<button class="btn primary" id="openResultsFromInsights">${icon('trophy')} View results</button>` : ''}</div>`);
        document.getElementById('drawerClose2')?.addEventListener('click', closeDrawer);
        document.getElementById('openResultsFromInsights')?.addEventListener('click', () => { closeDrawer(); state.page = 'results'; render(); });
      }
  
      function openScoreModal(teamId) {
        const t = teams.find(x => x.id === teamId); if (!t) return;
        const existing = scores[t.name] || { total: null, status: 'Pending' }, pitch = pitches.find(p => p.team === t.name);
        const savedGrades = existing.grades || gradeSelectionsForTotal(existing.total), note = existing.note || '';
        const sectionsHtml = evaluationTemplate.map(section => `
          <div class="evaluation-section">
            <div class="evaluation-section-head"><div><strong>${safeText(section.title)}</strong><span>Section maximum: ${section.max} points</span></div><div class="evaluation-section-total" id="section-total-${section.id}">0/${section.max}</div></div>
            <div class="rubric-table-scroll"><table class="rubric-table"><thead><tr><th>Evaluation criterion</th><th>Max</th><th>A–E grade / mark</th><th>Awarded</th></tr></thead><tbody>
              ${section.groups.map(group => `<tr class="rubric-group-row"><td colspan="4">${safeText(group.title)} <span class="rubric-group-meta"><span id="group-total-${group.id}">0/${group.max}</span> · ${safeText(group.description)}</span></td></tr>${group.items.map(item => `<tr><td><div class="criterion-name">${safeText(item.name)}</div></td><td class="criterion-max">${item.max}</td><td><div class="grade-options">${Object.entries(item.options).map(([grade, value]) => `<button type="button" class="grade-choice ${savedGrades[item.id] === grade ? 'selected' : ''}" data-criterion="${item.id}" data-grade="${grade}"><b>${grade}</b><small>${value}</small></button>`).join('')}</div></td><td class="criterion-awarded" id="mark-${item.id}">— / ${item.max}</td></tr>`).join('')}`).join('')}
            </tbody></table></div>
          </div>`).join('');
        openModal(`<div class="modal-head"><div><h3>Evaluation Sheet · ${safeText(t.name)}</h3><p>Official RCA Student-led Projects criteria · 100 points · A–E marking scale</p></div><button class="icon-btn" id="modalClose">${icon('x')}</button></div>
          <div class="evaluation-team-strip"><div><span>Project</span><strong>${safeText(t.project)}</strong></div><div><span>Pitch slot</span><strong>${pitch ? `${formatDate(pitch.date)} · ${pitch.time}` : 'Not scheduled'}</strong></div><div><span>Evaluation status</span><strong>${safeText(existing.status || 'Pending')}</strong></div></div>
          <div class="modal-body"><div class="evaluation-shell"><div class="evaluation-main">${sectionsHtml}</div><aside class="evaluation-aside"><h4 class="evaluation-summary-title">Scoring summary</h4><p class="evaluation-summary-sub">Complete all ${flatEvaluationCriteria().length} rows before submitting the final evaluation.</p><div class="evaluation-progress"><div class="evaluation-progress-head"><span>Completion</span><strong id="evaluationCount">0/${flatEvaluationCriteria().length} criteria scored</strong></div><div class="evaluation-progress-track"><div class="evaluation-progress-fill" id="evaluationProgressFill"></div></div></div>${evaluationTemplate.map(section => `<div class="evaluation-summary-row"><span>${safeText(section.id === 'excellence' ? 'Excellence in work' : section.id === 'execution' ? 'Execution & contribution' : 'Presentation of work')}</span><strong id="summary-${section.id}">/${section.max}</strong></div>`).join('')}<div class="evaluation-grand-total"><span>Total Marks<br>Out of 100</span><strong><span id="evaluationTotal">0</span><small style="font-size:11px;font-weight:700">/100</small></strong></div><div class="evaluation-note"><label>Comments</label><textarea class="textarea" id="scoreNote" placeholder="Add evaluator comments for this project…">${safeText(note)}</textarea></div></aside></div></div>
          <div class="modal-foot"><button class="btn" id="modalCancel">Cancel</button><button class="btn" id="saveScoreDraftBtn">${icon('save')} Save draft</button><button class="btn primary" id="submitScoreBtn">${icon('check')} Submit evaluation</button></div>`);
        document.getElementById('modal').classList.add('evaluation-modal');
        const refreshSummaries = () => {
          const calc = updateEvaluationUI();
          evaluationTemplate.forEach(section => { const el = document.getElementById(`summary-${section.id}`); if (el) el.textContent = `${calc.sectionTotals[section.id]}/${section.max}`; });
          return calc;
        };
        document.querySelectorAll('.grade-choice').forEach(btn => btn.addEventListener('click', () => {
          document.querySelectorAll(`.grade-choice[data-criterion="${btn.dataset.criterion}"]`).forEach(x => x.classList.remove('selected'));
          btn.classList.add('selected');
          refreshSummaries();
        }));
        refreshSummaries();
        document.getElementById('saveScoreDraftBtn').addEventListener('click', () => { const grades = collectEvaluationSelection(), calc = calculateEvaluation(grades); scores[t.name] = { total: calc.total || null, status: 'Draft', grades, note: document.getElementById('scoreNote').value.trim() }; closeModal(); toast('Evaluation draft saved', `${calc.count}/${flatEvaluationCriteria().length} criteria completed for ${t.name}.`); render(); });
        document.getElementById('submitScoreBtn').addEventListener('click', () => { const grades = collectEvaluationSelection(), calc = calculateEvaluation(grades); if (calc.count !== flatEvaluationCriteria().length) { toast('Evaluation incomplete', 'Score every criterion before submitting.'); return; } const total = Number.isInteger(calc.total) ? calc.total : Number(calc.total.toFixed(1)); scores[t.name] = { total, status: 'Submitted', grades, note: document.getElementById('scoreNote').value.trim() }; closeModal(); toast('Evaluation submitted', `${t.name} received ${total}/100.`); render(); });
      }
  
      function exportSimpleCsv(filename, rows) { const blob = new Blob([rows.join('\n')], { type: 'text/csv' }), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url); toast('Export ready', `${filename} was generated.`); }
  
      function exportResults() {
        const rows = ['Rank,Team,Project,Score,Outcome', ...results.map((r, i) => `${i + 1},"${r.team}","${r.project}",${r.score.toFixed(1)},${r.status}`)].join('\n');
        const blob = new Blob([rows], { type: 'text/csv' }), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'rca-hackathon-results.csv'; a.click(); URL.revokeObjectURL(url); toast('Results exported', 'A CSV copy of the current leaderboard was generated.');
      }
  
      function exportReports() {
        if (!has('reports.export')) return;
        const ranked = rankedTeams();
        const rows = ['Rank,Team,Project,Stage,Score,Outcome', ...ranked.map((team, index) => `${team.score === null ? '' : index + 1},"${team.name}","${team.project}","${team.phase}",${team.score ?? ''},"${team.outcome}"`)];
        exportSimpleCsv('rca-hackathon-report.csv', rows);
      }
  
      function toast(title, message) {
        const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.innerHTML = `${icon('check')}<div><strong>${safeText(title)}</strong><span>${safeText(message)}</span></div>`; document.getElementById('toastArea').appendChild(el); setTimeout(() => el.remove(), 3400);
      }

      const tourSteps = [
        { selector: '.brand', icon: 'shield', kicker: 'Your workspace', title: 'Welcome to RCA Hackathon', copy: 'Your role unlocks the tools and information you need. Let’s take a quick guided lap of your workspace.' },
        { selector: '#mainNav', icon: 'menu', kicker: 'Navigate with confidence', title: 'Everything has its place', copy: 'Use the sidebar to open teams, schedules, messages, results and the tools available to your role.' },
        { selector: '#globalSearch', icon: 'search', kicker: 'A faster way to find things', title: 'Search across the portal', copy: 'Find people, teams, events and activities from anywhere—without hunting through each page.' },
        { selector: '#notificationBtn', icon: 'bell', kicker: 'Never miss an update', title: 'Your activity centre', copy: 'Open notifications to see important announcements, live activity and the latest portal updates.' },
        { selector: '#aiAssistantLauncher', icon: 'bot', kicker: 'You are ready', title: 'Meet your RCA Assistant', copy: 'Ask for help whenever you need it. It can point you to the right workspace and explain what to do next.' }
      ];
      let activeTourStep = 0;

      function finishTour() {
        document.querySelector('.tour-target')?.classList.remove('tour-target');
        document.getElementById('portalTour')?.remove();
        localStorage.setItem(`rcaPortalTourSeen:${currentUser().id}`, 'true');
      }

      function paintTourStep() {
        const tour = document.getElementById('portalTour');
        if (!tour) return;
        document.querySelector('.tour-target')?.classList.remove('tour-target');
        const step = tourSteps[activeTourStep];
        const target = document.querySelector(step.selector);
        if (!target) { finishTour(); return; }
        target.classList.add('tour-target');
        const rect = target.getBoundingClientRect();
        const card = tour.querySelector('.tour-card');
        tour.querySelector('.tour-icon').innerHTML = icon(step.icon);
        tour.querySelector('.tour-eyebrow').textContent = step.kicker;
        tour.querySelector('.tour-count').textContent = `${activeTourStep + 1} / ${tourSteps.length}`;
        tour.querySelector('.tour-title').textContent = step.title;
        tour.querySelector('.tour-copy').textContent = step.copy;
        tour.querySelector('.tour-progress').innerHTML = tourSteps.map((_, index) => `<i class="${index === activeTourStep ? 'active' : index < activeTourStep ? 'complete' : ''}"></i>`).join('');
        tour.querySelector('.tour-next').textContent = activeTourStep === tourSteps.length - 1 ? 'Finish tour' : 'Next';
        const back = tour.querySelector('.tour-back'); back.disabled = activeTourStep === 0;
        card.classList.remove('tour-card-enter'); void card.offsetWidth; card.classList.add('tour-card-enter');
        const cardWidth = Math.min(344, window.innerWidth - 32);
        const preferredLeft = Math.min(Math.max(16, rect.left + rect.width / 2 - cardWidth / 2), window.innerWidth - cardWidth - 16);
        const below = rect.bottom + 18;
        const placeAbove = below + 176 > window.innerHeight;
        card.style.width = `${cardWidth}px`;
        card.style.left = `${preferredLeft}px`;
        card.dataset.pointer = placeAbove ? 'bottom' : 'top';
        card.style.top = `${placeAbove ? Math.max(16, rect.top - 188) : below}px`;
      }

      function startTour() {
        if (document.getElementById('portalTour')) return;
        const tour = document.createElement('div');
        tour.id = 'portalTour'; tour.className = 'portal-tour';
        tour.innerHTML = `<div class="tour-card" role="dialog" aria-modal="true" aria-label="Platform tour"><div class="tour-topline"><div class="tour-icon"></div><div><span class="tour-eyebrow"></span><span class="tour-count"></span></div></div><h2 class="tour-title"></h2><p class="tour-copy"></p><div class="tour-progress" aria-label="Tour progress"></div><div class="tour-actions"><button class="tour-skip" type="button">Skip tour</button><div class="tour-navigation"><button class="tour-back" type="button">Back</button><button class="tour-next" type="button"></button></div></div></div>`;
        document.body.appendChild(tour);
        tour.querySelector('.tour-skip').addEventListener('click', finishTour);
        tour.querySelector('.tour-back').addEventListener('click', () => { if (activeTourStep > 0) { activeTourStep -= 1; paintTourStep(); } });
        tour.querySelector('.tour-next').addEventListener('click', () => { if (activeTourStep === tourSteps.length - 1) { finishTour(); return; } activeTourStep += 1; paintTourStep(); });
        window.addEventListener('resize', paintTourStep, { once: true });
        paintTourStep();
      }

      function maybeStartTour() {
        const gate = document.getElementById('authGate');
        if (!gate?.classList.contains('hidden') || !localStorage.getItem('rcaAuthVerified') || localStorage.getItem(`rcaPortalTourSeen:${currentUser().id}`) === 'true') return;
        activeTourStep = 0;
        startTour();
      }
  
      function formatDate(iso) { if (!iso) return '—'; const [y, m, d] = iso.split('-').map(Number); return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(y, m - 1, d)); }
      function truncate(s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  
      function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebarOverlay').classList.remove('open'); syncSidebarState(); }
  
  
      /* ===== Authentication + RCA Assistant behavior ===== */
      let authOtpInterval = null;
      let pendingLoginEmail = '';
  
      function setAuthStep(step) {
        document.querySelectorAll('[data-auth-step]').forEach(el => el.classList.toggle('active', Number(el.dataset.authStep) === step));
        const heroTitle = document.getElementById('authHeroTitle');
        const heroCopy = document.getElementById('authHeroCopy');
        if (heroTitle && heroCopy) {
          if (step === 1) { heroTitle.textContent = 'The Hub for Student Innovation & Hackathons'; heroCopy.textContent = 'Manage team registrations, track live pitch schedules, coordinate mentorship, and power real-time evaluations with official scoring rubrics.'; }
          if (step === 2) { heroTitle.textContent = 'Verify Your Participation'; heroCopy.textContent = 'Enter the 6-digit security code to verify your participant credentials and access the workspace.'; }
          if (step === 3) { heroTitle.textContent = 'The Hub for Student Innovation & Hackathons'; heroCopy.textContent = 'Manage team registrations, track live pitch schedules, coordinate mentorship, and power real-time evaluations with official scoring rubrics.'; }
        }
      }
  
      function showAuthView(name) {
        document.getElementById('loginView').classList.toggle('active', name === 'login');
        document.getElementById('signupView').classList.toggle('active', name === 'signup');
        document.getElementById('otpView').classList.toggle('active', name === 'otp');
        setAuthStep(name === 'otp' ? 2 : 1);
      }
  
      function startOtpTimer() {
        if (authOtpInterval) clearInterval(authOtpInterval);
        let remaining = 299;
        const label = document.getElementById('otpTimer');
        const paint = () => { const m = String(Math.floor(remaining / 60)).padStart(2, '0'), s = String(remaining % 60).padStart(2, '0'); label.textContent = `Code expires in ${m}:${s}`; };
        paint();
        authOtpInterval = setInterval(() => { remaining = Math.max(0, remaining - 1); paint(); if (!remaining) clearInterval(authOtpInterval); }, 1000);
      }
  
      function completePortalLogin() {
        setAuthStep(3);
        const matched = users.find(u => u.email.toLowerCase() === pendingLoginEmail.toLowerCase());
        if (matched) { state.userId = matched.id; localStorage.setItem('rcaDemoUser', matched.id); }
        localStorage.setItem('rcaAuthVerified', 'true');
        const portalByRole = {
          admin: '/admin',
          student: '/student',
          teacher: '/teacher',
          evaluator: '/evaluator'
        };
        window.top.location.href = portalByRole[matched?.role] || '/admin';
      }
  
      function initAuthentication() {
        const gate = document.getElementById('authGate');
        const launcher = document.getElementById('aiAssistantLauncher');
        const requestedAuthView = new URLSearchParams(window.location.search).get('auth');
        const forcedAuthView = requestedAuthView === 'login' || requestedAuthView === 'signup';
        const verified = !forcedAuthView && localStorage.getItem('rcaAuthVerified') === 'true';
        gate.classList.toggle('hidden', verified);
        launcher.classList.toggle('visible', verified);
        if (forcedAuthView) showAuthView(requestedAuthView);
        document.getElementById('authPasswordToggle').innerHTML = icon('eye');
        document.getElementById('signupPasswordToggle').innerHTML = icon('eye');
        const otpIcon = document.getElementById('otpIcon');
        if (otpIcon) otpIcon.innerHTML = '<img src="/image.png" alt="RCA logo">';
        document.getElementById('logoutBtn').innerHTML = `${icon('logout')} Sign out`;
  
        document.getElementById('logoutBtn').addEventListener('click', () => { localStorage.removeItem('rcaAuthVerified'); document.getElementById('aiAssistantPanel').classList.remove('open'); document.getElementById('aiAssistantLauncher').classList.remove('visible'); showAuthView('login'); document.getElementById('authGate').classList.remove('hidden'); setTimeout(() => document.getElementById('authEmail')?.focus(), 80); });
        document.getElementById('authPasswordToggle').addEventListener('click', () => {
          const input = document.getElementById('authPassword');
          input.type = input.type === 'password' ? 'text' : 'password';
        });
        document.getElementById('signupPasswordToggle').addEventListener('click', () => {
          const input = document.getElementById('signupPassword');
          input.type = input.type === 'password' ? 'text' : 'password';
        });
        document.querySelectorAll('[data-oauth]').forEach(btn => btn.addEventListener('click', () => {
          document.getElementById('loginError').textContent = `${btn.dataset.oauth} sign-in is shown for the prototype. Connect the real OAuth provider during integration.`;
        }));
        document.getElementById('forgotPasswordBtn').addEventListener('click', () => { window.top.location.href = '/forgot-password'; });
        document.getElementById('showSignupBtn').addEventListener('click', () => { if (forcedAuthView) { window.top.location.href = '/signup'; return; } document.getElementById('loginError').textContent = ''; showAuthView('signup'); document.getElementById('signupName').focus(); });
        document.getElementById('backToLoginFromSignupBtn').addEventListener('click', () => { if (forcedAuthView) { window.top.location.href = '/login'; return; } showAuthView('login'); });
        document.getElementById('signupSubmitBtn').addEventListener('click', () => {
          const name = document.getElementById('signupName').value.trim(), email = document.getElementById('signupEmail').value.trim(), password = document.getElementById('signupPassword').value;
          const err = document.getElementById('signupError'); err.textContent = '';
          if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 4) { err.textContent = 'Enter your name, a valid email and a password of at least 4 characters.'; return; }
          if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) { err.textContent = 'An account with this email already exists. Return to portal sign in.'; return; }
          users.push({ id: `u${users.length + 1}`, name, email, role: 'student', team: 'Awaiting team registration', extra: [] });
          showAuthView('login');
          document.getElementById('authEmail').value = email;
          document.getElementById('authPassword').value = '';
          document.getElementById('loginError').style.color = '#187a4b';
          document.getElementById('loginError').textContent = 'Account created. Sign in to continue to your participant workspace.';
        });
        document.getElementById('loginSubmitBtn').addEventListener('click', () => {
          const email = document.getElementById('authEmail').value.trim();
          const password = document.getElementById('authPassword').value;
          const err = document.getElementById('loginError'); err.textContent = ''; err.style.color = '#c34a4a';
          if (!/^\S+@\S+\.\S+$/.test(email)) { err.textContent = 'Enter a valid school or registered account email address.'; return; }
          if (password.length < 4) { err.textContent = 'Enter your password to continue.'; return; }
          const matched = users.find(user => user.email.toLowerCase() === email.toLowerCase());
          if (!matched) { err.textContent = 'We could not find a participant account for this email. Create an account to join the hackathon.'; return; }
          pendingLoginEmail = email;
          document.getElementById('otpEmailLabel').textContent = email;
          document.querySelectorAll('.otp-box').forEach(x => x.value = '');
          showAuthView('otp'); startOtpTimer(); setTimeout(() => document.querySelector('.otp-box')?.focus(), 80);
        });
        document.getElementById('backToLoginBtn').addEventListener('click', () => showAuthView('login'));
        document.getElementById('resendOtpBtn').addEventListener('click', () => { document.getElementById('otpError').textContent = 'A new verification code was sent.'; startOtpTimer(); });
        document.querySelectorAll('.otp-box').forEach((box, i, boxes) => {
          box.addEventListener('input', () => { box.value = box.value.replace(/\D/g, '').slice(0, 1); if (box.value && boxes[i + 1]) boxes[i + 1].focus(); });
          box.addEventListener('keydown', e => { if (e.key === 'Backspace' && !box.value && boxes[i - 1]) boxes[i - 1].focus(); if (e.key === 'Enter') document.getElementById('verifyOtpBtn').click(); });
          box.addEventListener('paste', e => { const digits = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (digits.length) { e.preventDefault(); digits.split('').forEach((d, n) => { if (boxes[n]) boxes[n].value = d; }); boxes[Math.min(digits.length, 6) - 1]?.focus(); } });
        });
        document.getElementById('verifyOtpBtn').addEventListener('click', () => {
          const code = [...document.querySelectorAll('.otp-box')].map(x => x.value).join('');
          const err = document.getElementById('otpError'); err.textContent = '';
          if (code.length !== 6) { err.textContent = 'Enter all 6 digits from your verification code.'; return; }
          if (code !== '123456') { err.textContent = 'That code is incorrect. For this prototype, use 123456.'; return; }
          if (authOtpInterval) clearInterval(authOtpInterval);
          completePortalLogin();
        });
        seedAssistantGreeting(false);
      }
  
      function assistantQuickPrompts() {
        const role = currentUser().role;
        if (role === 'student') return ['What can I access?', 'When is my pitch?', 'Any open support?', 'Show my result'];
        if (role === 'teacher') return ['What can I access?', 'My assigned teams', 'Open support requests', 'Scoring access'];
        if (role === 'evaluator') return ['My evaluations', 'Pending scores', 'Next pitch', 'What can I access?'];
        return ['Generate report', 'Open reports portal', 'Portal overview', 'Open support requests', 'Published pitches'];
      }
  
      function assistantReportSummary() {
        const scored = rankedTeams().filter(team => team.score !== null);
        const average = scored.length ? scored.reduce((sum, team) => sum + team.score, 0) / scored.length : 0;
        const activeStage = hackathonStages.find(stage => stage.status === 'Active') || hackathonStages[0];
        const stageSummary = hackathonStages.map(stage => `${stage.label}: ${stage.status}`).join(' · ');
        const leaders = scored.slice(0, 3).map((team, index) => `#${index + 1} ${team.name} (${team.score.toFixed(1)})`).join('; ') || 'No scored teams yet';
        return `Current-cycle report generated.\nRegistered teams: ${teams.length}\nScored teams: ${scored.length}\nAverage score: ${average.toFixed(1)}\nCurrent stage: ${activeStage.label}\nStage progress: ${stageSummary}\nTop ranked teams: ${leaders}`;
      }
  
      function assistantReportRequested(text) {
        const q = text.toLowerCase();
        return q.includes('report') || (q.includes('generate') && (q.includes('summary') || q.includes('data')));
      }
  
      function seedAssistantGreeting(force = false) {
        const body = document.getElementById('aiAssistantBody');
        if (!body) return;
        if (force || !body.children.length) {
          body.innerHTML = `<div class="ai-msg bot">Hi ${safeText(currentUser().name.split(' ')[0])}. I’m the RCA Assistant. I can help you find teams, schedules, support requests, scoring and results inside this portal.</div>`;
        }
        document.getElementById('aiQuickPrompts').innerHTML = assistantQuickPrompts().map(q => `<button class="ai-chip" type="button" data-ai-prompt="${safeText(q)}">${safeText(q)}</button>`).join('');
        document.querySelectorAll('[data-ai-prompt]').forEach(btn => btn.addEventListener('click', () => sendAssistantMessage(btn.dataset.aiPrompt)));
      }
  
      function assistantReply(raw) {
        const q = raw.toLowerCase();
        const user = currentUser();
        const nav = navFor(user).map(n => n.label);
        if (assistantReportRequested(raw)) {
          if (!has('reports.view')) return 'Report generation is available to administrators with report access. This account can still ask about its permitted teams, schedules, support and results.';
          return assistantReportSummary();
        }
        if (q.includes('access') || q.includes('permission')) return `You are signed in as ${effectiveRoleLabel(user)}. Your current sidebar access includes: ${nav.join(', ')}.`;
        if (q.includes('assigned team') || q === 'my teams') { const list = accessibleTeams(); return list.length ? `You currently have ${list.length} team${list.length === 1 ? '' : 's'} in your workspace: ${list.map(t => t.name).join(', ')}.` : 'No teams are currently assigned to this account.'; }
        if (q.includes('evaluation')) { const list = assignedEvaluations(); return list.length ? `You have ${list.length} assigned evaluation${list.length === 1 ? '' : 's'}: ${list.map(t => t.name).join(', ')}.` : 'There are no evaluation assignments for this account.'; }
        if (q.includes('pending score') || q.includes('scoring')) { const list = assignedEvaluations(); const pending = list.filter(t => (scores[t.name]?.status || 'Pending') !== 'Submitted'); return has('scoring.view') ? `${pending.length} assigned evaluation${pending.length === 1 ? '' : 's'} still need scoring. Open Evaluate Teams from the sidebar to continue.` : 'This account does not currently have scoring access.'; }
        if (q.includes('support') || q.includes('clarification')) { const ownTeam = teams.find(t => t.lead === user.name)?.name; const open = clarifications.filter(c => c.status === 'Open' && (user.role !== 'student' || c.team === ownTeam)); return `There ${open.length === 1 ? 'is' : 'are'} ${open.length} open support request${open.length === 1 ? '' : 's'} visible to your account.`; }
        if (q.includes('pitch') || q.includes('schedule')) { let rel = pitches; if (user.role === 'student') { const team = teams.find(t => t.lead === user.name); rel = team ? pitches.filter(p => p.team === team.name) : []; } const next = rel[0]; return next ? `${next.team} is scheduled for ${formatDate(next.date)} at ${next.time} in ${next.room}. Open Pitch Schedule for the full order.` : 'No pitch slot is currently available for this account.'; }
        if (q.includes('result') || q.includes('rank')) { const team = accessibleTeams()[0]; const r = team ? results.find(x => x.team === team.name) : null; return r ? `${r.team} currently has ${r.score.toFixed(1)} points with outcome “${r.status}”.` : 'No published result is currently linked to your team.'; }
        if (q.includes('overview') || q.includes('dashboard')) { const d = dashboardVisualData(user); return `${d.subtitle} Use the dashboard cards for quick access to the most important work for your role.`; }
        return 'I can help with portal access, reports, assigned teams, pitch schedule, support requests, scoring, evaluations and results. Try one of the quick questions below.';
      }
  
      function sendAssistantMessage(message) {
        const text = String(message || '').trim(); if (!text) return;
        const body = document.getElementById('aiAssistantBody');
        body.insertAdjacentHTML('beforeend', `<div class="ai-msg user">${safeText(text)}</div>`);
        const reply = assistantReply(text);
        const reportRequest = assistantReportRequested(text) && has('reports.view');
        setTimeout(() => {
          const botMessage = document.createElement('div');
          botMessage.className = 'ai-msg bot';
          botMessage.textContent = reply;
          if (reportRequest) {
            const actions = document.createElement('div');
            actions.className = 'ai-report-actions';
            if (has('reports.export')) {
              const exportButton = document.createElement('button');
              exportButton.className = 'ai-report-action';
              exportButton.type = 'button';
              exportButton.textContent = 'Export CSV report';
              exportButton.addEventListener('click', exportReports);
              actions.appendChild(exportButton);
            }
            const openButton = document.createElement('button');
            openButton.className = 'ai-report-action secondary';
            openButton.type = 'button';
            openButton.textContent = 'Open Reports portal';
            openButton.addEventListener('click', () => { state.page = 'reports'; render(); });
            actions.appendChild(openButton);
            botMessage.appendChild(actions);
          }
          body.appendChild(botMessage);
          body.scrollTop = body.scrollHeight;
        }, 180);
        document.getElementById('aiAssistantInput').value = '';
        body.scrollTop = body.scrollHeight;
      }
  
      function initAssistant() {
        document.getElementById('aiAssistantLauncher').innerHTML = `${icon('bot')}<span class="ai-assistant-dot"></span>`;
        document.getElementById('aiAssistantAvatar').innerHTML = icon('bot');
        document.getElementById('aiAssistantClose').innerHTML = icon('x');
        document.getElementById('aiAssistantSend').innerHTML = icon('send');
        const panel = document.getElementById('aiAssistantPanel');
        document.getElementById('aiAssistantLauncher').addEventListener('click', () => { panel.classList.toggle('open'); if (panel.classList.contains('open')) { seedAssistantGreeting(false); setTimeout(() => document.getElementById('aiAssistantInput').focus(), 80); } });
        document.getElementById('aiAssistantClose').addEventListener('click', () => panel.classList.remove('open'));
        document.getElementById('aiAssistantSend').addEventListener('click', () => sendAssistantMessage(document.getElementById('aiAssistantInput').value));
        document.getElementById('aiAssistantInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sendAssistantMessage(e.target.value); } });
      }
  
      function initAuthAndAssistant() { initAuthentication(); initAssistant(); }
  
      document.getElementById('userSwitcher').addEventListener('change', e => { state.userId = e.target.value; localStorage.setItem('rcaDemoUser', state.userId); state.page = 'dashboard'; state.selectedPermissionUser = null; state.tempPermissions = null; state.selectedChatKey = null; render(); toast('Access context changed', `Now viewing ${currentUser().name} as ${effectiveRoleLabel(currentUser())}. Sidebar links reflect this account’s permissions.`); });
      document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        if (window.matchMedia('(max-width: 900px)').matches) { document.getElementById('sidebar').classList.add('open'); document.getElementById('sidebarOverlay').classList.add('open'); syncSidebarState(); return; }
        state.sidebarCollapsed = !state.sidebarCollapsed; localStorage.setItem('rcaSidebarCollapsed', state.sidebarCollapsed ? '1' : '0'); syncSidebarState();
      });
      document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);
      document.getElementById('notificationBtn').addEventListener('click', event => {
        event.stopPropagation();
        const pop = document.getElementById('notificationPopover'); if (!pop) return;
        refreshNotificationPopover();
        pop.hidden = false;
        document.getElementById('notificationBtn').setAttribute('aria-expanded', 'true');
      });
      document.getElementById('topAvatar').addEventListener('click', () => { document.getElementById('notificationPopover').hidden = true; state.page = 'profile'; render(); });
      document.getElementById('globalSearch')?.addEventListener('input', e => updateGlobalSearchResults(e.target.value));
      document.getElementById('globalSearch')?.addEventListener('focus', e => updateGlobalSearchResults(e.target.value));
      document.getElementById('globalSearch')?.addEventListener('keydown', e => { if (e.key !== 'Enter') return; const first = document.querySelector('#searchPopover [data-search-page]'); if (first) { first.click(); } else if (e.target.value.trim()) { toast('Search ready', 'No matching portal records were found.'); } });
      document.getElementById('modalBackdrop').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
      document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
      document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDrawer(); closeSidebar(); finishTour(); document.querySelectorAll('.filter-popover.open').forEach(x => x.classList.remove('open')); } });
      document.addEventListener('click', e => { if (!e.target.closest('.filter-wrap')) document.querySelectorAll('.filter-popover.open').forEach(x => x.classList.remove('open')); if (!e.target.closest('.topbar-control-wrap')) { const pop = document.getElementById('notificationPopover'); if (pop) { pop.hidden = true; document.getElementById('notificationBtn')?.setAttribute('aria-expanded', 'false'); } } if (!e.target.closest('.global-search-wrap')) { const pop = document.getElementById('searchPopover'); if (pop) pop.hidden = true; } });
  
      initAuthAndAssistant();
      render();
}

