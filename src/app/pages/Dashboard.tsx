import { useState } from "react";
import { useNavigate } from "react-router";
import { usePlanner } from "../contexts/PlannerContext";

const THEMES = [
  { id: "rain",    name: "Gentle Rain", sub: "Water & weather",   bg: "#E3F2FD", border: "#90CAF9",
    svg: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="9" r="5" fill="#2196F3" opacity=".3"/><circle cx="14" cy="9" r="3.5" fill="#2196F3" opacity=".5"/><path d="M6 17Q14 14.5 22 17" stroke="#2196F3" strokeWidth="1.6" fill="none" strokeLinecap="round"/><line x1="10" y1="21" x2="9" y2="25" stroke="#64B5F6" strokeWidth="1.5" strokeLinecap="round"/><line x1="14" y1="22" x2="13" y2="26" stroke="#64B5F6" strokeWidth="1.5" strokeLinecap="round"/><line x1="18" y1="21" x2="17" y2="25" stroke="#64B5F6" strokeWidth="1.5" strokeLinecap="round"/></svg> },
  { id: "sun",     name: "Sunny Day",   sub: "Light & warmth",    bg: "#FFF8E1", border: "#FFD54F",
    svg: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="5.5" fill="#FFC107"/><line x1="14" y1="4" x2="14" y2="7.5" stroke="#FF8F00" strokeWidth="2" strokeLinecap="round"/><line x1="14" y1="20.5" x2="14" y2="24" stroke="#FF8F00" strokeWidth="2" strokeLinecap="round"/><line x1="4" y1="14" x2="7.5" y2="14" stroke="#FF8F00" strokeWidth="2" strokeLinecap="round"/><line x1="20.5" y1="14" x2="24" y2="14" stroke="#FF8F00" strokeWidth="2" strokeLinecap="round"/></svg> },
  { id: "farm",    name: "Farm",        sub: "Animals & nature",  bg: "#F1F8E9", border: "#AED581",
    svg: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M4 24L14 8L24 24H4Z" stroke="#558B2F" strokeWidth="1.8" fill="none" strokeLinejoin="round"/><rect x="10" y="16" width="8" height="8" rx="1.5" stroke="#558B2F" strokeWidth="1.5" fill="none"/><ellipse cx="22" cy="19" rx="4" ry="3" stroke="#7CB342" strokeWidth="1.4" fill="none"/><circle cx="22" cy="16" r="2.2" stroke="#7CB342" strokeWidth="1.4" fill="none"/></svg> },
  { id: "ocean",   name: "Ocean",       sub: "Water & movement",  bg: "#E0F7FA", border: "#80DEEA",
    svg: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M2 12Q7.5 9 13 12Q18.5 15 24 12Q27 10 27 12" stroke="#0097A7" strokeWidth="1.8" fill="none" strokeLinecap="round"/><path d="M2 17Q7.5 14 13 17Q18.5 20 24 17Q27 15 27 17" stroke="#26C6DA" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg> },
  { id: "stars",   name: "Night Sky",   sub: "Stars & wonder",    bg: "#EDE7F6", border: "#CE93D8",
    svg: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 3L16.2 10H23.5L17.8 14L20 21L14 17.5L8 21L10.2 14L4.5 10H11.8L14 3Z" fill="#7B1FA2" opacity=".7"/><circle cx="5" cy="6" r="1.3" fill="#CE93D8" opacity=".8"/><circle cx="23" cy="8" r="1" fill="#CE93D8" opacity=".8"/></svg> },
  { id: "animals", name: "Animals",     sub: "Creatures & play",  bg: "#FBE9E7", border: "#FFAB91",
    svg: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="7" fill="#FF7043" opacity=".3"/><circle cx="10" cy="11" r="2" fill="#FF7043"/><circle cx="18" cy="11" r="2" fill="#FF7043"/><path d="M10 17Q14 21 18 17" stroke="#FF7043" strokeWidth="1.6" fill="none" strokeLinecap="round"/><ellipse cx="8" cy="8" rx="2.5" ry="3.5" stroke="#FF7043" strokeWidth="1.3" fill="none"/><ellipse cx="20" cy="8" rx="2.5" ry="3.5" stroke="#FF7043" strokeWidth="1.3" fill="none"/></svg> },
];

const BUBBLES = [
  { w:110,h:110,bg:"#E0F7FA",top:-35,right:-20 },   { w:75,h:75,bg:"#F3E5F5",top:20,right:65 },
  { w:50,h:50,bg:"#FFF9C4",top:-10,right:115 },      { w:90,h:90,bg:"#F1F8E9",bottom:-20,right:10 },
  { w:58,h:58,bg:"#FBE9E7",bottom:10,right:82 },     { w:34,h:34,bg:"#E8F5E9",top:95,right:-8 },
  { w:44,h:44,bg:"#E3F2FD",bottom:50,left:8 },       { w:24,h:24,bg:"#FCE4EC",top:55,left:4 },
  { w:52,h:52,bg:"#FFF3E0",top:145,right:42 },       { w:20,h:20,bg:"#E8EAF6",top:220,right:128 },
  { w:30,h:30,bg:"#E0F2F1",top:195,left:28 },        { w:18,h:18,bg:"#FFF8E1",top:46,right:184 },
];

const PLAN_ITEMS = [
  { border: "#FFE0B2", bg: "#FFF3E0",
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="7.5" stroke="#FF6B35" strokeWidth="1.8" fill="none"/><circle cx="11" cy="11" r="3" fill="#FF6B35"/><line x1="11" y1="3.5" x2="11" y2="6" stroke="#FF6B35" strokeWidth="1.5" strokeLinecap="round"/><line x1="11" y1="16" x2="11" y2="18.5" stroke="#FF6B35" strokeWidth="1.5" strokeLinecap="round"/><line x1="3.5" y1="11" x2="6" y2="11" stroke="#FF6B35" strokeWidth="1.5" strokeLinecap="round"/><line x1="16" y1="11" x2="18.5" y2="11" stroke="#FF6B35" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    title: "Circle time · all 9 fundamentals", sub: "Greeting, weather, days, letter, colour, shape, counting & more" },
  { border: "#B2DFDB", bg: "#E0F7F0",
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="4" width="16" height="14" rx="3" stroke="#26A65B" strokeWidth="1.8" fill="none"/><line x1="7" y1="9" x2="15" y2="9" stroke="#26A65B" strokeWidth="1.5" strokeLinecap="round"/><line x1="7" y1="13" x2="12" y2="13" stroke="#26A65B" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    title: "5-day activity plan", sub: "Mon–Fri, step-by-step, materials included" },
  { border: "#FFF176", bg: "#FFF9C4",
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 2L13 8H19.5L14.5 11.5L16.5 18L11 14.5L5.5 18L7.5 11.5L2.5 8H9L11 2Z" fill="#E8A820" opacity=".95"/></svg>,
    title: "Weekly objectives", sub: "6 developmental areas · progress tracking · aligned to US standards",
    tags: [{ l: "Preschool readiness", bg: "#FFF9C4", color: "#806000", border: "#E8A820" }, { l: "Kindergarten readiness", bg: "#FFF3CD", color: "#7A5800", border: "#FFD740" }] },
  { border: "#D1C4E9", bg: "#EDE7F6",
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="5" width="16" height="12" rx="2.5" stroke="#8E44AD" strokeWidth="1.8" fill="none"/><path d="M3 9l8 5.5 8-5.5" stroke="#8E44AD" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>,
    title: "Parent newsletter", sub: "Plain language update for families — ready to copy and send" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { currentPlanId } = usePlanner();
  const [selTheme, setSelTheme] = useState("rain");
  const [customTheme, setCustomTheme] = useState("");
  const [selPlan, setSelPlan] = useState<"m" | "y">("y");

  const handleGetStarted = () => {
    if (currentPlanId) navigate(`/week/${currentPlanId}`);
  };

  return (
    <div style={{ background: "#FFF8F0", fontFamily: "'Inter', sans-serif", minHeight: "100vh" }}>
      <style>{`
        .en-nav-inner { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; height: 100%; padding: 0 24px; }
        .en-hero-inner { max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }
        .en-hero-grid { display: flex; flex-direction: column; gap: 24px; }
        .en-form-inner { max-width: 1100px; margin: 0 auto; padding: 32px 24px 48px; display: flex; flex-direction: column; gap: 28px; }
        .en-form-row { display: flex; flex-direction: column; gap: 28px; }
        .en-form-col { flex: 1; }
        .en-theme-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 9px; margin-bottom: 12px; }
        .en-plan-items { display: flex; flex-direction: column; gap: 9px; }
        .en-sub-plans { display: flex; flex-direction: column; gap: 10px; }
        .en-cta-wrap { max-width: 1100px; margin: 0 auto; padding: 0 24px 48px; }
        .en-cta-inner { display: flex; flex-direction: column; gap: 12px; }
        .en-nav-badges { display: flex; align-items: center; gap: 6px; }
        .en-badge-age { background: #FFF3E0; color: #C05800; font-size: 10px; font-weight: 800; padding: 7px 14px; border-radius: 10px; letter-spacing: 0.03em; text-transform: uppercase; border: 1.5px solid #FFD0A0; }
        .en-badge-edu { background: #26A65B; color: #fff; font-size: 10px; font-weight: 800; padding: 7px 14px; border-radius: 10px; letter-spacing: 0.03em; text-transform: uppercase; }

        @media (min-width: 768px) {
          .en-hero-grid { flex-direction: row; align-items: flex-start; gap: 40px; }
          .en-hero-left { flex: 1; }
          .en-hero-right { width: 340px; flex-shrink: 0; }
          .en-form-row { flex-direction: row; align-items: flex-start; }
          .en-sub-plans { flex-direction: row; }
          .en-sub-plans > * { flex: 1; }
          .en-cta-inner { flex-direction: row; align-items: center; gap: 20px; }
          .en-cta-btn-wrap { flex: 1; max-width: 420px; }
          .en-cta-note { text-align: left !important; }
          .en-theme-grid { grid-template-columns: repeat(3, 1fr); }
          .en-hero-inner { padding: 48px 24px 44px; }
          .en-badge-age { display: flex; }
        }

        @media (max-width: 767px) {
          .en-hero-inner { padding: 36px 20px 32px; }
          .en-form-inner { padding: 24px 20px 40px; }
          .en-cta-wrap { padding: 0 20px 40px; }
          .en-badge-age { display: none; }
        }

        @media (min-width: 1024px) {
          .en-hero-left h1 { font-size: 48px !important; }
          .en-form-col:first-child { flex: 1.1; }
        }
      `}</style>

      {/* Nav */}
      <nav style={{ background: "#fff", borderBottom: "2px solid #F0E8E0", position: "sticky", top: 0, zIndex: 100, height: 62 }}>
        <div className="en-nav-inner">
          <div style={{ fontSize: 20, fontWeight: 900, color: "#2D2416", letterSpacing: "-0.4px" }}>
            Early <span style={{ color: "#26A65B" }}>Nurturer</span>
          </div>
          <div className="en-nav-badges">
            <div className="en-badge-age">Infants &amp; toddlers</div>
            <div className="en-badge-edu">For educators</div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background: "#fff", borderBottom: "2px solid #F0E8E0", position: "relative", overflow: "hidden" }}>
        {BUBBLES.map((b, i) => (
          <div key={i} style={{ position: "absolute", borderRadius: "50%", pointerEvents: "none", width: b.w, height: b.h, background: b.bg, top: (b as any).top, bottom: (b as any).bottom, right: (b as any).right, left: (b as any).left }} />
        ))}
        <div className="en-hero-inner">
          <div className="en-hero-grid">
            {/* Left: headline + stats */}
            <div className="en-hero-left">
              <div style={{ fontSize: 11, fontWeight: 800, color: "#26A65B", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 14, display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ width: 22, height: 3, background: "#26A65B", borderRadius: 3 }} />
                Curriculum planner for early educators
              </div>
              <h1 style={{ fontSize: 36, fontWeight: 900, color: "#1A1A14", lineHeight: 1.08, letterSpacing: "-0.9px", marginBottom: 20 }}>
                Your week's plan,<br />done in seconds.
              </h1>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 22 }}>
                {[{ n:"6", c:"#FF6B35", l:"Developmental\nareas" }, { n:"52", c:"#2E86DE", l:"Week year-long\nplan" }, { n:"5", c:"#8E44AD", l:"US\nstandards" }].map(s => (
                  <div key={s.n} style={{ background: "#FFF8F0", border: "2px solid #F0E8E0", borderRadius: 16, padding: "14px 8px", textAlign: "center" }}>
                    <div style={{ fontSize: 28, fontWeight: 900, lineHeight: 1, marginBottom: 4, color: s.c }}>{s.n}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#A09080", lineHeight: 1.35, whiteSpace: "pre-line" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right: promise card */}
            <div className="en-hero-right">
              <div style={{ background: "#F0FBF4", border: "2px solid #B8E4C8", borderRadius: 18, padding: "20px 20px 18px" }}>
                <div style={{ fontSize: 15, fontWeight: 900, color: "#1A5A30", marginBottom: 7, letterSpacing: "-0.2px" }}>Building toward preschool &amp; kindergarten</div>
                <div style={{ fontSize: 13, color: "#4A7A58", lineHeight: 1.65, fontWeight: 500, marginBottom: 14 }}>
                  Week by week across a full <strong style={{ color: "#1A7A40", fontWeight: 700 }}>52-week year</strong> — children arrive at school truly ready. Aligned to:
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {[{ l:"Head Start", d:"#6AB0F0" }, { l:"NAEYC", d:"#FF8A65" }, { l:"Common Core Pre-K", d:"#81C784" }, { l:"DRDP", d:"#CE93D8" }, { l:"ESSA", d:"#FFD54F" }].map(p => (
                    <div key={p.l} style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", border: "1.5px solid #C8E4D0", borderRadius: 20, padding: "5px 12px" }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.d, flexShrink: 0 }} />
                      <span style={{ fontSize: 11, fontWeight: 700, color: "#2A5A38" }}>{p.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="en-form-inner">

        {/* Row: Step 1 (theme) + What's included */}
        <div className="en-form-row">

          {/* Step 1 — Theme picker */}
          <div className="en-form-col">
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#26A65B", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5 }}>Step 1 of 2</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#2D2416", letterSpacing: "-0.5px" }}>Pick a theme</div>
              <div style={{ fontSize: 13, color: "#8A7A6A", marginTop: 4, lineHeight: 1.5, fontWeight: 500 }}>Activities, circle time &amp; newsletter all connect to this theme.</div>
            </div>
            <div style={{ background: "#fff", border: "2px solid #F0E8E0", borderRadius: 20, padding: 16 }}>
              <div className="en-theme-grid">
                {THEMES.map(t => {
                  const on = !customTheme && selTheme === t.id;
                  return (
                    <div key={t.id} onClick={() => { setSelTheme(t.id); setCustomTheme(""); }}
                      style={{ borderRadius: 14, padding: "14px 6px 11px", cursor: "pointer", border: `3px solid ${on ? t.border : "transparent"}`, textAlign: "center", background: t.bg, transition: "all .12s", position: "relative" }}>
                      {on && <div style={{ position: "absolute", top: 6, right: 7, width: 18, height: 18, borderRadius: "50%", background: "#26A65B", color: "#fff", fontSize: 10, fontWeight: 900, lineHeight: "18px", textAlign: "center" }}>✓</div>}
                      <div style={{ width: 48, height: 48, borderRadius: 12, margin: "0 auto 8px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.7)" }}>{t.svg}</div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: "#2D2416" }}>{t.name}</div>
                      <div style={{ fontSize: 10, color: "#A09080", marginTop: 2, fontWeight: 500 }}>{t.sub}</div>
                    </div>
                  );
                })}
              </div>
              <div style={{ height: 2, background: "#F0E8E0", borderRadius: 2, marginBottom: 12 }} />
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="#C0B0A0" strokeWidth="1.5" fill="none"/><line x1="10.2" y1="10.2" x2="14" y2="14" stroke="#C0B0A0" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </div>
                <input
                  value={customTheme}
                  onChange={e => { setCustomTheme(e.target.value); if (e.target.value) setSelTheme(""); }}
                  placeholder="Type your own theme — e.g. Butterflies, Winter, Space…"
                  style={{ width: "100%", border: "2px solid #F0E8E0", borderRadius: 12, padding: "13px 16px 13px 42px", fontSize: 14, fontWeight: 500, color: "#2D2416", background: "#FFF8F0", fontFamily: "inherit", outline: "none" }}
                />
              </div>
            </div>
          </div>

          {/* What's included */}
          <div className="en-form-col">
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#26A65B", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5 }}>Your plan</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#2D2416", letterSpacing: "-0.5px" }}>What's included</div>
              <div style={{ fontSize: 13, color: "#8A7A6A", marginTop: 4, lineHeight: 1.5, fontWeight: 500 }}>Every generated plan has these 4 sections — ready to use immediately.</div>
            </div>
            <div className="en-plan-items">
              {PLAN_ITEMS.map((item, i) => (
                <div key={i} style={{ background: "#fff", border: `2px solid ${item.border}`, borderRadius: 16, padding: 16, display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 13, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: item.bg }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 900, color: "#2D2416", marginBottom: 4, letterSpacing: "-0.2px" }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: "#8A7A6A", lineHeight: 1.6, fontWeight: 500 }}>{item.sub}</div>
                    {item.tags && (
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 7 }}>
                        {item.tags.map(tag => (
                          <span key={tag.l} style={{ fontSize: 11, fontWeight: 800, padding: "4px 11px", borderRadius: 20, background: tag.bg, color: tag.color, border: `1.5px solid ${tag.border}` }}>{tag.l}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step 2 — Choose plan */}
        <div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#26A65B", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5 }}>Step 2 of 2</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#2D2416", letterSpacing: "-0.5px" }}>Choose your plan</div>
            <div style={{ fontSize: 13, color: "#8A7A6A", marginTop: 4, lineHeight: 1.5, fontWeight: 500 }}>Start generating your full year of curriculum today.</div>
          </div>
          <div style={{ background: "#fff", border: "2px solid #F0E8E0", borderRadius: 20, overflow: "hidden" }}>
            <div style={{ background: "#26A65B", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: 14, fontWeight: 900, color: "#fff" }}>Early Nurturer subscription</div>
              <div style={{ background: "rgba(255,255,255,.22)", color: "#fff", fontSize: 10, fontWeight: 800, padding: "4px 12px", borderRadius: 20 }}>Cancel anytime</div>
            </div>
            <div style={{ padding: 16 }}>
              <div className="en-sub-plans">
                {[
                  { id: "m" as const, name: "Monthly", desc: "Full access · 52-week curriculum · all standards", amount: "$12", period: "per month", save: null },
                  { id: "y" as const, name: "Annual",  desc: "Full access · 52-week curriculum · all standards", amount: "$8",  period: "per month", save: "Save 35%" },
                ].map(p => {
                  const on = selPlan === p.id;
                  return (
                    <div key={p.id} onClick={() => setSelPlan(p.id)}
                      style={{ border: `2px solid ${on ? "#26A65B" : "#F0E8E0"}`, borderRadius: 14, padding: "16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, background: on ? "#F0FBF4" : "#fff", transition: "all .13s" }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2.5px solid ${on ? "#26A65B" : "#D0C8C0"}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: on ? "#26A65B" : "transparent" }}>
                        {on && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff" }} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: "#2D2416", marginBottom: 2 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "#8A7A6A", fontWeight: 500 }}>{p.desc}</div>
                        {p.save && <span style={{ fontSize: 10, fontWeight: 800, background: "#FFF9C4", color: "#806000", padding: "2px 9px", borderRadius: 20, marginTop: 4, display: "inline-block" }}>{p.save}</span>}
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div style={{ fontSize: 22, fontWeight: 900, color: "#26A65B", lineHeight: 1 }}>{p.amount}</div>
                        <div style={{ fontSize: 10, color: "#A09080", fontWeight: 500 }}>{p.period}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="en-cta-inner">
          <div className="en-cta-btn-wrap" style={{ width: "100%" }}>
            <button
              onClick={handleGetStarted}
              style={{ width: "100%", padding: "18px 24px", fontSize: 18, fontWeight: 900, border: "none", borderBottom: "4px solid #1A7A40", borderRadius: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontFamily: "inherit", letterSpacing: "-0.3px", background: "#26A65B", color: "#fff" }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 2L13.5 8.5H20.5L15 12L17.5 19L11 15L4.5 19L7 12L1.5 8.5H8.5L11 2Z" fill="white" opacity=".95"/></svg>
              Get started
            </button>
          </div>
          <div className="en-cta-note" style={{ fontSize: 12, color: "#A09080", fontWeight: 500, lineHeight: 1.6, textAlign: "center" }}>
            7-day free trial · Cancel anytime · Billed securely via Stripe
          </div>
        </div>

      </div>
    </div>
  );
}
