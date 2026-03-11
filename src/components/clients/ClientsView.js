'use client'
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { Card, Avatar, Badge, Btn, Modal, Input, Select, Label, StatusDot, Divider, StatCard } from "../ui";
import { PLATFORMS, PLANS } from "../../data/store";
import { Plus, ExternalLink, Phone, Mail, Globe, Edit2, ChevronRight } from "lucide-react";

function ClientDetail({ client, onClose, onEdit }) {
  const { theme } = useTheme();
  const { posts } = useApp();
  const clientPosts = posts.filter(p => p.clientId === client.id);
  const scheduled = clientPosts.filter(p => p.status === "scheduled").length;
  const published = clientPosts.filter(p => p.status === "published").length;
  const plan = PLANS[client.plan];

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: `1px solid ${theme.border}` }}>
        <Avatar initials={client.avatar} color={client.color} size={54} />
        <div style={{ flex: 1 }}>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22, color: theme.text, fontStyle: "italic" }}>{client.name}</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary }}>{client.industry}</p>
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <Badge color={plan?.color}>{client.plan} Plan</Badge>
            {client.platforms.map(p => <Badge key={p} color={PLATFORMS[p].color}>{PLATFORMS[p].label}</Badge>)}
          </div>
        </div>
        <Btn variant="ghost" size="sm" onClick={onEdit}><Edit2 size={13} /> Edit</Btn>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Monthly Budget", value: `£${client.monthlyBudget.toLocaleString()}`, color: "var(--accent)" },
          { label: "Engagement", value: `${client.engagementRate}%`, color: "#6B8F6E" },
          { label: "Total Reach", value: client.reach?.toLocaleString() },
          { label: "Followers", value: Object.values(client.followers || {}).reduce((a,b) => a+b, 0).toLocaleString() },
        ].map((s,i) => (
          <div key={i} style={{ background: theme.bg, borderRadius: 10, padding: "12px 14px", border: `1px solid ${theme.border}` }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 4 }}>{s.label}</p>
            <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 20, color: s.color || theme.text }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Contact */}
        <div>
          <Label>Contact</Label>
          <div style={{ background: theme.bg, borderRadius: 10, padding: "14px", border: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { icon: <Mail size={13}/>, value: client.contactEmail },
              { icon: <Globe size={13}/>, value: client.website },
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: theme.textMuted }}>{row.icon}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary }}>{row.value}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <Label>Platform Followers</Label>
            {client.platforms.map(p => (
              <div key={p} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: theme.bg, border: `1px solid ${PLATFORMS[p].color}33`, borderRadius: 8, marginBottom: 6 }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: PLATFORMS[p].color }}>{PLATFORMS[p].icon} {PLATFORMS[p].label}</span>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 14, color: theme.text }}>{client.followers?.[p]?.toLocaleString() || "—"}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Goals & Notes */}
        <div>
          <Label>Campaign Goals</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
            {client.goals?.map((g, i) => (
              <div key={i} style={{ display: "flex", gap: 8, padding: "8px 12px", background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 8 }}>
                <span style={{ color: "var(--accent)", fontSize: 12, marginTop: 1 }}>✦</span>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary }}>{g}</p>
              </div>
            ))}
          </div>

          <Label>Internal Notes</Label>
          <div style={{ background: theme.bg, borderRadius: 10, padding: "12px", border: `1px solid ${theme.border}` }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary, lineHeight: 1.6 }}>{client.notes}</p>
          </div>
        </div>
      </div>

      {/* Brand Voice */}
      <div style={{ marginTop: 20 }}>
        <Label>Brand Voice Guide</Label>
        <div style={{ background: `var(--accent)08`, borderRadius: 10, padding: "14px 16px", border: `1px solid var(--accent)22` }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary, lineHeight: 1.65, fontStyle: "italic" }}>"{client.brandVoice}"</p>
        </div>
      </div>
    </div>
  );
}

