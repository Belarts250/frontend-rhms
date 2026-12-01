"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { usePortal } from "./portal-context";
import { PortalIcon } from "./portal-icons";
import { PortalViewRouter } from "./portal-views";
import { PortalOverlays } from "./portal-overlays";
import { PortalTour } from "./portal-tour";
import { NAV_META, ADMIN_NAV_GROUPS, ROLE_NAV_GROUPS } from "./portal-data";
import { gatewayRequest } from "./auth-client";

// ─── Sidebar ─────────────────────────────────────────────────────────────────
function Sidebar({ mobile, open, onClose }: { mobile: boolean; open: boolean; onClose: () => void }) {
  const {
    currentUser,
    page,
    setPage,
    effectiveRoleLabel,
    logout,
    navItems,
    clarifications,
  } = usePortal();
  const closeButton = useRef<HTMLButtonElement>(null);
  const hidden = mobile && !open;

  useEffect(() => {
    if (mobile && open) closeButton.current?.focus();
  }, [mobile, open]);

  const [openAdminGroups, setOpenAdminGroups] = useState<Record<string, boolean>>({
    people: false,
    hackathon: false,
    communication: false,
    evaluation: false,
    reports: false,
    system: false,
  });

  const [openRoleGroups, setOpenRoleGroups] = useState<Record<string, boolean>>({
    studentTeam: true,
    studentPitch: true,
    studentComms: true,
    studentOutcome: true,
    teacherTeams: true,
    teacherEval: true,
    teacherComms: true,
    evaluatorEval: true,
    evaluatorComms: true,
  });

  const openQuestionsCount = clarifications.filter((c) => c.status === "Open").length;

  const navigateTo = useCallback((nextPage: string) => {
    setPage(nextPage);
    if (mobile) onClose();
  }, [setPage, mobile, onClose]);

  const renderNavButton = (item: { id: string; label: string; icon: string }) => {
    const isActive = page === item.id;
    return (
      <button
        key={item.id}
        type="button"
        className={`nav-item ${isActive ? "active" : ""}`}
        aria-current={isActive ? "page" : undefined}
        aria-label={item.label}
        onClick={() => navigateTo(item.id)}
      >
        <PortalIcon name={item.icon} />
        <span className="label">{item.label}</span>
        {item.id === "support" && openQuestionsCount > 0 && (
          <span className="nav-count">{openQuestionsCount}</span>
        )}
      </button>
    );
  };

  const portalBadge =
    currentUser.role === "admin"
      ? "ADMIN PORTAL"
      : currentUser.role === "student"
      ? "STUDENT PORTAL"
      : currentUser.role === "teacher"
      ? "MENTOR PORTAL"
      : "EVALUATOR PORTAL";

  const byId = Object.fromEntries(navItems.map((n) => [n.id, n]));

  return (
    <>
      {mobile && open && <div className="sidebar-overlay" id="sidebarOverlay" aria-hidden="true" onClick={onClose} />}
      <aside className="sidebar" id="sidebar" inert={hidden} aria-hidden={hidden || undefined}>
        {/* Brand */}
        <div className="brand">
          <div className="brand-mark">
            <Image src="/image.png?v=20261020" alt="RCA logo" width={32} height={32} />
          </div>
          <div className="brand-copy">
            <strong>RCA Innovate</strong>
            <span id="brandPortal">{portalBadge}</span>
          </div>
          {mobile && open && (
            <button className="icon-btn sidebar-close" ref={closeButton} type="button" aria-label="Close navigation" onClick={onClose}>
              <PortalIcon name="x" />
            </button>
          )}
        </div>

        {/* Nav list */}
        <div className="nav-label">Workspace</div>
        <nav className="nav" id="mainNav">
          {byId.dashboard && renderNavButton(byId.dashboard)}

          {currentUser.role === "admin" ? (
            ADMIN_NAV_GROUPS.map((group) => {
              const children = group.ids.map((id) => byId[id]).filter(Boolean);
              if (!children.length) return null;
              if (group.id === "reports") return renderNavButton(children[0]);
              const isOpen = Boolean(openAdminGroups[group.id]);

              return (
                <div
                  key={group.id}
                  className={`admin-nav-group ${isOpen ? "open" : ""}`}
                >
                  <button
                    className="nav-group-trigger"
                    type="button"
                    onClick={() =>
                      setOpenAdminGroups((prev) => ({
                        ...prev,
                        [group.id]: !prev[group.id],
                      }))
                    }
                  >
                    <PortalIcon name={group.icon} />
                    <span className="label">{group.label}</span>
                    <span className="nav-group-caret" aria-hidden="true" />
                  </button>
                  <div className="nav-group-children">
                    {children.map((child) => renderNavButton(child))}
                  </div>
                </div>
              );
            })
          ) : (
            <>
              {(ROLE_NAV_GROUPS[currentUser.role] || []).map((group) => {
                const children = group.ids.map((id) => byId[id]).filter(Boolean);
                if (!children.length) return null;
                const isOpen = Boolean(openRoleGroups[group.id]);

                return (
                  <div
                    key={group.id}
                    className={`role-nav-group ${isOpen ? "open" : ""}`}
                  >
                    <button
                      className="role-nav-trigger"
                      type="button"
                      onClick={() =>
                        setOpenRoleGroups((prev) => ({
                          ...prev,
                          [group.id]: !prev[group.id],
                        }))
                      }
                    >
                      <PortalIcon name={group.icon} />
                      <span className="label">{group.label}</span>
                      <span className="nav-group-caret" aria-hidden="true" />
                    </button>
                    <div className="role-nav-children">
                      {children.map((child) => renderNavButton(child))}
                    </div>
                  </div>
                );
              })}

              {/* Top-level direct links not in any group */}
              {navItems
                .filter(
                  (n) =>
                    n.id !== "dashboard" &&
                    !(ROLE_NAV_GROUPS[currentUser.role] || []).some((g) =>
                      g.ids.includes(n.id)
                    )
                )
                .map((n) => renderNavButton(n))}
            </>
          )}
        </nav>

        {/* Bottom user strip */}
        <div className="sidebar-bottom">
          <div className="mini-user" onClick={() => navigateTo("profile")} style={{ cursor: "pointer" }}>
            <div className="avatar" aria-hidden="true" id="sidebarAvatar">
              <PortalIcon name="user" />
            </div>
            <div className="mini-user-copy">
              <strong id="sidebarName">{currentUser.name}</strong>
              <span id="sidebarRole">{effectiveRoleLabel(currentUser)}</span>
            </div>
          </div>
          <button
            className="sidebar-signout"
            id="logoutBtn"
            type="button"
            onClick={logout}
          >
            <PortalIcon name="logout" /> Sign out
          </button>
        </div>
      </aside>
    </>
  );
}

