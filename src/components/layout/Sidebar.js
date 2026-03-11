'use client'
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { Avatar, Badge } from "../ui";
import { ROLES } from "../../data/store";
import {
  LayoutDashboard, Users, PenTool, Calendar, BarChart2,
  Settings, LogOut, Bell, Sun, Moon, Monitor, ChevronDown,
  Briefcase
} from "lucide-react";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, perm: null },
  { id: "clients",   label: "Clients",   icon: Briefcase,       perm: "clients" },
  { id: "studio",    label: "Content Studio", icon: PenTool,    perm: "content" },
  { id: "calendar",  label: "Calendar",  icon: Calendar,        perm: "calendar" },
  { id: "analytics", label: "Analytics", icon: BarChart2,       perm: "analytics" },
  { id: "team",      label: "Team",      icon: Users,           perm: "settings" },
  { id: "settings",  label: "Settings",  icon: Settings,        perm: "settings" },
];

export default function Sidebar({ view, setView }) {
  const { user, logout, can } = useAuth();
  const { theme, mode, setMode } = useTheme();
  const { branding, notifications, unreadCount, markNotificationRead } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const role = ROLES[user?.role];
  const visibleNav = NAV.filter(n => !n.perm || can(n.perm) || user?.role === "owner");

  // Client portal — only sees portal view
  if (user?.role === "client") {
    return (
      <aside style={{ width: 220, background: theme.bgSecondary, borderRight: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", padding: "24px 0", position: "sticky", top: 0, height: "100vh", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 20px" }}>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, color: theme.text, fontStyle: "italic" }}>{branding.agencyName}</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 2 }}>Client Portal</p>
        </div>
        <div style={{ height: 1, background: theme.border, marginBottom: 12 }} />
        <div style={{ padding: "0 10px", flex: 1 }}>
          {[{ id:"portal", label:"My Dashboard", icon: LayoutDashboard },
            { id:"portal-content", label:"Content Feed", icon: PenTool },
            { id:"portal-calendar", label:"Schedule", icon: Calendar },
          ].map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => setView(item.id)} style={{
                display: "flex", alignItems: "center", gap: 11, width: "100%",
                padding: "9px 12px", borderRadius: 9, border: "none",
                background: view === item.id ? theme.bgTertiary : "transparent",
                color: view === item.id ? theme.text : theme.textSecondary,
                fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: "pointer",
                textAlign: "left", borderLeft: view === item.id ? "2px solid var(--accent)" : "2px solid transparent",
                marginBottom: 2,
              }}>
                <Icon size={15} color={view === item.id ? "var(--accent)" : theme.textMuted} />
                {item.label}
              </button>
            );
          })}
        </div>
        <ThemeToggle mode={mode} setMode={setMode} theme={theme} />
        <UserFooter user={user} role={role} theme={theme} logout={logout} userMenuOpen={userMenuOpen} setUserMenuOpen={setUserMenuOpen} />
      </aside>
    );
  }

  return (
    <aside style={{ width: 224, background: theme.bgSecondary, borderRight: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", padding: "24px 0", position: "sticky", top: 0, height: "100vh", flexShrink: 0 }}>
      {/* Logo */}
      <div style={{ padding: "0 20px 20px" }}>
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 20, color: theme.text, letterSpacing: "-0.01em", fontStyle: "italic" }}>{branding.agencyName}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.15em", marginTop: 2 }}>{branding.tagline}</p>
      </div>
      <div style={{ height: 1, background: theme.border, marginBottom: 12 }} />

      {/* Nav */}
      <nav style={{ flex: 1, padding: "0 10px", overflowY: "auto" }}>
        {visibleNav.map(item => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button key={item.id} onClick={() => setView(item.id)} style={{
              display: "flex", alignItems: "center", gap: 11, width: "100%",
              padding: "9px 12px", borderRadius: 9, border: "none",
              background: active ? theme.bgTertiary : "transparent",
              color: active ? theme.text : theme.textSecondary,
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: "pointer",
              textAlign: "left", transition: "all 0.12s", marginBottom: 2,
              borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
            }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = theme.bgTertiary; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
            >
              <Icon size={15} color={active ? "var(--accent)" : theme.textMuted} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div style={{ padding: "0 10px" }}>
        {/* Notifications */}
        <div style={{ position: "relative", marginBottom: 4 }}>
          <button onClick={() => setNotifOpen(!notifOpen)} style={{
            display: "flex", alignItems: "center", gap: 11, width: "100%",
            padding: "9px 12px", borderRadius: 9, border: "none",
            background: notifOpen ? theme.bgTertiary : "transparent",
            color: theme.textSecondary, fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, cursor: "pointer", textAlign: "left",
          }}>
            <div style={{ position: "relative" }}>
              <Bell size={15} color={theme.textMuted} />
              {unreadCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, width: 8, height: 8, borderRadius: "50%", background: "var(--accent)" }} />}
            </div>
            Notifications
            {unreadCount > 0 && <Badge color="var(--accent)" style={{ marginLeft: "auto", fontSize: 10, padding: "1px 6px" }}>{unreadCount}</Badge>}
          </button>
          {notifOpen && (
            <div style={{ position: "absolute", bottom: "100%", left: 0, right: 0, background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 12, padding: 8, marginBottom: 4, boxShadow: theme.shadow, zIndex: 50 }}>
              {notifications.map(n => (
                <div key={n.id} onClick={() => markNotificationRead(n.id)} style={{
                  padding: "8px 10px", borderRadius: 8, cursor: "pointer",
                  background: n.read ? "transparent" : "var(--accent)0D",
                  marginBottom: 2,
                }}
                  onMouseEnter={e => e.currentTarget.style.background = theme.bgTertiary}
                  onMouseLeave={e => e.currentTarget.style.background = n.read ? "transparent" : "var(--accent)0D"}
                >
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.text }}>{n.text}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, marginTop: 2 }}>{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Claude badge */}
        <div style={{ margin: "8px 2px 12px", padding: "8px 12px", borderRadius: 9, background: theme.bg, border: `1px solid ${theme.border}` }}>
          <p style={{ fontSize: 10, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>AI Engine</p>
          <p style={{ fontSize: 12, color: "var(--accent)", fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>Claude ✦</p>
        </div>

        <ThemeToggle mode={mode} setMode={setMode} theme={theme} />
        <UserFooter user={user} role={role} theme={theme} logout={logout} userMenuOpen={userMenuOpen} setUserMenuOpen={setUserMenuOpen} />
      </div>
    </aside>
  );
}

function ThemeToggle({ mode, setMode, theme }) {
  return (
    <div style={{ display: "flex", gap: 3, background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 9, padding: 3, margin: "0 2px 8px" }}>
      {[["light", Sun, "Light"], ["system", Monitor, "Auto"], ["dark", Moon, "Dark"]].map(([m, Icon, label]) => (
        <button key={m} onClick={() => setMode(m)} title={label} style={{
          flex: 1, padding: "5px 0", borderRadius: 7, border: "none", cursor: "pointer",
          background: mode === m ? theme.bgTertiary : "transparent",
          color: mode === m ? theme.text : theme.textMuted, display: "flex", justifyContent: "center",
          transition: "all 0.12s",
        }}><Icon size={13} /></button>
      ))}
    </div>
  );
}

function UserFooter({ user, role, theme, logout, userMenuOpen, setUserMenuOpen }) {
  return (
    <div style={{ position: "relative", margin: "0 2px" }}>
      <button onClick={() => setUserMenuOpen(!userMenuOpen)} style={{
        display: "flex", alignItems: "center", gap: 10, width: "100%",
        padding: "8px 10px", borderRadius: 9, border: "none",
        background: userMenuOpen ? theme.bgTertiary : "transparent",
        cursor: "pointer", textAlign: "left",
      }}>
        <Avatar initials={user?.avatar} color="var(--accent)" size={30} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.text, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.name}</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: role?.color }}>{role?.label}</p>
        </div>
        <ChevronDown size={12} color={theme.textMuted} />
      </button>
      {userMenuOpen && (
        <div style={{ position: "absolute", bottom: "100%", left: 0, right: 0, background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 10, padding: 6, marginBottom: 4, boxShadow: theme.shadow }}>
          <button onClick={logout} style={{
            display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "8px 10px",
            borderRadius: 7, border: "none", background: "transparent", color: "#FF6B6B",
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: "pointer",
          }}><LogOut size={13} /> Sign Out</button>
        </div>
      )}
    </div>
  );
}
