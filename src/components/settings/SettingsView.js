'use client'
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { Card, Btn, Input, Label, Divider, Tabs } from "../ui";
import { Palette, Bell, Key, Globe, Download } from "lucide-react";

function BrandingTab() {
  const { theme } = useTheme();
  const { branding, updateBranding } = useApp();
  const [form, setForm] = useState({ ...branding });
  const [saved, setSaved] = useState(false);

  const set = (k,v) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = () => {
    updateBranding(form);
    // Update CSS variable
    document.documentElement.style.setProperty("--accent", form.accentColor);
    const hex = form.accentColor;
    const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
    // Darken by 15%
    document.documentElement.style.setProperty("--accent-dark", `rgb(${Math.round(r*.85)},${Math.round(g*.85)},${Math.round(b*.85)})`);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Agency Identity</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          <Input label="Agency Name" value={form.agencyName} onChange={v => set("agencyName",v)} />
          <Input label="Tagline" value={form.tagline} onChange={v => set("tagline",v)} placeholder="Social Studio" />
          <Input label="Logo Letter" value={form.logoText} onChange={v => set("logoText",v.slice(0,2))} helperText="1–2 characters shown in the sidebar logo mark" />
        </div>

        <div>
          <Label>Accent Colour</Label>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <input type="color" value={form.accentColor} onChange={e => set("accentColor", e.target.value)} style={{ width: 52, height: 52, borderRadius: 10, border: `1px solid ${theme.border}`, background: "none", cursor: "pointer", padding: 2 }} />
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.text, marginBottom: 4 }}>{form.accentColor.toUpperCase()}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted }}>Used for buttons, highlights, and the AI badge</p>
            </div>
            {/* Presets */}
            <div style={{ display: "flex", gap: 8 }}>
              {["#C8A97E","#6B8F6E","#8B9DC3","#E07B54","#A855F7","#EC4899"].map(c => (
                <button key={c} onClick={() => set("accentColor", c)} style={{ width: 28, height: 28, borderRadius: 6, background: c, border: form.accentColor === c ? `2px solid ${theme.text}` : `2px solid transparent`, cursor: "pointer", padding: 0 }} />
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Live preview */}
      <Card>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Preview</p>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", background: theme.bg, borderRadius: 10, border: `1px solid ${theme.border}` }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: `${form.accentColor}33`, border: `1px solid ${form.accentColor}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontFamily: "'Instrument Serif', serif", color: form.accentColor }}>{form.logoText}</div>
          <div>
            <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, color: theme.text, fontStyle: "italic" }}>{form.agencyName || "Agency Name"}</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.12em" }}>{form.tagline || "Tagline"}</p>
          </div>
          <div style={{ marginLeft: "auto" }}>
            <button style={{ padding: "8px 18px", borderRadius: 9, background: `linear-gradient(135deg, ${form.accentColor}, ${form.accentColor}AA)`, border: "none", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Button Preview</button>
          </div>
        </div>
      </Card>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Btn onClick={handleSave}>{saved ? "✓ Saved!" : "Save Branding"}</Btn>
      </div>
    </div>
  );
}

