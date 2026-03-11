'use client'
import { useTheme } from "../../context/ThemeContext";
import { X } from "lucide-react";

// ─── Button ───────────────────────────────────────────────────────────────────
export function Btn({ children, variant = "primary", size = "md", onClick, disabled, style = {}, fullWidth }) {
  const { theme, resolved } = useTheme();
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent") || "#C8A97E";

  const base = {
    fontFamily: "'DM Sans', sans-serif", fontWeight: 500, cursor: disabled ? "not-allowed" : "pointer",
    border: "none", borderRadius: 9, transition: "all 0.15s", display: "inline-flex",
    alignItems: "center", gap: 8, width: fullWidth ? "100%" : undefined,
    justifyContent: fullWidth ? "center" : undefined, opacity: disabled ? 0.5 : 1,
  };
  const sizes = { sm: { fontSize: 12, padding: "6px 12px" }, md: { fontSize: 13, padding: "9px 18px" }, lg: { fontSize: 14, padding: "12px 24px" } };
  const variants = {
    primary:  { background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", color: resolved === "dark" ? "#0A0A0A" : "#fff" },
    ghost:    { background: "transparent", border: `1px solid ${theme.border}`, color: theme.textSecondary },
    danger:   { background: "#FF4D4D22", border: "1px solid #FF4D4D44", color: "#FF4D4D" },
    success:  { background: "#6B8F6E22", border: "1px solid #6B8F6E44", color: "#6B8F6E" },
    outline:  { background: "transparent", border: `1px solid var(--accent)`, color: "var(--accent)" },
  };
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{ ...base, ...sizes[size], ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, value, onChange, placeholder, type = "text", style = {}, multiline, rows = 4, helperText }) {
  const { theme } = useTheme();
  const fieldStyle = {
    width: "100%", background: theme.inputBg, border: `1px solid ${theme.inputBorder}`,
    borderRadius: 9, padding: "10px 14px", color: theme.text, fontFamily: "'DM Sans', sans-serif",
    fontSize: 13, outline: "none", boxSizing: "border-box", transition: "border 0.15s",
    resize: multiline ? "vertical" : undefined,
    ...style,
  };
  return (
    <div style={{ width: "100%", marginBottom: 0 }}>
      {label && <Label>{label}</Label>}
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} style={fieldStyle} onFocus={e => e.target.style.borderColor = "var(--accent)"} onBlur={e => e.target.style.borderColor = theme.inputBorder} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={fieldStyle} onFocus={e => e.target.style.borderColor = "var(--accent)"} onBlur={e => e.target.style.borderColor = theme.inputBorder} />
      }
      {helperText && <p style={{ fontSize: 11, color: theme.textMuted, marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>{helperText}</p>}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ label, value, onChange, options, style = {} }) {
  const { theme } = useTheme();
  return (
    <div style={{ width: "100%" }}>
      {label && <Label>{label}</Label>}
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        width: "100%", background: theme.inputBg, border: `1px solid ${theme.inputBorder}`,
        borderRadius: 9, padding: "10px 14px", color: theme.text,
        fontFamily: "'DM Sans', sans-serif", fontSize: 13, outline: "none",
        cursor: "pointer", colorScheme: theme.mode, ...style,
      }}>
        {options.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </div>
  );
}

// ─── Label ───────────────────────────────────────────────────────────────────
export function Label({ children, style = {} }) {
  const { theme } = useTheme();
  return <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 7, ...style }}>{children}</p>;
}

// ─── Card ────────────────────────────────────────────────────────────────────
export function Card({ children, style = {}, onClick, hover = true }) {
  const { theme } = useTheme();
  return (
    <div onClick={onClick} style={{
      background: theme.bgSecondary, border: `1px solid ${theme.border}`,
      borderRadius: 14, padding: "20px 24px", transition: "all 0.15s",
      cursor: onClick ? "pointer" : undefined, ...style,
    }}
      onMouseEnter={e => { if (onClick && hover) { e.currentTarget.style.borderColor = theme.borderHover; e.currentTarget.style.background = theme.bgTertiary; } }}
      onMouseLeave={e => { if (onClick && hover) { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.background = theme.bgSecondary; } }}
    >{children}</div>
  );
}

