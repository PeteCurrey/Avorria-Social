'use client'
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { Btn, Input } from "../ui";
import { Sun, Moon, Monitor } from "lucide-react";

export default function LoginPage() {
  const { login, error } = useAuth();
  const { theme, mode, setMode } = useTheme();
  const { branding } = useApp();
  const [email, setEmail] = useState("alex@avorria.com");
  const [password, setPassword] = useState("demo123");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    login(email, password);
    setLoading(false);
  };

  const demoAccounts = [
    { label: "Owner", email: "alex@avorria.com", pw: "demo123", desc: "Full access" },
    { label: "Manager", email: "priya@avorria.com", pw: "demo123", desc: "No admin" },
    { label: "Creator", email: "james@avorria.com", pw: "demo123", desc: "Content only" },
    { label: "Client Portal", email: "portal@luminaryskincare.com", pw: "client123", desc: "Read-only" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, position: "relative" }}>
      {/* Ambient glow */}
      <div style={{ position: "fixed", top: "20%", left: "50%", transform: "translateX(-50%)", width: 600, height: 600, background: `radial-gradient(circle, var(--accent)08 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* Theme toggle */}
      <div style={{ position: "fixed", top: 20, right: 20, display: "flex", gap: 4, background: theme.bgSecondary, border: `1px solid ${theme.border}`, borderRadius: 10, padding: 4 }}>
        {[["light", Sun], ["system", Monitor], ["dark", Moon]].map(([m, Icon]) => (
          <button key={m} onClick={() => setMode(m)} style={{
            padding: "6px 10px", borderRadius: 7, border: "none", cursor: "pointer",
            background: mode === m ? theme.bgTertiary : "transparent",
            color: mode === m ? theme.text : theme.textMuted, transition: "all 0.15s",
          }}><Icon size={14} /></button>
        ))}
      </div>

      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: `linear-gradient(135deg, var(--accent)33, var(--accent)66)`, border: `1px solid var(--accent)55`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 22, fontFamily: "'Instrument Serif', serif", color: "var(--accent)" }}>{branding.logoText}</div>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, color: theme.text, fontStyle: "italic" }}>{branding.agencyName}</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.15em", marginTop: 4 }}>{branding.tagline}</p>
        </div>

        {/* Card */}
        <div style={{ background: theme.bgSecondary, border: `1px solid ${theme.border}`, borderRadius: 18, padding: "32px", boxShadow: theme.shadow }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: theme.text, marginBottom: 24, fontWeight: 500 }}>Sign in to your workspace</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
            <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="you@avorria.com" />
            <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
          </div>

          {error && <p style={{ fontSize: 13, color: "#FF6B6B", marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>⚠ {error}</p>}

          <Btn onClick={handleLogin} disabled={loading} fullWidth size="lg">
            {loading ? "Signing in..." : "Sign In"}
          </Btn>

          {/* Demo accounts */}
          <div style={{ marginTop: 28, paddingTop: 24, borderTop: `1px solid ${theme.border}` }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Demo Accounts</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {demoAccounts.map(a => (
                <button key={a.label} onClick={() => { setEmail(a.email); setPassword(a.pw); }} style={{
                  background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 9,
                  padding: "8px 12px", cursor: "pointer", textAlign: "left", transition: "all 0.15s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)55"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = theme.border}
                >
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.text, fontWeight: 500 }}>{a.label}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, marginTop: 1 }}>{a.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
