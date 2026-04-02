import { useState, useRef, useEffect, useCallback } from "react";
import { WeekPlan } from "../../utils/mockData";

interface CircleTimeTabProps {
  week: WeekPlan;
  planId?: string;
}

type AgeMode = "inf" | "tod" | "mix";

// ── SVG Icons (30×30) ──────────────────────────────────────────────────────
const IcGreet = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="13" fill="#FFE4C0"/><circle cx="15" cy="10" r="4" fill="#F5C9A0"/><path d="M7.5 25.5c0-4 3.2-6.5 7.5-6.5s7.5 2.5 7.5 6.5" stroke="#E8A070" strokeWidth="1.5" fill="none" strokeLinecap="round"/><path d="M12 21 Q15 24 18 21" stroke="#E8A070" strokeWidth="1.3" fill="none" strokeLinecap="round"/><rect x="6.5" y="10" width="5.5" height="2.8" rx="1.4" fill="#F5C9A0" transform="rotate(-25 6.5 10)"/><rect x="18" y="9.5" width="5.5" height="2.8" rx="1.4" fill="#F5C9A0" transform="rotate(25 18 9.5)"/></svg>;
const IcWeather = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><ellipse cx="15" cy="12" rx="8.5" ry="5.5" fill="#A8C8E8"/><ellipse cx="19.5" cy="10.5" rx="6.5" ry="4.5" fill="#A8C8E8"/><ellipse cx="11" cy="11" rx="5.5" ry="4" fill="#A8C8E8"/><ellipse cx="10" cy="20" rx="1.5" ry="2.5" fill="#5A9EC8"/><ellipse cx="15" cy="21.5" rx="1.5" ry="2.5" fill="#5A9EC8"/><ellipse cx="20" cy="20" rx="1.5" ry="2.5" fill="#5A9EC8"/></svg>;
const IcDay = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="3" y="6" width="24" height="20" rx="5" fill="#D0F0D8"/><rect x="3" y="6" width="24" height="9" rx="5" fill="#26A65B"/><rect x="3" y="11" width="24" height="4" fill="#26A65B"/><rect x="8" y="3" width="3" height="5.5" rx="1.5" fill="#1A7A40"/><rect x="19" y="3" width="3" height="5.5" rx="1.5" fill="#1A7A40"/><rect x="6.5" y="18.5" width="7.5" height="5.5" rx="2.5" fill="#26A65B"/><text x="8" y="23.5" fontSize="3.8" fontWeight="900" fill="#fff" fontFamily="Inter,sans-serif">MON</text></svg>;
const IcMonth = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="3" y="5" width="24" height="21" rx="5" fill="#DDD0F4"/><rect x="3" y="5" width="24" height="9" rx="5" fill="#8E44AD"/><rect x="3" y="10" width="24" height="4" fill="#8E44AD"/><text x="9" y="10.5" fontSize="3.5" fontWeight="900" fill="#fff" fontFamily="Inter,sans-serif">APRIL</text><text x="6" y="24" fontSize="12" fontWeight="900" fill="#8E44AD" fontFamily="Inter,sans-serif">8</text></svg>;
const IcColour = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="2" y="4" width="26" height="15" rx="5" fill="#2E86DE"/><rect x="2" y="23" width="26" height="6" rx="3" fill="#D0E8F8"/><text x="9" y="27.5" fontSize="5" fontWeight="800" fill="#1A5A8A" fontFamily="Inter,sans-serif">BLUE</text><path d="M15 6.5C15 6.5 20.5 13 20.5 15.5C20.5 18.5 18 20 15 20C12 20 9.5 18.5 9.5 15.5C9.5 13 15 6.5 15 6.5Z" fill="rgba(255,255,255,.27)"/></svg>;
const IcShape = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="9.5" fill="none" stroke="#2E86DE" strokeWidth="2.8"/><circle cx="15" cy="15" r="5.5" fill="#90C8E8" opacity=".25"/><text x="8.5" y="18.5" fontSize="6" fontWeight="900" fill="#1A5A8A" fontFamily="Inter,sans-serif">circle</text></svg>;
const IcCount = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><ellipse cx="5" cy="18.5" rx="2.5" ry="4" fill="#5A9EC8"/><ellipse cx="11" cy="16.5" rx="2.5" ry="4" fill="#5A9EC8"/><ellipse cx="17" cy="18.5" rx="2.5" ry="4" fill="#5A9EC8"/><ellipse cx="23" cy="16.5" rx="2.5" ry="4" fill="#5A9EC8"/><text x="2.5" y="27" fontSize="3.8" fontWeight="800" fill="#1A5A8A" fontFamily="Inter,sans-serif">1   2   3   4   5</text></svg>;
const IcBye = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="10" cy="11" r="4" fill="#F5C9A0"/><ellipse cx="10" cy="7.5" rx="3.2" ry="2" fill="#5A3820"/><rect x="6.5" y="14" width="7" height="8" rx="3.5" fill="#26A65B" opacity=".8"/><rect x="2.5" y="12" width="5.5" height="3" rx="1.5" fill="#F5C9A0" transform="rotate(-22 2.5 12)"/><circle cx="21" cy="11" r="4" fill="#F5D8B8"/><ellipse cx="21" cy="7.5" rx="3.2" ry="2" fill="#8A5A30"/><rect x="17.5" y="14" width="7" height="8" rx="3.5" fill="#FF6B35" opacity=".75"/><rect x="22" y="11" width="5.5" height="3" rx="1.5" fill="#F5D8B8" transform="rotate(22 22 11)"/></svg>;
const IcYoga = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="13" fill="#C8E4F8"/><circle cx="15" cy="8" r="3" fill="#F5C9A0"/><rect x="12.5" y="10.5" width="5" height="8.5" rx="2.5" fill="#F5C9A0"/><rect x="4" y="11.5" width="9" height="3" rx="1.5" fill="#F5C9A0" transform="rotate(-20 4 11.5)"/><rect x="17" y="10.5" width="9" height="3" rx="1.5" fill="#F5C9A0" transform="rotate(20 17 10.5)"/><rect x="12.5" y="18" width="4" height="8" rx="2" fill="#F5C9A0"/></svg>;
const IcMusic = () => <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="13" fill="#DDD0F4"/><rect x="12.5" y="7" width="2" height="11.5" rx="1" fill="#8E44AD"/><ellipse cx="10.5" cy="18.5" rx="3" ry="2.3" fill="#8E44AD"/><rect x="14.5" y="7" width="6" height="1.7" rx=".85" fill="#8E44AD"/><rect x="19.5" y="8.5" width="2" height="9.5" rx="1" fill="#8E44AD" opacity=".75"/><ellipse cx="17.5" cy="18" rx="2.5" ry="2" fill="#8E44AD" opacity=".75"/></svg>;

