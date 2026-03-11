'use client'
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { useClaude } from "../../hooks/useClaude";
import { Card, Avatar, Badge, Btn, Input, Select, Label, Skeleton, Modal } from "../ui";
import { PLATFORMS, CONTENT_TYPES } from "../../data/store";
import { Copy, Check, CalendarPlus, Sparkles, RefreshCw } from "lucide-react";

function ContentVariation({ text, index, clientColor, onSchedule }) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 12, padding: "16px 18px", transition: "border 0.15s" }}
      onMouseEnter={e => e.currentTarget.style.borderColor = clientColor + "44"}
      onMouseLeave={e => e.currentTarget.style.borderColor = theme.border}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Variation {index + 1}</span>
        <div style={{ display: "flex", gap: 6 }}>
          <Btn variant="ghost" size="sm" onClick={copy}>
            {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
          </Btn>
          <Btn variant="success" size="sm" onClick={() => onSchedule(text)}>
            <CalendarPlus size={12} /> Schedule
          </Btn>
        </div>
      </div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textSecondary, lineHeight: 1.7 }}>{text}</p>
      <div style={{ marginTop: 10, display: "flex", justifyContent: "flex-end" }}>
        <span style={{ fontSize: 11, color: theme.textMuted, fontFamily: "'DM Sans', sans-serif" }}>{text.length} chars</span>
      </div>
    </div>
  );
}