function AddClientModal({ open, onClose, onAdd }) {
  const { theme } = useTheme();
  const [form, setForm] = useState({
    name: "", industry: "", contactName: "", contactEmail: "", website: "",
    platforms: ["instagram"], plan: "Starter", brandVoice: "", monthlyBudget: 0,
    avatar: "", color: "#C8A97E", goals: "", notes: "",
    postsThisMonth: 0, scheduledPosts: 0, engagementRate: 0, reach: 0,
    followers: { instagram: 0, facebook: 0, linkedin: 0 },
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const togglePlatform = (p) => setForm(prev => ({
    ...prev, platforms: prev.platforms.includes(p) ? prev.platforms.filter(x => x !== p) : [...prev.platforms, p]
  }));

  const handleAdd = () => {
    onAdd({
      ...form,
      avatar: form.name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase(),
      monthlyBudget: parseInt(form.monthlyBudget) || 0,
      goals: form.goals.split("\n").filter(Boolean),
      startDate: new Date().toISOString().slice(0,10),
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Add New Client" width={600}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <Input label="Company Name" value={form.name} onChange={v => set("name",v)} placeholder="Acme Corp" />
          <Input label="Industry" value={form.industry} onChange={v => set("industry",v)} placeholder="Fashion & Lifestyle" />
          <Input label="Contact Name" value={form.contactName} onChange={v => set("contactName",v)} />
          <Input label="Contact Email" value={form.contactEmail} onChange={v => set("contactEmail",v)} />
          <Input label="Website" value={form.website} onChange={v => set("website",v)} />
          <Select label="Plan" value={form.plan} onChange={v => set("plan",v)} options={Object.keys(PLANS)} />
          <Input label="Monthly Budget (£)" type="number" value={form.monthlyBudget} onChange={v => set("monthlyBudget",v)} />
          <div>
            <Label>Accent Colour</Label>
            <input type="color" value={form.color} onChange={e => set("color", e.target.value)} style={{ width: "100%", height: 42, borderRadius: 9, border: `1px solid ${theme.inputBorder}`, background: theme.inputBg, cursor: "pointer", padding: 2 }} />
          </div>
        </div>

        <div>
          <Label>Platforms</Label>
          <div style={{ display: "flex", gap: 8 }}>
            {Object.entries(PLATFORMS).map(([k,v]) => (
              <button key={k} onClick={() => togglePlatform(k)} style={{
                padding: "7px 14px", borderRadius: 8, border: `1px solid ${form.platforms.includes(k) ? v.color+"88" : theme.border}`,
                background: form.platforms.includes(k) ? v.color+"22" : "transparent",
                color: form.platforms.includes(k) ? v.color : theme.textMuted,
                fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: "pointer",
              }}>{v.icon} {v.label}</button>
            ))}
          </div>
        </div>

        <Input label="Brand Voice Guide" value={form.brandVoice} onChange={v => set("brandVoice",v)} placeholder="Describe the brand's tone, audience, and style..." multiline rows={3} />
        <Input label="Campaign Goals (one per line)" value={form.goals} onChange={v => set("goals",v)} placeholder="Grow Instagram to 10k&#10;Drive website traffic&#10;Launch new product" multiline rows={3} />
        <Input label="Internal Notes" value={form.notes} onChange={v => set("notes",v)} multiline rows={2} />

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 8 }}>
          <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
          <Btn onClick={handleAdd} disabled={!form.name}>Add Client</Btn>
        </div>
      </div>
    </Modal>
  );
}

export default function ClientsView() {
  const { theme } = useTheme();
  const { clients, addClient, updateClient } = useApp();
  const { can } = useAuth();
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: theme.text, fontStyle: "italic", marginBottom: 4 }}>Clients</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: theme.textSecondary }}>{clients.length} active accounts</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..." style={{
            background: theme.inputBg, border: `1px solid ${theme.inputBorder}`, borderRadius: 9,
            padding: "9px 16px", color: theme.text, fontFamily: "'DM Sans', sans-serif", fontSize: 13, outline: "none", width: 220,
          }} />
          {can("clients") && <Btn onClick={() => setShowAdd(true)}><Plus size={14} /> Add Client</Btn>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        {filtered.map(c => {
          const plan = PLANS[c.plan];
          return (
            <Card key={c.id} onClick={() => setSelected(c)} style={{ cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
                <Avatar initials={c.avatar} color={c.color} size={46} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500, color: theme.text }}>{c.name}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, marginTop: 2 }}>{c.industry}</p>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Badge color={plan?.color}>{c.plan}</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                {c.platforms.map(p => (
                  <span key={p} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: PLATFORMS[p].color+"22", color: PLATFORMS[p].color, border: `1px solid ${PLATFORMS[p].color}44`, fontFamily: "'DM Sans', sans-serif" }}>
                    {PLATFORMS[p].icon} {PLATFORMS[p].label}
                  </span>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, paddingTop: 14, borderTop: `1px solid ${theme.border}` }}>
                {[
                  { label: "Posts", value: c.postsThisMonth },
                  { label: "Scheduled", value: c.scheduledPosts },
                  { label: "Eng. Rate", value: `${c.engagementRate}%` },
                  { label: "Budget", value: `£${(c.monthlyBudget/1000).toFixed(1)}k` },
                ].map((s,i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 16, color: i === 0 ? "var(--accent)" : theme.text }}>{s.value}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, marginTop: 1 }}>{s.label}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "var(--accent)", display: "flex", alignItems: "center", gap: 4 }}>View details <ChevronRight size={12} /></span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Client Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="" width={680}>
        {selected && <ClientDetail client={selected} onClose={() => setSelected(null)} onEdit={() => {}} />}
      </Modal>

      <AddClientModal open={showAdd} onClose={() => setShowAdd(false)} onAdd={addClient} />
    </div>
  );
}
