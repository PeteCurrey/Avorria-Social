'use client'
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { StatCard, Card, Avatar, Badge, StatusDot } from "../ui";
import { PLATFORMS, PLANS } from "../../data/store";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const REACH_DATA = [
  { week: "W1", reach: 18400 }, { week: "W2", reach: 22100 }, { week: "W3", reach: 19800 },
  { week: "W4", reach: 31200 }, { week: "W5", reach: 28600 }, { week: "W6", reach: 35400 },
];

const PLATFORM_DATA = [
  { name: "Instagram", posts: 48 }, { name: "Facebook", posts: 31 }, { name: "LinkedIn", posts: 19 },
];

export default function DashboardView({ setView }) {
  const { theme } = useTheme();
  const { clients, posts } = useApp();
  const { user } = useAuth();

  const totalRevenue = clients.reduce((s, c) => s + c.monthlyBudget, 0);
  const totalPosts = clients.reduce((s, c) => s + c.postsThisMonth, 0);
  const totalScheduled = clients.reduce((s, c) => s + c.scheduledPosts, 0);
  const avgEngagement = (clients.reduce((s, c) => s + c.engagementRate, 0) / clients.length).toFixed(1);

  const recentPosts = posts.slice(-5).reverse();
  const pendingReview = posts.filter(p => p.status === "review").length;

  return (
    <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease" }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: theme.text, fontStyle: "italic", marginBottom: 4 }}>
          Good morning, {user?.name?.split(" ")[0]}. 👋
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: theme.textSecondary }}>
          {clients.length} clients active · {totalScheduled} posts queued · {pendingReview > 0 ? `${pendingReview} awaiting review` : "all content approved"}
        </p>
      </div>

      {/* Stat Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 32 }}>
        <StatCard label="Monthly Revenue" value={`£${totalRevenue.toLocaleString()}`} sub="from active retainers" color="var(--accent)" icon="💰" />
        <StatCard label="Active Clients" value={clients.length} sub="across 3 platforms" icon="🤝" />
        <StatCard label="Posts This Month" value={totalPosts} sub="all clients combined" icon="📝" />
        <StatCard label="Avg Engagement" value={`${avgEngagement}%`} sub="across all accounts" color="#6B8F6E" icon="📈" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, marginBottom: 24 }}>
        {/* Reach chart */}
        <Card style={{ padding: "20px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Total Reach — 6 Weeks</p>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22, color: theme.text, marginBottom: 20, fontStyle: "italic" }}>
            {(35400).toLocaleString()} <span style={{ fontSize: 13, color: "#6B8F6E" }}>↑ 12.4%</span>
          </p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={REACH_DATA}>
              <defs>
                <linearGradient id="reach" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="week" tick={{ fontFamily: "'DM Sans'", fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 8, fontFamily: "'DM Sans'", fontSize: 12, color: theme.text }} />
              <Area type="monotone" dataKey="reach" stroke="var(--accent)" strokeWidth={2} fill="url(#reach)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Platform breakdown */}
        <Card style={{ padding: "20px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Posts by Platform</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={PLATFORM_DATA} barSize={24}>
              <XAxis dataKey="name" tick={{ fontFamily: "'DM Sans'", fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 8, fontFamily: "'DM Sans'", fontSize: 12, color: theme.text }} />
              <Bar dataKey="posts" fill="var(--accent)" radius={[5,5,0,0]} fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Client cards */}
        <Card style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Client Accounts</p>
            <button onClick={() => setView("clients")} style={{ background: "none", border: "none", fontSize: 12, color: "var(--accent)", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>View all →</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {clients.map(c => (
              <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10, background: theme.bg, border: `1px solid ${theme.border}` }}>
                <Avatar initials={c.avatar} color={c.color} size={34} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.text, fontWeight: 500 }}>{c.name}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted }}>{c.postsThisMonth} posts · {c.engagementRate}% eng.</p>
                </div>
                <Badge color={PLANS[c.plan]?.color}>{c.plan}</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent activity */}
        <Card style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Recent Posts</p>
            <button onClick={() => setView("calendar")} style={{ background: "none", border: "none", fontSize: 12, color: "var(--accent)", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Calendar →</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {recentPosts.map(p => {
              const client = clients.find(c => c.id === p.clientId);
              const platform = PLATFORMS[p.platform];
              if (!client) return null;
              return (
                <div key={p.id} style={{ padding: "10px 12px", borderRadius: 10, background: theme.bg, border: `1px solid ${theme.border}`, borderLeft: `2px solid ${platform.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textSecondary }}>{client.name} · {platform.label}</span>
                    <StatusDot status={p.status} />
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{p.content}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