// ─── Topbar ──────────────────────────────────────────────────────────────────
interface SearchResultItem {
  icon: string;
  label: string;
  detail: string;
  page: string;
}

interface PortalNotification {
  id: string;
  kind: string;
  title: string;
  body: string;
  targetPath?: string;
  isRead: boolean;
  createdAt: string;
}

function notificationPage(notification: Pick<PortalNotification, "kind" | "targetPath">) {
  const target = notification.targetPath?.toLowerCase() ?? "";

  if (target === "/myteam" || notification.kind === "TEAM_MEMBER_ADDED") return "myTeam";
  if (target.startsWith("/api/announcements") || notification.kind === "ANNOUNCEMENT_PUBLISHED") return "announcements";
  if (target.startsWith("/api/messages") || notification.kind === "MESSAGE_RECEIVED") return "messages";
  if (target.startsWith("/api/support") || notification.kind.startsWith("SUPPORT_")) return "support";
  if (target.startsWith("/api/pitches") || notification.kind.startsWith("PITCH_")) return "schedule";
  if (notification.kind === "MENTOR_ASSIGNED") return "mentorInfo";
  if (notification.kind === "RESULTS_PUBLISHED") return "results";
  if (notification.kind === "CERTIFICATE_READY") return "certificate";

  return "dashboard";
}

function notificationIcon(kind: string) {
  if (kind.includes("MESSAGE") || kind.startsWith("SUPPORT_")) return "message";
  if (kind.includes("ANNOUNCEMENT")) return "bell";
  if (kind.includes("RESULTS") || kind.includes("CERTIFICATE")) return "trophy";
  if (kind.includes("TEAM") || kind.includes("MENTOR")) return "team";
  if (kind.includes("PITCH")) return "calendar";
  return "clock";
}