const IcClock = () => <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4" stroke="#A09080" strokeWidth="1.2" fill="none"/><path d="M5 3V5.5L6.5 6.5" stroke="#A09080" strokeWidth="1.1" strokeLinecap="round"/></svg>;
const IcChevron = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3L9 7L5 11" stroke="#2E86DE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcCheck = ({ done }: { done: boolean }) => (
  <div style={{ width: 21, height: 21, borderRadius: "50%", border: `2px solid ${done ? "#26A65B" : "#E0D8D0"}`, background: done ? "#26A65B" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .15s" }}>
    {done && <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5L4.5 8L9 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
  </div>
);

// ── Sheet content builder ─────────────────────────────────────────────────
function SheetContent({ id, letter, color, shape, countTo, onClose }: {
  id: string; letter: string; color: string; shape: string; countTo: number; onClose: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  const startRain = useCallback(() => {
    setTimeout(() => {
      const c = canvasRef.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      c.width = c.parentElement?.offsetWidth ?? 400;
      c.height = c.parentElement?.offsetHeight ?? 200;
      const drops = Array.from({ length: 55 }, () => ({
        x: Math.random() * c.width, y: Math.random() * c.height,
        len: Math.random() * 13 + 5, speed: Math.random() * 3 + 2,
        op: Math.random() * 0.38 + 0.14, w: Math.random() * 1.2 + 0.5,
      }));
      function draw() {
        if (!ctx || !c) return;
        ctx.fillStyle = "#1C3D5C";
        ctx.fillRect(0, 0, c.width, c.height);
        drops.forEach(d => {
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 1, d.y + d.len);
          ctx.strokeStyle = `rgba(155,200,255,${d.op})`; ctx.lineWidth = d.w; ctx.lineCap = "round"; ctx.stroke();
          d.y += d.speed;
          if (d.y > c.height + 10) { d.y = -d.len; d.x = Math.random() * c.width; }
        });
        animRef.current = requestAnimationFrame(draw);
      }
      draw();
    }, 80);
  }, []);

  useEffect(() => {
    if (id === "weather") startRain();
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [id, startRain]);

  const s: Record<string, { kicker: string; title: string; sub: string; color: string; type: string; lines?: string[]; steps?: string[]; tip?: string; poses?: { ic: string; name: string; sub: string }[] }> = {
    greet: { type: "song", kicker: "Greeting song", title: "Good Morning, Friends!", sub: "Sing as children settle in", color: "#FF6B35",
      lines: ["Good morning, good morning,", "Good morning to you!", "Good morning, good morning,", "We're so glad you're here!"],
      tip: "Point to each child as you sing. Clap on the beat. Infants love slow, warm eye contact." },
    day: { type: "chant", kicker: "Days of the week", title: "Today is Monday!", sub: "Say it, then sing it", color: "#26A65B",
      lines: ["Monday, Monday,", "What do we say?", "Monday, Monday,", "Let's start our day!"],
      tip: 'Point to the calendar. Ask: "What day is today? What was yesterday?"' },
    month: { type: "chant", kicker: "Months of the year", title: "April is here!", sub: "Clap once for each month", color: "#8E44AD",
      lines: ["January, February,", "March, April — that's us!", "May, June, July,", "August through December too!"],
      tip: "Count months on fingers. Stop at this month and cheer!" },
    letter: { type: "steps", kicker: "Letter of the week", title: `Letter ${letter}`, sub: `${letter} words · theme connections`, color: "#2E86DE",
      steps: [`Trace a big ${letter} in the air — say the letter sound.`, `Say each word slowly: "${letter} for our theme!"`, `Ask: "Can you think of another ${letter} word?"`, "Infants: say words slowly and clearly, face to face."],
      tip: `Write ${letter} on paper and display it at child eye level.` },
    colour: { type: "song", kicker: "Colour of the week", title: `${color}!`, sub: `Look for ${color.toLowerCase()} things around you`, color: "#2E86DE",
      lines: [`${color}, ${color}, what do I see?`, `I see the sky looking at me!`, `${color}, ${color}, where can it be?`, "In our theme falling free!"],
      tip: `Ask children to point to something ${color.toLowerCase()}. Infants: show a ${color.toLowerCase()} object close.` },
    shape: { type: "song", kicker: "Shape of the week", title: `${shape}!`, sub: "Trace it in the air together", color: "#2E86DE",
      lines: [`A ${shape.toLowerCase()} is round, round, round,`, "No corners anywhere found!", `Like a raindrop on the glass,`, "Watch it run and watch it pass!"],
      tip: `Draw a ${shape.toLowerCase()} in the air. Look for ${shape.toLowerCase()}s in the room. Infants: roll a soft ball.` },
    count: { type: "steps", kicker: "Counting", title: `1 — 2 — 3 — 4 — ${countTo}!`, sub: "One at a time", color: "#FF6B35",
      steps: ["Hold up one finger at a time as you count aloud.", `Point to ${countTo} objects — one tap per number.`, `Count backwards: "${countTo}… ${countTo - 1}… 2… 1… done!"`, "Toddlers: hide one — \"How many now?\""],
      tip: "Infants: count their fingers slowly, eye contact at each number." },
    bye: { type: "song", kicker: "Goodbye song", title: "See You Tomorrow!", sub: "Sing slowly and warmly", color: "#26A65B",
      lines: ["See you tomorrow,", "See you next time!", "Today was wonderful,", "And you did great!", "Goodbye, goodbye,", "Until another day!"],
      tip: 'Ask each child: "What was your favourite part?" Wave slowly together.' },
    yoga: { type: "yoga", kicker: "Yoga · routine", title: "Morning stretch", sub: "4 poses · 1 minute each", color: "#2E86DE",
      poses: [{ ic: "🌲", name: "Tree pose", sub: "Stand tall, one foot up" }, { ic: "☁️", name: "Cloud arms", sub: "Float arms wide & slow" }, { ic: "💧", name: "Raindrop breath", sub: "Breathe in · fall slowly" }, { ic: "🌈", name: "Rainbow reach", sub: "Stretch side to side" }] },
    music: { type: "steps", kicker: "Music & movement", title: "Rain rhythm & song", sub: "Shake · tap · hum along", color: "#8E44AD",
      steps: ["Say: \"Let's make music together!\"", "Tap knees slowly — drip drip drip — then faster.", "Hum the melody twice, softer each time.", "End with 3 slow breaths: \"In like wind, out like rain.\""],
      tip: "Infants: hold and sway. Toddlers: let them lead the tempo." },
  };

  if (id === "weather") {
    return (
      <div style={{ background: "#1C3D5C", borderRadius: "24px 24px 0 0", overflow: "hidden" }}>
        <div style={{ height: 200, position: "relative", overflow: "hidden" }}>
          <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,.15)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2L10 10M10 2L2 10" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div style={{ padding: "18px 20px 32px", background: "#1C3D5C" }}>
          <div style={{ fontSize: 56, fontWeight: 900, color: "#fff", lineHeight: 1, letterSpacing: -2 }}>14°</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "rgba(255,255,255,.9)", marginTop: 2 }}>Cloudy with gentle rain</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" as const, marginTop: 12 }}>
            {["Light rain", "Cool 14°C", "Calm wind", "82% humidity"].map(c => (
              <div key={c} style={{ background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 20, padding: "6px 13px", fontSize: 12, fontWeight: 700, color: "#fff" }}>{c}</div>
            ))}
          </div>
          <div style={{ background: "rgba(255,255,255,.1)", borderRadius: 14, padding: "13px 15px", marginTop: 12 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,.55)", textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 5 }}>Talk about it</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,.9)", lineHeight: 1.6 }}>"Look outside — what do you see? Can you hear the rain? Is it loud or quiet?"</div>
          </div>
        </div>
      </div>
    );
  }

  const sheet = s[id];
  if (!sheet) return null;

  return (
    <div>
      <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E0D8D0", margin: "12px auto 14px" }} />
      <div style={{ padding: "0 18px 14px", borderBottom: "1.5px solid #F0E8E0", position: "relative" }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: "#A09080", textTransform: "uppercase" as const, letterSpacing: "0.08em", marginBottom: 4 }}>{sheet.kicker}</div>
        <div style={{ fontSize: 20, fontWeight: 900, color: "#2D2416", letterSpacing: "-0.4px" }}>{sheet.title}</div>
        <div style={{ fontSize: 12, color: "#8A7A6A", fontWeight: 500, marginTop: 3 }}>{sheet.sub}</div>
        <button onClick={onClose} style={{ position: "absolute", top: 0, right: 18, width: 30, height: 30, borderRadius: "50%", background: "#F0E8E0", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2L10 10M10 2L2 10" stroke="#2D2416" strokeWidth="1.8" strokeLinecap="round"/></svg>
        </button>
      </div>
      <div style={{ padding: "16px 18px 0" }}>
        {(sheet.type === "song" || sheet.type === "chant") && sheet.lines && (
          <>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#A09080", textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 8 }}>Words</div>
            <div style={{ background: "#FFF8F0", borderRadius: 14, padding: "14px 16px", fontSize: 14, color: "#2D2416", lineHeight: 2.1, fontWeight: 600 }}>
              {sheet.lines.map((l, i) => <div key={i}>{l}</div>)}
            </div>
          </>
        )}
        {sheet.type === "steps" && sheet.steps && (
          <>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#A09080", textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 8 }}>How to do it</div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 9 }}>
              {sheet.steps.map((st, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "#fff", background: sheet.color, marginTop: 1 }}>{i + 1}</div>
                  <div style={{ fontSize: 13, color: "#3A3428", lineHeight: 1.6, fontWeight: 500, flex: 1 }}>{st}</div>
                </div>
              ))}
            </div>
          </>
        )}
        {sheet.type === "yoga" && sheet.poses && (
          <>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#A09080", textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 8 }}>4 poses</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {sheet.poses.map(p => (
                <div key={p.name} style={{ background: "#FFF8F0", borderRadius: 12, padding: 12, textAlign: "center" as const }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{p.ic}</div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#2D2416" }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: "#8A7A6A", fontWeight: 500, marginTop: 2 }}>{p.sub}</div>
                </div>
              ))}
            </div>
          </>
        )}
        {sheet.tip && (
          <div style={{ background: "#F0FBF4", border: "1.5px solid #B8E4C8", borderRadius: 14, padding: "13px 15px", marginTop: 14, marginBottom: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: "#1A5A30", textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 5 }}>Tip for educators</div>
            <div style={{ fontSize: 13, color: "#3A5A3A", fontWeight: 500, lineHeight: 1.6 }}>{sheet.tip}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────
export function CircleTimeTab({ week }: CircleTimeTabProps) {
  const [ageMode, setAgeMode] = useState<AgeMode>("mix");
  const [done, setDone] = useState<Set<string>>(new Set());
  const [optSel, setOptSel] = useState<"yoga" | "music" | null>(null);
  const [sheetId, setSheetId] = useState<string | null>(null);

  const letter = (week.circleTime.letter ?? "R").toUpperCase();
  const color = week.circleTime.color ?? "Blue";
  const shape = week.circleTime.shape ?? "Circle";
  const countTo = week.circleTime.countingTo ?? 5;

  const CORE_IDS = ["greet", "weather", "day", "month", "letter", "colour", "shape", "count", "bye"];
  const TOTAL = 10; // 9 core + 1 optional

  const markDone = useCallback((id: string) => {
    setDone(prev => new Set([...prev, id]));
  }, []);

  const openSheet = (id: string) => setSheetId(id);
  const closeSheet = () => {
    if (sheetId) markDone(sheetId);
    setSheetId(null);
  };

  const pickOpt = (id: "yoga" | "music") => {
    setOptSel(id);
    setDone(prev => {
      const next = new Set(prev);
      next.add(id);
      next.delete(id === "yoga" ? "music" : "yoga");
      return next;
    });
    setTimeout(() => openSheet(id), 120);
  };

  const doneCount = [...done].filter(id => CORE_IDS.includes(id) || id === "yoga" || id === "music").length;
  const progPct = Math.round((doneCount / TOTAL) * 100);
  const allDone = doneCount >= TOTAL;

  const today = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dateStr = `${days[today.getDay()]} ${today.getDate()} ${months[today.getMonth()]}`;

  // ── Card styles ────────────────────────────────────────────────────────
  const cardBase: React.CSSProperties = { background: "#fff", borderRadius: 16, border: "2px solid #F0E8E0", display: "flex", alignItems: "center", marginBottom: 7, overflow: "hidden", cursor: "pointer", transition: "transform .1s" };

  const grpLbl = (text: string) => (
    <div style={{ fontSize: 10, fontWeight: 800, color: "#B0A090", textTransform: "uppercase", letterSpacing: "0.1em", margin: "10px 0 7px 2px" }}>{text}</div>
  );

  const stdCard = (id: string, color: string, icBg: string, icon: React.ReactNode, lbl: string, val: string, sub: string, time: string) => {
    const isDone = done.has(id);
    return (
      <div key={id} style={{ ...cardBase, borderColor: isDone ? "#26A65B" : "#F0E8E0" }} onClick={() => openSheet(id)}>
        <div style={{ width: 4, alignSelf: "stretch", background: color, flexShrink: 0 }} />
        <div style={{ width: 52, height: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: icBg }}>{icon}</div>
        <div style={{ flex: 1, padding: "9px 7px 9px 0" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#A09080", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 1 }}>{lbl}</div>
          <div style={{ fontSize: 13, fontWeight: 900, color: isDone ? "#26A65B" : "#2D2416", letterSpacing: "-0.2px", lineHeight: 1.2 }}>{val}</div>
          <div style={{ fontSize: 11, color: "#8A7A6A", fontWeight: 500, marginTop: 1 }}>{sub}</div>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#A09080", marginTop: 3, display: "flex", alignItems: "center", gap: 3 }}><IcClock /> {time}</div>
        </div>
        <div style={{ width: 36, height: 52, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <IcCheck done={isDone} />
        </div>
      </div>
    );
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FFF8F0", minHeight: "100vh", paddingBottom: 80 }}>

      {/* ── Hero ── */}
      <div style={{ background: "#26A65B", padding: "14px 16px", position: "relative", overflow: "hidden" }}>
        {[
          { w: 100, h: 100, t: -36, r: -24 }, { w: 56, h: 56, t: 14, r: 64 },
          { w: 30, h: 30, t: -6, r: 120 }, { w: 44, h: 44, b: -16, r: 20 }, { w: 20, h: 20, b: 14, r: 80 },
        ].map((b, i) => (
          <div key={i} style={{ position: "absolute", borderRadius: "50%", background: "rgba(255,255,255,.12)", pointerEvents: "none", width: b.w, height: b.h, top: (b as any).t, bottom: (b as any).b, right: b.r }} />
        ))}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.65)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Good morning!</div>
          <div style={{ fontSize: 26, fontWeight: 900, color: "#fff", letterSpacing: "-0.8px", lineHeight: 1, marginBottom: 10 }}>Circle time</div>
          <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,.18)", borderRadius: 20, padding: "4px 10px" }}>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1.5C5.5 1.5 9 4 9 6.5C9 8.4 7.4 10 5.5 10C3.6 10 2 8.4 2 6.5C2 4 5.5 1.5 5.5 1.5Z" stroke="rgba(255,255,255,.85)" strokeWidth="1.1" fill="none"/></svg>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>Gentle Rain</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,.18)", borderRadius: 20, padding: "4px 10px" }}>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><rect x="1" y="2" width="9" height="8" rx="1.8" stroke="rgba(255,255,255,.85)" strokeWidth="1.1" fill="none"/><line x1="1" y1="4.2" x2="10" y2="4.2" stroke="rgba(255,255,255,.85)" strokeWidth="1"/></svg>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{dateStr}</span>
            </div>
          </div>
          {/* Age mode switch */}
          <div style={{ display: "flex", background: "rgba(0,0,0,.15)", borderRadius: 10, padding: 3, gap: 2, marginBottom: 12, alignSelf: "flex-start", width: "fit-content" }}>
            {(["inf", "tod", "mix"] as AgeMode[]).map(m => {
              const labels = { inf: "Infant", tod: "Toddler", mix: "Mixed age" };
              const active = ageMode === m;
              return (
                <button key={m} onClick={() => setAgeMode(m)}
                  style={{ padding: "5px 10px", borderRadius: 7, fontSize: 11, fontWeight: 800, border: "none", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap", background: active ? "#fff" : "transparent", color: active ? "#26A65B" : "rgba(255,255,255,.75)", transition: "all .13s" }}>
                  {labels[m]}
                </button>
              );
            })}
          </div>
          {/* Progress */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.7)" }}>{doneCount} of {TOTAL} done</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#CCEEAA" }}>~20 min</span>
          </div>
          <div style={{ height: 5, background: "rgba(255,255,255,.2)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", background: "#CCEEAA", borderRadius: 3, width: `${progPct}%`, transition: "width .35s ease" }} />
          </div>
        </div>
      </div>

      {/* ── Card list ── */}
      <div style={{ padding: "11px 13px 0" }}>

        {grpLbl("Circle time")}

        {/* Greeting */}
        {stdCard("greet", "#FF6B35", "#FFF3E0", <IcGreet />, "Greeting song", "Good Morning, Friends!", "Sing as children settle in", "2 min")}

        {/* Weather (special card) */}
        {(() => {
          const isDone = done.has("weather");
          return (
            <div style={{ ...cardBase, borderColor: isDone ? "#26A65B" : "#B8D8F0" }} onClick={() => openSheet("weather")}>
              <div style={{ width: 4, alignSelf: "stretch", background: "#2E86DE", flexShrink: 0 }} />
              <div style={{ width: 52, height: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "#D6EEF8" }}><IcWeather /></div>
              <div style={{ flex: 1, padding: "9px 7px 9px 0" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#A09080", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 1 }}>Weather</div>
                <div style={{ fontSize: 13, fontWeight: 900, color: isDone ? "#26A65B" : "#2D2416", letterSpacing: "-0.2px" }}>Cloudy &amp; rainy</div>
                <div style={{ fontSize: 11, color: "#8A7A6A", fontWeight: 500, marginTop: 1 }}>Tap to see full weather</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#A09080", marginTop: 3, display: "flex", alignItems: "center", gap: 3 }}><IcClock /> 2 min</div>
              </div>
              <div style={{ width: 36, height: 52, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IcChevron /></div>
            </div>
          );
        })()}

        {stdCard("day", "#26A65B", "#F0FBF4", <IcDay />, "Day of the week", "Monday", "Start of our week", "1 min")}
        {stdCard("month", "#8E44AD", "#EDE7F6", <IcMonth />, "Month", "April", "Spring showers season", "1 min")}

        {grpLbl("This week's focus")}

        {/* Featured Letter card */}
        {(() => {
          const isDone = done.has("letter");
          return (
            <div style={{ background: "#2E86DE", borderRadius: 18, marginBottom: 7, overflow: "hidden", cursor: "pointer", display: "flex", alignItems: "stretch", minHeight: 70 }} onClick={() => openSheet("letter")}>
              <div style={{ width: 84, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", fontSize: 68, fontWeight: 900, color: "rgba(255,255,255,.1)", right: -3, top: 2, lineHeight: 1, fontFamily: "Inter, sans-serif" }}>{letter}</div>
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none"><circle cx="22" cy="22" r="18" fill="rgba(255,255,255,.1)"/><text x="8" y="34" fontSize="28" fontWeight="900" fill="rgba(255,255,255,.85)" fontFamily="Inter,sans-serif">{letter}</text></svg>
              </div>
              <div style={{ flex: 1, padding: "11px 12px 11px 2px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#FFC914", borderRadius: 20, padding: "2px 8px", fontSize: 10, fontWeight: 800, color: "#5A3A00", marginBottom: 4 }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1L6 3.8H9L6.8 5.5L7.5 8.5L5 7L2.5 8.5L3.2 5.5L1 3.8H4L5 1Z" fill="#5A3A00"/></svg>
                  Focus
                </div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 1 }}>Letter of the week</div>
                <div style={{ fontSize: 17, fontWeight: 900, color: "#fff", letterSpacing: "-0.3px" }}>Letter {letter}</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.45)", marginTop: 3, display: "flex", alignItems: "center", gap: 3 }}><IcClock /> 3 min</div>
              </div>
              {isDone && <div style={{ paddingRight: 10, display: "flex", alignItems: "center" }}><IcCheck done /></div>}
            </div>
          );
        })()}

        {stdCard("colour", "#2E86DE", "#E8F4FE", <IcColour />, "Colour", color, `Like rain and the sky`, "2 min")}
        {stdCard("shape", "#2E86DE", "#E8F4FE", <IcShape />, "Shape", shape, "Like a raindrop splash", "2 min")}
        {stdCard("count", "#FF6B35", "#FFF3E0", <IcCount />, "Counting", `Count 1 to ${countTo}`, "Count the raindrops together", "2 min")}

        {grpLbl("Close with")}
        {stdCard("bye", "#26A65B", "#F0FBF4", <IcBye />, "Goodbye song", "See You Tomorrow!", "Wave and share your favourite", "2 min")}

        {grpLbl("Optional · choose one")}

        {/* Yoga / Music picker */}
        <div style={{ background: "#fff", borderRadius: 16, border: "2px solid #F0E8E0", marginBottom: 7, overflow: "hidden" }}>
          <div style={{ padding: "9px 13px 8px", borderBottom: "1.5px solid #F0E8E0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#2D2416" }}>Routine · choose one</div>
            <div style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: "#FFF9C4", color: "#7A5008", border: "1px solid #E8C040" }}>Optional · ~3 min</div>
          </div>
          <div style={{ display: "flex" }}>
            {(["yoga", "music"] as const).map((opt, idx) => {
              const sel = optSel === opt;
              return (
                <div key={opt} onClick={() => pickOpt(opt)}
                  style={{ flex: 1, padding: "10px 11px", cursor: "pointer", background: sel ? "#F0FBF4" : "transparent", borderRight: idx === 0 ? "1.5px solid #F0E8E0" : undefined }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", background: opt === "yoga" ? "#E8F4FE" : "#EDE7F6", flexShrink: 0 }}>
                      {opt === "yoga" ? <IcYoga /> : <IcMusic />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 800, color: "#2D2416" }}>{opt === "yoga" ? "Yoga" : "Music"}</div>
                      <div style={{ fontSize: 10, color: "#8A7A6A", fontWeight: 500 }}>{opt === "yoga" ? "Tree · Cloud · Breath" : "Beat · Rhythm · Hum"}</div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#A09080" }}>~3 min</div>
                    </div>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${sel ? "#26A65B" : "#E0D8D0"}`, background: sel ? "#26A65B" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all .13s" }}>
                      {sel && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5L4 7.5L8 3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Done button ── */}
      <div style={{ position: "sticky", bottom: 0, left: 0, right: 0, padding: "10px 13px", background: "rgba(255,248,240,.96)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", borderTop: "1px solid #F0E8E0", zIndex: 99 }}>
        <button style={{ width: "100%", padding: 15, fontSize: 16, fontWeight: 900, border: "none", borderRadius: 16, cursor: allDone ? "pointer" : "default", background: allDone ? "#26A65B" : "#E0D8D0", color: allDone ? "#fff" : "#A09080", borderBottom: allDone ? "4px solid #1A7A40" : "4px solid #C8C0B8", display: "flex", alignItems: "center", justifyContent: "center", gap: 9, fontFamily: "inherit", transition: "all .12s", pointerEvents: allDone ? "auto" : "none" }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3.5 9L7.5 13L14.5 5.5" stroke={allDone ? "#fff" : "#A09080"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Circle time complete!
        </button>
      </div>

      {/* ── Bottom sheet ── */}
      {sheetId && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(45,36,22,.45)" }} onClick={closeSheet} />
          <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", position: "relative", zIndex: 1, maxHeight: "90%", overflowY: "auto", paddingBottom: 32 }}>
            <SheetContent id={sheetId} letter={letter} color={color} shape={shape} countTo={countTo} onClose={closeSheet} />
          </div>
        </div>
      )}
    </div>
  );
}