export default function ContentStudioView() {
  const { theme } = useTheme();
  const { clients, posts, addPost } = useApp();
  const { generate, loading } = useClaude();

  const [selectedClient, setSelectedClient] = useState(clients[0]);
  const [platform, setPlatform] = useState("instagram");
  const [contentType, setContentType] = useState("Feed Post");
  const [brief, setBrief] = useState("");
  const [tone, setTone] = useState("on-brand");
  const [variations, setVariations] = useState([]);
  const [scheduleText, setScheduleText] = useState(null);
  const [scheduleDate, setScheduleDate] = useState(new Date().toISOString().slice(0,10));
  const [scheduleTime, setScheduleTime] = useState("10:00");

  const handleGenerate = async () => {
    if (!brief.trim()) return;
    setVariations([]);
    const sys = `You are a world-class social media copywriter at Avorria, a premium social marketing agency.

Client: ${selectedClient.name}
Industry: ${selectedClient.industry}
Platform: ${PLATFORMS[platform].label}
Content Type: ${contentType}
Tone modifier: ${tone}
Brand Voice: ${selectedClient.brandVoice}

Rules:
- Match the brand voice exactly
- Platform character limits: Instagram 2200, Facebook 63206, LinkedIn 3000
- Return ONLY the post copy, no explanations
- For Instagram/Facebook: include 3-5 relevant hashtags at the end
- For LinkedIn: professional tone, no hashtag overload`;

    const prompt = `Write 3 distinct variations of a ${contentType} for ${PLATFORMS[platform].label}.

Brief: ${brief}

Format exactly as:
VARIATION 1:
[post copy]

VARIATION 2:
[post copy]

VARIATION 3:
[post copy]`;

    const result = await generate(prompt, sys, 1500);
    if (result) {
      const parts = result.split(/VARIATION \d+:/g).filter(v => v.trim());
      setVariations(parts.map(v => v.trim()));
    }
  };

  const handleSchedule = (content) => {
    addPost({
      clientId: selectedClient.id,
      platform,
      date: scheduleDate,
      time: scheduleTime,
      content,
      status: "scheduled",
      type: contentType,
      assignedTo: null,
    });
    setScheduleText(null);
    setBrief("");
    setVariations([]);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", height: "calc(100vh - 0px)", animation: "fadeUp 0.35s ease" }}>
      {/* Left Panel */}
      <div style={{ borderRight: `1px solid ${theme.border}`, padding: "32px 28px", overflowY: "auto", background: theme.bgSecondary }}>
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 24, color: theme.text, fontStyle: "italic", marginBottom: 4 }}>Content Studio</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textMuted, marginBottom: 28 }}>Brief Claude — get content in seconds.</p>

        {/* Client */}
        <div style={{ marginBottom: 20 }}>
          <Label>Client</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {clients.map(c => (
              <div key={c.id} onClick={() => { setSelectedClient(c); setPlatform(c.platforms[0]); }} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "9px 12px",
                borderRadius: 9, border: `1px solid ${selectedClient.id === c.id ? c.color+"55" : theme.border}`,
                background: selectedClient.id === c.id ? c.color+"0D" : "transparent",
                cursor: "pointer", transition: "all 0.12s",
              }}>
                <Avatar initials={c.avatar} color={c.color} size={26} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: selectedClient.id === c.id ? theme.text : theme.textSecondary }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform */}
        <div style={{ marginBottom: 20 }}>
          <Label>Platform</Label>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {selectedClient.platforms.map(p => (
              <button key={p} onClick={() => setPlatform(p)} style={{
                padding: "6px 14px", borderRadius: 8,
                border: `1px solid ${platform === p ? PLATFORMS[p].color+"88" : theme.border}`,
                background: platform === p ? PLATFORMS[p].color+"22" : "transparent",
                color: platform === p ? PLATFORMS[p].color : theme.textMuted,
                fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: "pointer", transition: "all 0.12s",
              }}>{PLATFORMS[p].icon} {PLATFORMS[p].label}</button>
            ))}
          </div>
        </div>

        {/* Content Type */}
        <div style={{ marginBottom: 20 }}>
          <Label>Content Type</Label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {CONTENT_TYPES.map(ct => (
              <button key={ct} onClick={() => setContentType(ct)} style={{
                padding: "5px 12px", borderRadius: 7,
                border: `1px solid ${contentType === ct ? "var(--accent)88" : theme.border}`,
                background: contentType === ct ? "var(--accent)22" : "transparent",
                color: contentType === ct ? "var(--accent)" : theme.textMuted,
                fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: "pointer", transition: "all 0.12s",
              }}>{ct}</button>
            ))}
          </div>
        </div>

        {/* Tone */}
        <div style={{ marginBottom: 20 }}>
          <Select label="Tone Modifier" value={tone} onChange={setTone} options={[
            { value: "on-brand", label: "On Brand (default)" },
            { value: "more casual and playful", label: "More Casual" },
            { value: "more professional and formal", label: "More Formal" },
            { value: "urgent and action-driven", label: "Urgent / CTA" },
            { value: "storytelling and narrative", label: "Storytelling" },
            { value: "educational and informative", label: "Educational" },
          ]} />
        </div>

        {/* Brief */}
        <div style={{ marginBottom: 20 }}>
          <Input label="Content Brief" value={brief} onChange={setBrief}
            placeholder={`e.g. "New summer collection launch. Key message: effortless style. CTA: shop now. Mention 20% launch discount."`}
            multiline rows={5} />
        </div>

        {/* Brand Voice Preview */}
        <div style={{ background: "var(--accent)08", border: "1px solid var(--accent)22", borderRadius: 10, padding: "12px 14px", marginBottom: 20 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Brand Voice · {selectedClient.name}</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: theme.textMuted, lineHeight: 1.5, fontStyle: "italic" }}>{selectedClient.brandVoice.slice(0, 140)}…</p>
        </div>

        <Btn onClick={handleGenerate} disabled={loading || !brief.trim()} fullWidth size="lg">
          {loading ? <><RefreshCw size={14} style={{ animation: "spin 1s linear infinite" }} /> Generating…</> : <><Sparkles size={14} /> Generate with Claude</>}
        </Btn>
      </div>

      {/* Right Panel */}
      <div style={{ padding: "32px 36px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {variations.length > 0 ? `${variations.length} Variations Generated` : "Output"}
          </p>
          {variations.length > 0 && (
            <Btn variant="ghost" size="sm" onClick={handleGenerate} disabled={loading}>
              <RefreshCw size={12} /> Regenerate
            </Btn>
          )}
        </div>

        {loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[1,2,3].map(i => <Skeleton key={i} height={160} />)}
          </div>
        )}

        {!loading && variations.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {variations.map((v, i) => (
              <ContentVariation key={i} text={v} index={i} clientColor={selectedClient.color} onSchedule={t => setScheduleText(t)} />
            ))}

            {/* Schedule drawer */}
            {scheduleText && (
              <div style={{ background: theme.bgSecondary, border: `1px solid var(--accent)44`, borderRadius: 14, padding: "20px 24px" }}>
                <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 16, color: theme.text, fontStyle: "italic", marginBottom: 16 }}>Schedule this post</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                  <Input label="Date" type="date" value={scheduleDate} onChange={setScheduleDate} />
                  <Input label="Time" type="time" value={scheduleTime} onChange={setScheduleTime} />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn variant="ghost" size="sm" onClick={() => setScheduleText(null)}>Cancel</Btn>
                  <Btn size="sm" onClick={() => handleSchedule(scheduleText)}>Confirm Schedule</Btn>
                </div>
              </div>
            )}
          </div>
        )}

        {!loading && variations.length === 0 && (
          <div style={{ border: `1px dashed ${theme.border}`, borderRadius: 16, padding: "60px 40px", textAlign: "center" }}>
            <p style={{ fontSize: 36, marginBottom: 16 }}>✦</p>
            <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22, color: theme.textMuted, fontStyle: "italic", marginBottom: 8 }}>Your content will appear here</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: theme.textMuted }}>Fill in the brief and hit Generate to create AI-powered content in your client's brand voice.</p>
          </div>
        )}
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
