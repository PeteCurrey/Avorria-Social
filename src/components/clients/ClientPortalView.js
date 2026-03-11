'use client'
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { Card, Avatar, Badge, StatusDot, StatCard } from "../ui";
import { PLATFORMS, CLIENTS } from "../../data/store";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const MONTHLY = [
  { month: "Oct", reach: 18000 }, { month: "Nov", reach: 22000 },
  { month: "Dec", reach: 19500 }, { month: "Jan", reach: 25000 },
  { month: "Feb", reach: 23800 }, { month: "Mar", reach: 28400 },
];

export default function ClientPortalView({ view }) {
  const { theme } = useTheme();
  const { posts } = useApp();
  const { user } = useAuth();

  // Find the client this portal user belongs to
  const client = CLIENTS.find(c => c.id === user?.clientId) || CLIENTS[0];
  const clientPosts = posts.filter(p => p.clientId === client.id);
  const scheduled = clientPosts.filter(p => p.status === "scheduled");
  const published = clientPosts.filter(p => p.status === "published");
  const inReview = clientPosts.filter(p => p.status === "review");

  if (view === "portal-content") {
    return (
      <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease", overflowY: "auto" }}>
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, color: theme.text, fontStyle: "italic", marginBottom: 24 }}>Content Feed</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {clientPosts.map(p => {
            const pf = PLATFORMS[p.platform];
            return (
              <div key={p.id} style={{ background: theme.bgSecondary, border: `1px solid ${theme.border}`, borderLeft: `3px solid ${pf.color}`, borderRadius: 12, padding: "16px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Badge color={pf.color}>{pf.icon} {pf.label}</Badge>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted }}>{p.date} at {p.time}</span>
                  </div>
                  <StatusDot status={p.status} />
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary, lineHeight: 1.65 }}>{p.content}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (view === "portal-calendar") {
    const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
    const dates = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(2026,2,9); d.setDate(d.getDate()+i);
      return { label: d.toLocaleDateString("en-GB",{day:"numeric",month:"short"}), full: d.toISOString().slice(0,10) };
    });
    return (
      <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease" }}>
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, color: theme.text, fontStyle: "italic", marginBottom: 24 }}>Publishing Schedule</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 10 }}>
          {dates.map((d, i) => {
            const dayPosts = clientPosts.filter(p => p.date === d.full);
            return (
              <div key={i}>
                <div style={{ textAlign: "center", marginBottom: 10 }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, textTransform: "uppercase" }}>{days[i]}</p>
                  <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, color: theme.textSecondary }}>{d.label.split(" ")[0]}</p>
                </div>
                <div style={{ minHeight: 160 }}>
                  {dayPosts.map(post => {
                    const pf = PLATFORMS[post.platform];
                    return (
                      <div key={post.id} style={{ background: theme.bgSecondary, borderLeft: `2px solid ${pf.color}`, borderRadius: 8, padding: "8px 10px", marginBottom: 6, border: `1px solid ${theme.border}` }}>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: pf.color, marginBottom: 3 }}>{pf.label} · {post.time}</p>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{post.content}</p>
                        <div style={{ marginTop: 4 }}><StatusDot status={post.status} /></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Default: portal dashboard
  return (
    <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease", overflowY: "auto" }}>
      {/* Welcome */}
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: theme.text, fontStyle: "italic", marginBottom: 4 }}>Welcome, {client.contactName?.split(" ")[0]}.</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: theme.textSecondary }}>Here's your latest social performance for {client.name}.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Posts This Month" value={clientPosts.length} icon="📝" />
        <StatCard label="Reach" value={client.reach?.toLocaleString()} color="var(--accent)" icon="📡" />
        <StatCard label="Engagement" value={`${client.engagementRate}%`} color="#6B8F6E" icon="💬" />
        <StatCard label="Scheduled" value={scheduled.length} icon="📅" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, marginBottom: 24 }}>
        {/* Reach chart */}
        <Card style={{ padding: "20px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>Reach — 6 Months</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={MONTHLY}>
              <defs>
                <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={client.color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={client.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontFamily: "'DM Sans'", fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 8, fontFamily: "'DM Sans'", fontSize: 12 }} />
              <Area type="monotone" dataKey="reach" stroke={client.color} strokeWidth={2} fill="url(#pg)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Platform breakdown */}
        <Card style={{ padding: "20px 24px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Followers by Platform</p>
          {client.platforms.map(p => {
            const pf = PLATFORMS[p];
            const count = client.followers?.[p] || 0;
            const max = Math.max(...client.platforms.map(x => client.followers?.[x] || 0));
            return (
              <div key={p} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary }}>{pf.icon} {pf.label}</span>
                  <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 14, color: theme.text }}>{count.toLocaleString()}</span>
                </div>
                <div style={{ height: 4, background: theme.border, borderRadius: 2 }}>
                  <div style={{ height: "100%", borderRadius: 2, background: pf.color, width: `${(count/max)*100}%`, transition: "width 0.4s ease" }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      {/* Upcoming posts */}
      <Card>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Upcoming Scheduled Posts</p>
        {scheduled.length === 0 ? (
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textMuted, padding: "12px 0" }}>No posts currently scheduled.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {scheduled.slice(0,4).map(p => {
              const pf = PLATFORMS[p.platform];
              return (
                <div key={p.id} style={{ display: "flex", gap: 14, padding: "12px 14px", background: theme.bg, borderRadius: 10, border: `1px solid ${theme.border}`, borderLeft: `2px solid ${pf.color}` }}>
                  <div style={{ minWidth: 80 }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted }}>{p.date}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: pf.color, fontWeight: 500 }}>{p.time}</p>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary, lineHeight: 1.5, flex: 1 }}>{p.content}</p>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Goals */}
      <Card style={{ marginTop: 16 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Campaign Goals</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {client.goals?.map((g, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "10px 14px", background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 8 }}>
              <span style={{ color: "var(--accent)" }}>✦</span>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary }}>{g}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
