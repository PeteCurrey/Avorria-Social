'use client'
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { useClaude } from "../../hooks/useClaude";
import { Card, Avatar, Badge, Btn, Input, Select, Label, StatusDot, Modal } from "../ui";
import { PLATFORMS, USERS } from "../../data/store";
import { Plus, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const WEEK_DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const STATUSES = ["draft","review","approved","scheduled","published"];

function PostCard({ post, client, onEdit }) {
  const { theme } = useTheme();
  const pf = PLATFORMS[post.platform];
  if (!client) return null;
  return (
    <div onClick={() => onEdit(post)} style={{
      background: theme.bgSecondary, borderRadius: 9,
      borderLeft: `3px solid ${pf.color}`,
      padding: "8px 10px", cursor: "pointer", marginBottom: 6,
      border: `1px solid ${theme.border}`, borderLeftColor: pf.color,
      transition: "all 0.12s",
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = client.color+"55"}
      onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.borderLeftColor = pf.color; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <Avatar initials={client.avatar} color={client.color} size={16} />
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted }}>{post.time}</span>
      </div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textSecondary, lineHeight: 1.4, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{post.content}</p>
      <div style={{ marginTop: 5 }}><StatusDot status={post.status} /></div>
    </div>
  );
}

function PostModal({ post, onClose, onUpdate, onDelete, clients }) {
  const { theme } = useTheme();
  const { generate, loading } = useClaude();
  const [form, setForm] = useState({ ...post });
  const client = clients.find(c => c.id === form.clientId);
  const set = (k,v) => setForm(p => ({ ...p, [k]: v }));

  const rewriteWithClaude = async () => {
    if (!client) return;
    const result = await generate(
      `Rewrite this social media post for ${PLATFORMS[form.platform].label}. Keep the same core message but make it more engaging and on-brand. Return only the rewritten post.\n\nOriginal: ${form.content}`,
      `You are a social media expert. Client: ${client.name}. Brand voice: ${client.brandVoice}`
    );
    if (result) set("content", result.trim());
  };

  return (
    <Modal open={!!post} onClose={onClose} title={post ? "Edit Post" : ""} width={560}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Select label="Client" value={form.clientId} onChange={v => set("clientId",v)} options={clients.map(c => ({ value: c.id, label: c.name }))} />
          <Select label="Platform" value={form.platform} onChange={v => set("platform",v)}
            options={(clients.find(c=>c.id===form.clientId)?.platforms || []).map(p => ({ value: p, label: PLATFORMS[p].label }))} />
          <Input label="Date" type="date" value={form.date} onChange={v => set("date",v)} />
          <Input label="Time" type="time" value={form.time} onChange={v => set("time",v)} />
          <Select label="Status" value={form.status} onChange={v => set("status",v)} options={STATUSES} />
        </div>

        <div>
          <Input label="Content" value={form.content} onChange={v => set("content",v)} multiline rows={5} />
          <div style={{ marginTop: 8 }}>
            <Btn variant="ghost" size="sm" onClick={rewriteWithClaude} disabled={loading}>
              <Sparkles size={12} /> {loading ? "Rewriting…" : "Rewrite with Claude"}
            </Btn>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8 }}>
          <Btn variant="danger" size="sm" onClick={() => { onDelete(post.id); onClose(); }}>Delete</Btn>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
            <Btn onClick={() => { onUpdate(post.id, form); onClose(); }}>Save Changes</Btn>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function CalendarView() {
  const { theme } = useTheme();
  const { clients, posts, addPost, updatePost, deletePost } = useApp();
  const { can } = useAuth();
  const { generate, loading: aiLoading } = useClaude();

  const [weekOffset, setWeekOffset] = useState(0);
  const [filterClient, setFilterClient] = useState("all");
  const [editPost, setEditPost] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const [newPost, setNewPost] = useState({ clientId: clients[0].id, platform: "instagram", date: new Date().toISOString().slice(0,10), time: "10:00", content: "", status: "draft" });

  // Build week dates
  const today = new Date(2026, 2, 9); // March 9 2026 = Monday
  today.setDate(today.getDate() + weekOffset * 7);
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return { label: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }), full: d.toISOString().slice(0,10) };
  });

  const filtered = posts.filter(p => filterClient === "all" || p.clientId === filterClient);
  const getDay = (dateStr) => filtered.filter(p => p.date === dateStr);

  const handleAiCompose = async () => {
    const client = clients.find(c => c.id === newPost.clientId);
    if (!client) return;
    const result = await generate(
      `Write a single ${PLATFORMS[newPost.platform].label} post. Return only the post copy.`,
      `You are a social media expert at Avorria. Client: ${client.name}. Brand voice: ${client.brandVoice}. Platform: ${PLATFORMS[newPost.platform].label}.`
    );
    if (result) setNewPost(p => ({ ...p, content: result.trim() }));
  };

  const handleAdd = () => {
    addPost({ ...newPost, clientId: newPost.clientId });
    setShowCompose(false);
    setNewPost({ clientId: clients[0].id, platform: "instagram", date: new Date().toISOString().slice(0,10), time: "10:00", content: "", status: "draft" });
  };

  const totalThisWeek = weekDates.reduce((sum, d) => sum + getDay(d.full).length, 0);
  const scheduledCount = filtered.filter(p => p.status === "scheduled" && weekDates.some(d => d.full === p.date)).length;

  return (
    <div style={{ padding: "28px 36px", animation: "fadeUp 0.35s ease", height: "100%", overflowY: "auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, color: theme.text, fontStyle: "italic", marginBottom: 2 }}>Content Calendar</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary }}>
            {totalThisWeek} posts this week · {scheduledCount} scheduled
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <select value={filterClient} onChange={e => setFilterClient(e.target.value)} style={{
            background: theme.inputBg, border: `1px solid ${theme.inputBorder}`, borderRadius: 9,
            padding: "8px 14px", color: theme.text, fontFamily: "'DM Sans', sans-serif", fontSize: 13,
            outline: "none", cursor: "pointer", colorScheme: theme.mode,
          }}>
            <option value="all">All Clients</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div style={{ display: "flex", gap: 4 }}>
            <Btn variant="ghost" size="sm" onClick={() => setWeekOffset(w => w-1)}><ChevronLeft size={14}/></Btn>
            <Btn variant="ghost" size="sm" onClick={() => setWeekOffset(0)}>Today</Btn>
            <Btn variant="ghost" size="sm" onClick={() => setWeekOffset(w => w+1)}><ChevronRight size={14}/></Btn>
          </div>
          {can("content") && <Btn onClick={() => setShowCompose(true)}><Plus size={14} /> New Post</Btn>}
        </div>
      </div>

      {/* Week Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 10 }}>
        {weekDates.map((d, i) => {
          const dayPosts = getDay(d.full);
          const isToday = d.full === "2026-03-10";
          return (
            <div key={i}>
              <div style={{ textAlign: "center", marginBottom: 10, padding: "8px 0", borderRadius: 8, background: isToday ? "var(--accent)11" : "transparent", border: isToday ? "1px solid var(--accent)33" : "1px solid transparent" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.07em" }}>{WEEK_DAYS[i]}</p>
                <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, color: isToday ? "var(--accent)" : theme.textSecondary, marginTop: 2 }}>{d.label.split(" ")[0]}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted }}>{d.label.split(" ")[1]}</p>
                {dayPosts.length > 0 && <Badge color="var(--accent)" style={{ marginTop: 4, fontSize: 9, padding: "1px 6px" }}>{dayPosts.length}</Badge>}
              </div>
              <div style={{ minHeight: 240 }}>
                {dayPosts.map(post => (
                  <PostCard key={post.id} post={post} client={clients.find(c => c.id === post.clientId)} onEdit={setEditPost} />
                ))}
                {can("content") && (
                  <button onClick={() => { setNewPost(p => ({ ...p, date: d.full })); setShowCompose(true); }} style={{
                    width: "100%", padding: "6px", borderRadius: 7, border: `1px dashed ${theme.border}`,
                    background: "transparent", color: theme.textMuted, fontSize: 16, cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.12s", marginTop: 4,
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)55"; e.currentTarget.style.color = "var(--accent)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.color = theme.textMuted; }}
                  >+</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Compose Modal */}
      <Modal open={showCompose} onClose={() => setShowCompose(false)} title="Schedule a Post">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Select label="Client" value={newPost.clientId} onChange={v => setNewPost(p => ({ ...p, clientId: v, platform: clients.find(c=>c.id===v)?.platforms[0] || "instagram" }))} options={clients.map(c => ({ value: c.id, label: c.name }))} />
            <Select label="Platform" value={newPost.platform} onChange={v => setNewPost(p => ({ ...p, platform: v }))}
              options={(clients.find(c=>c.id===newPost.clientId)?.platforms||[]).map(p => ({ value: p, label: PLATFORMS[p].label }))} />
            <Input label="Date" type="date" value={newPost.date} onChange={v => setNewPost(p => ({ ...p, date: v }))} />
            <Input label="Time" type="time" value={newPost.time} onChange={v => setNewPost(p => ({ ...p, time: v }))} />
            <Select label="Status" value={newPost.status} onChange={v => setNewPost(p => ({ ...p, status: v }))} options={STATUSES} />
          </div>
          <Input label="Content" value={newPost.content} onChange={v => setNewPost(p => ({ ...p, content: v }))}
            placeholder="Write your post, or let Claude draft it..." multiline rows={5} />
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="ghost" size="sm" onClick={handleAiCompose} disabled={aiLoading}>
              <Sparkles size={12} /> {aiLoading ? "Writing…" : "Draft with Claude"}
            </Btn>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn variant="ghost" onClick={() => setShowCompose(false)}>Cancel</Btn>
            <Btn onClick={handleAdd} disabled={!newPost.content.trim()}>Add to Calendar</Btn>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      {editPost && <PostModal post={editPost} onClose={() => setEditPost(null)} onUpdate={updatePost} onDelete={deletePost} clients={clients} />}
    </div>
  );
}