// ─── Modal ───────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, width = 520 }) {
  const { theme } = useTheme();
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: 20 }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: theme.bgSecondary, border: `1px solid ${theme.border}`, borderRadius: 18, padding: 32, width, maxWidth: "95vw", maxHeight: "90vh", overflowY: "auto", boxShadow: theme.shadow }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 20, color: theme.text, fontStyle: "italic" }}>{title}</p>
          <button onClick={onClose} style={{ background: "none", border: "none", color: theme.textMuted, cursor: "pointer", padding: 4 }}><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ children, color = "#C8A97E", style = {} }) {
  return (
    <span style={{
      fontSize: 11, padding: "3px 9px", borderRadius: 20,
      background: color + "22", color, border: `1px solid ${color}44`,
      fontFamily: "'DM Sans', sans-serif", fontWeight: 500, ...style,
    }}>{children}</span>
  );
}

// ─── Avatar ──────────────────────────────────────────────────────────────────
export function Avatar({ initials, color = "#C8A97E", size = 36, style = {} }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: Math.round(size * 0.25),
      background: `linear-gradient(135deg, ${color}22, ${color}44)`,
      border: `1px solid ${color}55`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.3, fontWeight: 600, color, flexShrink: 0,
      fontFamily: "'DM Sans', sans-serif", ...style,
    }}>{initials}</div>
  );
}

// ─── StatusDot ────────────────────────────────────────────────────────────────
export function StatusDot({ status }) {
  const map = {
    scheduled: { color: "#8B9DC3", label: "Scheduled" },
    published:  { color: "#6B8F6E", label: "Published"  },
    draft:      { color: "#555555", label: "Draft"       },
    review:     { color: "#E07B54", label: "In Review"   },
    approved:   { color: "#C8A97E", label: "Approved"    },
  };
  const s = map[status] || map.draft;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: s.color, fontFamily: "'DM Sans', sans-serif" }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, display: "inline-block", flexShrink: 0 }} />
      {s.label}
    </span>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, color, icon }) {
  const { theme } = useTheme();
  return (
    <Card style={{ padding: "18px 22px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</p>
        {icon && <span style={{ fontSize: 18, opacity: 0.6 }}>{icon}</span>}
      </div>
      <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 30, color: color || theme.text, lineHeight: 1, marginBottom: 4 }}>{value}</p>
      {sub && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted }}>{sub}</p>}
    </Card>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────
export function Divider({ style = {} }) {
  const { theme } = useTheme();
  return <div style={{ height: 1, background: theme.border, ...style }} />;
}

// ─── Empty State ─────────────────────────────────────────────────────────────
export function Empty({ icon = "◈", title, subtitle }) {
  const { theme } = useTheme();
  return (
    <div style={{ textAlign: "center", padding: "48px 32px" }}>
      <p style={{ fontSize: 32, marginBottom: 12, opacity: 0.3 }}>{icon}</p>
      <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, color: theme.textMuted, fontStyle: "italic", marginBottom: 6 }}>{title}</p>
      {subtitle && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textMuted }}>{subtitle}</p>}
    </div>
  );
}

// ─── Tab Bar ─────────────────────────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }) {
  const { theme } = useTheme();
  return (
    <div style={{ display: "flex", gap: 4, background: theme.bg, borderRadius: 10, padding: 4, border: `1px solid ${theme.border}` }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer",
          background: active === t.id ? theme.surface : "transparent",
          color: active === t.id ? theme.text : theme.textMuted,
          fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: active === t.id ? 500 : 400,
          transition: "all 0.15s", boxShadow: active === t.id ? theme.shadowSm : "none",
          display: "flex", alignItems: "center", gap: 6,
        }}>{t.icon && <span>{t.icon}</span>}{t.label}</button>
      ))}
    </div>
  );
}

// ─── Loading Skeleton ────────────────────────────────────────────────────────
export function Skeleton({ height = 80, style = {} }) {
  const { theme } = useTheme();
  return <div style={{ height, borderRadius: 10, background: theme.bgTertiary, animation: "pulse 1.5s ease infinite", ...style }} />;
}
