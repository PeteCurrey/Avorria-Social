'use client'
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { Card, Avatar, Badge, StatCard } from "../ui";
import { PLATFORMS, PLANS } from "../../data/store";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const MONTHLY_DATA = [
  { month: "Sep", reach: 62000, impressions: 210000, posts: 68 },
  { month: "Oct", reach: 78000, impressions: 268000, posts: 74 },
  { month: "Nov", reach: 71000, impressions: 241000, posts: 71 },
  { month: "Dec", reach: 85000, impressions: 298000, posts: 83 },
  { month: "Jan", reach: 91000, impressions: 321000, posts: 79 },
  { month: "Feb", reach: 108000, impressions: 387000, posts: 88 },
  { month: "Mar", reach: 114200, impressions: 393400, posts: 83 },
];

const PIE_COLORS = ["#E1306C","#1877F2","#0A66C2"];

const CUSTOM_TOOLTIP = (theme) => ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 8, padding: "10px 14px" }}>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: p.color || theme.text }}>
          {p.name}: <strong>{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</strong>
        </p>
      ))}
    </div>
  );
};

export default function AnalyticsView() {
  const { theme } = useTheme();
  const { clients } = useApp();
  const [selectedClient, setSelectedClient] = useState("all");

  const totalReach = clients.reduce((s, c) => s + c.reach, 0);
  const totalImpressions = clients.reduce((s, c) => s + c.impressions, 0);
  const avgEngagement = (clients.reduce((s, c) => s + c.engagementRate, 0) / clients.length).toFixed(1);
  const totalRevenue = clients.reduce((s, c) => s + c.monthlyBudget, 0);

  const platformPieData = [
    { name: "Instagram", value: 48 },
    { name: "Facebook",  value: 31 },
    { name: "LinkedIn",  value: 19 },
  ];

  const clientBarData = clients.map(c => ({ name: c.name.split(" ")[0], reach: c.reach, eng: c.engagementRate }));

  const filteredClient = selectedClient === "all" ? null : clients.find(c => c.id === selectedClient);

  return (
    <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease", overflowY: "auto", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: theme.text, fontStyle: "italic", marginBottom: 4 }}>Analytics</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: theme.textSecondary }}>Performance overview across all clients</p>
        </div>
        <select value={selectedClient} onChange={e => setSelectedClient(e.target.value)} style={{
          background: theme.inputBg, border: `1px solid ${theme.inputBorder}`, borderRadius: 9,
          padding: "9px 16px", color: theme.text, fontFamily: "'DM Sans', sans-serif", fontSize: 13,
          outline: "none", cursor: "pointer", colorScheme: theme.mode,
        }}>
          <option value="all">All Clients</option>
          {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Top stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Reach" value={totalReach.toLocaleString()} sub="↑ 12.4% vs last month" color="var(--accent)" icon="📡" />
        <StatCard label="Impressions" value={`${(totalImpressions/1000).toFixed(0)}K`} sub="all platforms" icon="👁" />
        <StatCard label="Avg Engagement" value={`${avgEngagement}%`} sub="industry avg: 2.1%" color="#6B8F6E" icon="💬" />
        <StatCard label="Monthly Revenue" value={`£${totalRevenue.toLocaleString()}`} sub="from active retainers" color="#8B9DC3" icon="💰" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
        {/* Reach over time */}
        <Card style={{ padding: "22px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Reach — 7 Months</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={MONTHLY_DATA}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontFamily: "'DM Sans'", fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={CUSTOM_TOOLTIP(theme)} />
              <Area type="monotone" dataKey="reach" stroke="var(--accent)" strokeWidth={2} fill="url(#g1)" dot={false} name="Reach" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Impressions */}
        <Card style={{ padding: "22px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Impressions — 7 Months</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={MONTHLY_DATA}>
              <defs>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6B8F6E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6B8F6E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontFamily: "'DM Sans'", fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={CUSTOM_TOOLTIP(theme)} />
              <Area type="monotone" dataKey="impressions" stroke="#6B8F6E" strokeWidth={2} fill="url(#g2)" dot={false} name="Impressions" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        {/* Client reach bar */}
        <Card style={{ gridColumn: "span 2", padding: "22px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Reach by Client</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={clientBarData} barSize={28}>
              <XAxis dataKey="name" tick={{ fontFamily: "'DM Sans'", fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={CUSTOM_TOOLTIP(theme)} />
              <Bar dataKey="reach" fill="var(--accent)" radius={[5,5,0,0]} fillOpacity={0.85} name="Reach" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Platform breakdown pie */}
        <Card style={{ padding: "22px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>By Platform</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={platformPieData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                {platformPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip content={CUSTOM_TOOLTIP(theme)} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {platformPieData.map((p, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: PIE_COLORS[i], display: "inline-block" }} />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary }}>{p.name}</span>
                </div>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.text, fontWeight: 500 }}>{p.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Per-client table */}
      <Card style={{ marginTop: 24, padding: "22px 24px" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Client Performance Table</p>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Client","Plan","Platforms","Posts/Mo","Eng. Rate","Reach","Impressions","Budget"].map(h => (
                <th key={h} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.07em", textAlign: "left", padding: "0 8px 12px", borderBottom: `1px solid ${theme.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.map(c => (
              <tr key={c.id} style={{ borderBottom: `1px solid ${theme.border}` }}>
                <td style={{ padding: "14px 8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Avatar initials={c.avatar} color={c.color} size={26} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.text }}>{c.name}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 8px" }}><Badge color={PLANS[c.plan]?.color}>{c.plan}</Badge></td>
                <td style={{ padding: "14px 8px" }}>
                  <div style={{ display: "flex", gap: 4 }}>
                    {c.platforms.map(p => <span key={p} style={{ fontSize: 14 }}>{PLATFORMS[p].icon}</span>)}
                  </div>
                </td>
                {[c.postsThisMonth, `${c.engagementRate}%`, c.reach?.toLocaleString(), c.impressions?.toLocaleString(), `£${c.monthlyBudget.toLocaleString()}`].map((v, i) => (
                  <td key={i} style={{ padding: "14px 8px", fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary }}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