function Topbar({ navigationExpanded, mobile, menuButton }: {
  navigationExpanded: boolean;
  mobile: boolean;
  menuButton: React.RefObject<HTMLButtonElement | null>;
}) {
  const {
    page,
    setPage,
    navItems,
    teams,
    announcements,
    toggleSidebar,
  } = usePortal();

  const [searchQuery, setSearchQuery] = useState("");
  const [openPanel, setOpenPanel] = useState<"search" | "notifications" | null>(null);
  const searchWrap = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const notificationWrap = useRef<HTMLDivElement>(null);
  const notificationButton = useRef<HTMLButtonElement>(null);
  const showNotifications = openPanel === "notifications";
  const showSearch = openPanel === "search" && Boolean(searchQuery.trim());
  const menuLabel = mobile
    ? navigationExpanded ? "Close navigation" : "Open navigation"
    : navigationExpanded ? "Collapse navigation" : "Expand navigation";
  const [notifications, setNotifications] = useState<PortalNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!showSearch && !showNotifications) return;
    const anchor = showSearch ? searchWrap : notificationWrap;
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !anchor.current?.contains(event.target)) setOpenPanel(null);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (showSearch) searchInput.current?.focus();
      else notificationButton.current?.focus();
      setOpenPanel(null);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [showSearch, showNotifications]);

  const loadNotifications = useCallback(async () => {
    try {
      const [itemsResponse, countResponse] = await Promise.all([
        gatewayRequest("/api/notifications?page=0&size=8"),
        gatewayRequest("/api/notifications/unread-count"),
      ]);
      if (itemsResponse.ok) {
        const page = await itemsResponse.json() as { entries: PortalNotification[] };
        setNotifications(page.entries);
      }
      if (countResponse.ok) {
        const count = await countResponse.json() as { count: number };
        setUnreadCount(count.count);
      }
    } catch {
      // gatewayRequest has already displayed a single actionable error toast.
    }
  }, []);

  useEffect(() => {
    const loadTimer = window.setTimeout(() => void loadNotifications(), 0);
    return () => window.clearTimeout(loadTimer);
  }, [loadNotifications]);

  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;

    async function subscribe() {
      try {
        const response = await gatewayRequest("/api/notifications/stream", {
          signal: controller.signal,
          headers: { Accept: "text/event-stream" },
        });
        if (!response.ok || !response.body) return;

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (!disposed) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
          let boundary = buffer.indexOf("\n\n");

          while (boundary >= 0) {
            const rawEvent = buffer.slice(0, boundary);
            buffer = buffer.slice(boundary + 2);
            boundary = buffer.indexOf("\n\n");

            const eventType = rawEvent.split("\n").find((line) => line.startsWith("event:"))?.slice(6).trim();
            const payload = rawEvent
              .split("\n")
              .filter((line) => line.startsWith("data:"))
              .map((line) => line.slice(5).trimStart())
              .join("\n");

            if (eventType !== "notification" || !payload) continue;

            try {
              const notification = JSON.parse(payload) as PortalNotification;
              if (!notification || typeof notification.id !== "string" || typeof notification.kind !== "string") continue;
              setNotifications((current) => [
                notification,
                ...current.filter((item) => item.id !== notification.id),
              ].slice(0, 8));
              if (!notification.isRead) setUnreadCount((current) => current + 1);
              void loadNotifications();
            } catch {
              // Ignore a malformed event; the next inbox refresh remains authoritative.
            }
          }
        }
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          // gatewayRequest reports connection failures through the global toast system.
        }
      }
    }

    void subscribe();
    return () => {
      disposed = true;
      controller.abort();
    };
  }, [loadNotifications]);

  async function openNotification(notification: PortalNotification) {
    if (!notification.isRead) {
      const response = await gatewayRequest(`/api/notifications/${notification.id}/read`, { method: "PATCH" });
      if (response.ok) {
        setNotifications((current) => current.map((item) => item.id === notification.id ? { ...item, isRead: true } : item));
        setUnreadCount((current) => Math.max(0, current - 1));
      }
    }
    notificationButton.current?.focus();
    setOpenPanel(null);
    const destination = notificationPage(notification);
    if (navItems.some((item) => item.id === destination)) setPage(destination);
  }

  const meta = NAV_META[page] || { label: "Dashboard", subtitle: "Hackathon workspace overview" };

  const searchResults = useMemo<SearchResultItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matches: SearchResultItem[] = [];

    navItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .forEach((item) =>
        matches.push({
          icon: item.icon,
          label: item.label,
          detail: item.subtitle,
          page: item.id,
        })
      );

    teams
      .filter((t) => `${t.name} ${t.project} ${t.category}`.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((t) =>
        matches.push({
          icon: "team",
          label: t.name,
          detail: `${t.project} · Team Management`,
          page: "teams",
        })
      );

    announcements
      .filter((a) => a.title.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((a) =>
        matches.push({
          icon: "bell",
          label: a.title,
          detail: "Announcement · Open announcements",
          page: "announcements",
        })
      );

    return matches;
  }, [searchQuery, navItems, teams, announcements]);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="icon-btn mobile-menu"
          id="mobileMenuBtn"
          ref={menuButton}
          type="button"
          aria-label={menuLabel}
          aria-expanded={navigationExpanded}
          aria-controls="sidebar"
          title={menuLabel}
          onClick={() => {
            setOpenPanel(null);
            toggleSidebar();
          }}
        >
          <PortalIcon name="menu" />
        </button>

        <div className="title-wrap">
          <h1 id="topbarTitle">{meta.label}</h1>
          <p id="topbarSubtitle">{meta.subtitle}</p>
        </div>

        <div className="global-search-wrap" ref={searchWrap}>
          <div className="global-search">
            <PortalIcon name="search" />
            <input
              id="globalSearch"
              ref={searchInput}
              placeholder="Search portal…"
              aria-label="Search portal"
              aria-controls={showSearch ? "searchPopover" : undefined}
              autoComplete="off"
              value={searchQuery}
              onFocus={() => setOpenPanel("search")}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenPanel("search");
              }}
            />
          </div>
          {showSearch && (
            <div className="search-popover" id="searchPopover">
              {searchResults.length > 0 ? (
                <div className="search-results">
                  {searchResults.map((match: SearchResultItem, i: number) => (
                    <button
                      key={i}
                      className="search-result"
                      type="button"
                      onClick={() => {
                        setPage(match.page);
                        searchInput.current?.focus();
                        setSearchQuery("");
                        setOpenPanel(null);
                      }}
                    >
                      <span className="search-result-icon">
                        <PortalIcon name={match.icon} />
                      </span>
                      <span className="search-result-copy">
                        <strong>{match.label}</strong>
                        <span>{match.detail}</span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="search-empty">No matching pages, teams or announcements.</div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-control-wrap" ref={notificationWrap}>
          <button
            className="icon-btn notification-btn"
            id="notificationBtn"
            ref={notificationButton}
            type="button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            aria-controls={showNotifications ? "notificationPopover" : undefined}
            onClick={() => {
              setOpenPanel(showNotifications ? null : "notifications");
              if (!showNotifications) void loadNotifications();
            }}
          >
            <PortalIcon name="bell" />
            {unreadCount > 0 && <span className="notification-dot">{unreadCount > 9 ? "9+" : unreadCount}</span>}
          </button>

          {showNotifications && (
            <div className="topbar-popover notification-popover" id="notificationPopover" style={{ display: "block" }}>
              <div className="popover-head">
                <div>
                  <strong>Notifications</strong>
                  <span>Your latest hackathon updates</span>
                </div>
                <button
                  className="popover-action"
                  type="button"
                  onClick={() => {
                    notificationButton.current?.focus();
                    setOpenPanel(null);
                  }}
                >
                  Dismiss
                </button>
              </div>
              <div className="notification-list">
                {notifications.map((notification) => (
                  <button className={`notification-item ${notification.isRead ? "is-read" : "is-unread"}`} type="button" key={notification.id} onClick={() => void openNotification(notification)}>
                    <div className="notification-icon"><PortalIcon name={notificationIcon(notification.kind)} /></div>
                    <div className="notification-copy">
                      <strong>{notification.title}</strong>
                      <span>{notification.body}</span>
                      <time>{new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(notification.createdAt))}</time>
                    </div>
                  </button>
                ))}
                {notifications.length === 0 && <div className="search-empty">No notifications yet.</div>}
              </div>
            </div>
          )}
        </div>

        <button
          className="avatar top-profile-trigger"
          id="topAvatar"
          type="button"
          aria-label="Open my profile"
          title="Open my profile"
          onClick={() => setPage("profile")}
        >
          <PortalIcon name="user" />
        </button>
      </div>
    </header>
  );
}

// ─── AI Assistant ─────────────────────────────────────────────────────────────
function AiAssistant() {
  const { aiOpen, setAiOpen, aiMessages, sendAiMessage } = usePortal();
  const [inputText, setInputText] = useState("");

  const quickPrompts = [
    "Tell me about registered teams",
    "When is the pitch schedule?",
    "Explain the scoring rubric",
    "How does Support work?",
  ];

  return (
    <>
      <button
        className="ai-assistant-launcher visible"
        id="aiAssistantLauncher"
        type="button"
        aria-label="Open RCA Assistant"
        onClick={() => setAiOpen(!aiOpen)}
      >
        <PortalIcon name="bot" />
        <span className="ai-assistant-dot" />
      </button>

      {aiOpen && (
        <section
          className="ai-assistant-panel"
          id="aiAssistantPanel"
          aria-label="RCA Assistant"
          style={{ display: "flex", flexDirection: "column" }}
        >
          <header className="ai-assistant-head">
            <div className="ai-assistant-person">
              <div className="ai-assistant-avatar" id="aiAssistantAvatar">
                <PortalIcon name="bot" />
              </div>
              <div>
                <strong>RCA Assistant</strong>
                <span>Portal helper · Online</span>
              </div>
            </div>
            <button
              className="ai-assistant-close"
              id="aiAssistantClose"
              type="button"
              aria-label="Close assistant"
              onClick={() => setAiOpen(false)}
            >
              <PortalIcon name="x" />
            </button>
          </header>

          <div className="ai-assistant-body" id="aiAssistantBody" style={{ flex: 1, overflowY: "auto" }}>
            {aiMessages.map((m) => (
              <div
                key={m.id}
                className={`ai-msg ${m.sender === "bot" ? "bot" : "user"}`}
                style={
                  m.sender === "user"
                    ? {
                        alignSelf: "flex-end",
                        background: "var(--accent, #21456f)",
                        color: "#fff",
                        padding: "8px 12px",
                        borderRadius: 12,
                        marginBottom: 8,
                      }
                    : { marginBottom: 8 }
                }
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="ai-quick" id="aiQuickPrompts">
            {quickPrompts.map((q) => (
              <button
                key={q}
                className="ai-chip"
                type="button"
                onClick={() => sendAiMessage(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <div className="ai-assistant-compose">
            <input
              id="aiAssistantInput"
              placeholder="Ask about teams, reports, schedule…"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendAiMessage(inputText);
                  setInputText("");
                }
              }}
            />
            <button
              className="ai-assistant-send"
              id="aiAssistantSend"
              type="button"
              aria-label="Send"
              disabled={!inputText.trim()}
              onClick={() => {
                sendAiMessage(inputText);
                setInputText("");
              }}
            >
              <PortalIcon name="send" />
            </button>
          </div>
        </section>
      )}
    </>
  );
}

// ─── AppShell (root export) ──────────────────────────────────────────────────
const mobileViewport = "(max-width: 900px)";
const isMobileViewport = () => window.matchMedia(mobileViewport).matches;
const serverMobileViewport = () => false;

export function AppShell() {
  const { sidebarCollapsed, mobileSidebarOpen, closeMobileSidebar } = usePortal();
  const subscribeMobileViewport = useCallback((onChange: () => void) => {
    const media = window.matchMedia(mobileViewport);
    const handleChange = (event: MediaQueryListEvent) => {
      if (!event.matches) closeMobileSidebar();
      onChange();
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [closeMobileSidebar]);
  const mobile = useSyncExternalStore(subscribeMobileViewport, isMobileViewport, serverMobileViewport);
  const navigationExpanded = mobile ? mobileSidebarOpen : !sidebarCollapsed;
  const mobileDrawerOpen = mobile && mobileSidebarOpen;
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeNavigation = useCallback(() => {
    closeMobileSidebar();
    window.requestAnimationFrame(() => menuButton.current?.focus());
  }, [closeMobileSidebar]);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNavigation();
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", escape);
    };
  }, [mobileDrawerOpen, closeNavigation]);

  return (
    <>
      <AiAssistant />
      <PortalTour />

      <div className={`app ${sidebarCollapsed ? "sidebar-collapsed" : ""} ${mobileDrawerOpen ? "mobile-sidebar-open" : ""}`}>
        <Sidebar mobile={mobile} open={mobileDrawerOpen} onClose={closeNavigation} />

        <main className="main" inert={mobileDrawerOpen}>
          <Topbar navigationExpanded={navigationExpanded} mobile={mobile} menuButton={menuButton} />
          <section className="content" id="content">
            <PortalViewRouter />
          </section>
        </main>
      </div>

      <PortalOverlays />
    </>
  );
}
