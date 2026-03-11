'use client'
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { Card, Avatar, Badge, Btn, Modal, Input, Select } from "../ui";
import { ROLES } from "../../data/store";
import { Plus, Shield, Trash2 } from "lucide-react";

export default function TeamView() {
  const { theme } = useTheme();
  const { users, setUsers } = useApp();
  const { user: currentUser } = useAuth();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "creator", title: "" });

  const set = (k,v) => setForm(p => ({ ...p, [k]: v }));

  const handleAdd = () => {
    const newUser = {
      ...form,
      id: "u" + Date.now(),
      avatar: form.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase(),
      password: "changeme",
    };
    setUsers(prev => [...prev, newUser]);
    setShowAdd(false);
    setForm({ name: "", email: "", role: "creator", title: "" });
  };

  const handleDelete = (id) => {
    if (id === currentUser.id) return;
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const agencyUsers = users.filter(u => u.role !== "client");

  return (
    <div style={{ padding: "32px 40px", animation: "fadeUp 0.35s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: theme.text, fontStyle: "italic", marginBottom: 4 }}>Team</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: theme.textSecondary }}>{agencyUsers.length} team members</p>
        </div>
        {currentUser.role === "owner" && (
          <Btn onClick={() => setShowAdd(true)}><Plus size={14} /> Invite Member</Btn>
        )}
      </div>

      {/* Role legend */}
      <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
        {Object.entries(ROLES).filter(([k]) => k !== "client").map(([key, role]) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 8, background: theme.bgSecondary, border: `1px solid ${theme.border}` }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: role.color, display: "inline-block" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary, fontWeight: 500 }}>{role.label}</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted }}>
              {role.permissions.includes("all") ? "Full access" : role.permissions.join(", ")}
            </span>
          </div>
        ))}
      </div>

      {/* Team grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {agencyUsers.map(u => {
          const role = ROLES[u.role];
          const isCurrentUser = u.id === currentUser.id;
          return (
            <Card key={u.id} style={{ position: "relative" }}>
              {isCurrentUser && (
                <div style={{ position: "absolute", top: 14, right: 14 }}>
                  <Badge color="var(--accent)" style={{ fontSize: 10 }}>You</Badge>
                </div>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <Avatar initials={u.avatar} color={role?.color} size={46} />
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500, color: theme.text }}>{u.name}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, marginTop: 1 }}>{u.title}</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <Badge color={role?.color}><Shield size={10} /> {role?.label}</Badge>
              </div>

              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, marginBottom: 16 }}>{u.email}</p>

              <div style={{ padding: "10px 12px", background: theme.bg, borderRadius: 8, border: `1px solid ${theme.border}`, marginBottom: 14 }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 4 }}>Permissions</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textSecondary }}>
                  {role?.permissions.includes("all") ? "All modules" : role?.permissions.join(" · ")}
                </p>
              </div>

              {currentUser.role === "owner" && !isCurrentUser && (
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn variant="ghost" size="sm" style={{ flex: 1 }}>Edit Role</Btn>
                  <Btn variant="danger" size="sm" onClick={() => handleDelete(u.id)}><Trash2 size={12} /></Btn>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Invite modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Invite Team Member">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Input label="Full Name" value={form.name} onChange={v => set("name",v)} />
          <Input label="Email Address" type="email" value={form.email} onChange={v => set("email",v)} />
          <Input label="Job Title" value={form.title} onChange={v => set("title",v)} placeholder="e.g. Content Creator" />
          <Select label="Role" value={form.role} onChange={v => set("role",v)} options={[
            { value: "manager", label: "Manager — clients, content, calendar, analytics" },
            { value: "creator", label: "Creator — content and calendar only" },
          ]} />
          <div style={{ padding: "12px 14px", borderRadius: 9, background: theme.bg, border: `1px solid ${theme.border}` }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textSecondary }}>An invite email will be sent. Default password: <code style={{ color: "var(--accent)" }}>changeme</code></p>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Btn>
            <Btn onClick={handleAdd} disabled={!form.name || !form.email}>Send Invite</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}