function ApiTab() {
  const { theme } = useTheme();
  const [apiKey, setApiKey] = useState("sk-ant-api03-••••••••••••••••••••••••••••••••");
  const [webhookUrl, setWebhookUrl] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Anthropic API</p>
        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1 }}>
            <Input label="API Key" type="password" value={apiKey} onChange={setApiKey} helperText="Used for Claude AI content generation" />
          </div>
          <Btn style={{ marginTop: 28, flexShrink: 0 }}>Update</Btn>
        </div>
        <div style={{ padding: "12px 14px", background: theme.bg, borderRadius: 9, border: `1px solid ${theme.border}` }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary }}>
            ✦ Claude powers content generation, brand voice matching, and post rewrites. Get your key at <span style={{ color: "var(--accent)" }}>console.anthropic.com</span>
          </p>
        </div>
      </Card>

      <Card>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Connected Platforms</p>
        {[
          { name: "Instagram / Meta", status: "connected", color: "#E1306C" },
          { name: "Facebook Pages", status: "connected", color: "#1877F2" },
          { name: "LinkedIn Pages", status: "requires auth", color: "#0A66C2" },
        ].map(p => (
          <div key={p.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderRadius: 9, background: theme.bg, border: `1px solid ${theme.border}`, marginBottom: 8 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.text }}>{p.name}</span>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: p.status === "connected" ? "#6B8F6E" : "#E07B54" }}>● {p.status}</span>
              <Btn variant="ghost" size="sm">{p.status === "connected" ? "Reconnect" : "Connect"}</Btn>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function NotificationsTab() {
  const { theme } = useTheme();
  const [settings, setSettings] = useState({
    postPublished: true, reviewRequired: true, clientApproval: true,
    weeklyReport: true, monthlyReport: false, failedPublish: true,
  });
  const toggle = (k) => setSettings(p => ({ ...p, [k]: !p[k] }));

  const groups = [
    { label: "Content", items: [
      { key: "postPublished", label: "Post published successfully" },
      { key: "failedPublish", label: "Post failed to publish" },
      { key: "reviewRequired", label: "Content requires review" },
    ]},
    { label: "Clients", items: [
      { key: "clientApproval", label: "Client approves/rejects content" },
    ]},
    { label: "Reports", items: [
      { key: "weeklyReport", label: "Weekly performance summary" },
      { key: "monthlyReport", label: "Monthly client report" },
    ]},
  ];

  return (
    <Card>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Email Notifications</p>
      {groups.map(g => (
        <div key={g.label} style={{ marginBottom: 20 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary, fontWeight: 500, marginBottom: 10 }}>{g.label}</p>
          {g.items.map(item => (
            <div key={item.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${theme.border}` }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary }}>{item.label}</span>
              <button onClick={() => toggle(item.key)} style={{
                width: 40, height: 22, borderRadius: 11, border: "none", cursor: "pointer", padding: 2,
                background: settings[item.key] ? "var(--accent)" : theme.border, transition: "all 0.2s", position: "relative",
              }}>
                <span style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: settings[item.key] ? 20 : 2, transition: "left 0.2s", display: "block" }} />
              </button>
            </div>
          ))}
        </div>
      ))}
    </Card>
  );
}

function ExportTab() {
  const { theme } = useTheme();
  const { clients, posts } = useApp();

  const exportJSON = () => {
    const data = { clients, posts, exported: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "avorria-export.json"; a.click();
  };

  const exportCSV = () => {
    const rows = [["Client","Platform","Date","Time","Status","Content"]];
    posts.forEach(p => {
      const c = clients.find(cl => cl.id === p.clientId);
      rows.push([c?.name||"", p.platform, p.date, p.time, p.status, `"${p.content.replace(/"/g,'""')}"`]);
    });
    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "avorria-posts.csv"; a.click();
  };

  return (
    <Card>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Export Data</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { label: "All Posts (CSV)", sub: `${posts.length} posts across ${clients.length} clients`, action: exportCSV, icon: "📊" },
          { label: "Full Data Export (JSON)", sub: "All clients, posts, and settings", action: exportJSON, icon: "📦" },
        ].map(item => (
          <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", background: theme.bg, borderRadius: 10, border: `1px solid ${theme.border}` }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.text, fontWeight: 500 }}>{item.label}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted }}>{item.sub}</p>
              </div>
            </div>
            <Btn variant="ghost" size="sm" onClick={item.action}><Download size={13} /> Export</Btn>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function SettingsView() {
  const { theme } = useTheme();
  const { can } = useAuth();
  const [tab, setTab] = useState("branding");

  const tabs = [
    { id: "branding", label: "Branding", icon: <Palette size={13} /> },
    { id: "api", label: "Integrations", icon: <Key size={13} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={13} /> },
    { id: "export", label: "Export", icon: <Download size={13} /> },
  ];

  return (
    <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease", overflowY: "auto", height: "100%" }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: theme.text, fontStyle: "italic", marginBottom: 4 }}>Settings</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: theme.textSecondary }}>Agency configuration and preferences</p>
      </div>

      <div style={{ marginBottom: 28 }}>
        <Tabs tabs={tabs} active={tab} onChange={setTab} />
      </div>

      {tab === "branding" && <BrandingTab />}
      {tab === "api" && <ApiTab />}
      {tab === "notifications" && <NotificationsTab />}
      {tab === "export" && <ExportTab />}
    </div>
  );
}
