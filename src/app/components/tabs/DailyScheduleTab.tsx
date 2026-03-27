import { useState } from "react";
import { WeekPlan } from "../../utils/mockData";

interface DailyScheduleTabProps { week: WeekPlan }

// ── Per-day dynamic content ───────────────────────────────────────────────────
const SENSORY_DAYS = [
  "Track card — left to right",
  "Track card — up and down",
  "Track caregiver's face",
  "Track high-contrast toy",
  "Tracking + voice",
];
const TODDLER_FOCUS_DAYS = [
  "Letter R + greeting circle",
  "Raindrop naming + emotion cards",
  "Color sort + turn-taking",
  "Rain story + mirror play",
  "Vocab review + friendship circle",
];

// ── SVG icons ─────────────────────────────────────────────────────────────────
const IC = {
  arrive: (c: string) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5C5.3 1.5 3.5 3 3.5 5.2c0 2.6 3.5 7 3.5 7s3.5-4.4 3.5-7C10.5 3 8.7 1.5 7 1.5Z" fill={c}/></svg>,
  circle: (c: string) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5" stroke={c} strokeWidth="1.4" fill="none"/><circle cx="7" cy="7" r="2" fill={c}/></svg>,
  play:   (c: string) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 3L11 7L4 11V3Z" fill={c}/></svg>,
  meal:   (c: string) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 2v4a2 2 0 0 0 4 0V2" stroke={c} strokeWidth="1.3" fill="none" strokeLinecap="round"/><line x1="7" y1="6" x2="7" y2="12" stroke={c} strokeWidth="1.3" strokeLinecap="round"/></svg>,
  outdoor:(c: string) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 10L7 3L12 10H2Z" stroke={c} strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  nap:    (c: string) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11 8.5A5 5 0 0 1 3.5 4a5 5 0 0 0 6.8 6.8A5 5 0 0 1 11 8.5Z" fill={c} opacity=".5"/><path d="M11 8.5A5 5 0 0 1 3.5 4a5 5 0 0 0 6.8 6.8A5 5 0 0 1 11 8.5Z" stroke={c} strokeWidth="1.2" fill="none"/></svg>,
  story:  (c: string) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="2" width="10" height="10" rx="1.5" stroke={c} strokeWidth="1.3" fill="none"/><line x1="4.5" y1="5" x2="9.5" y2="5" stroke={c} strokeWidth="1"/><line x1="4.5" y1="7" x2="9.5" y2="7" stroke={c} strokeWidth="1"/><line x1="4.5" y1="9" x2="7.5" y2="9" stroke={c} strokeWidth="1"/></svg>,
};

function IBox({ bg, ic, c }: { bg: string; ic: keyof typeof IC; c: string }) {
  return (
    <div style={{ width: 30, height: 30, borderRadius: 7, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: c }}>
      {IC[ic](c)}
    </div>
  );
}

// ── Block ─────────────────────────────────────────────────────────────────────
interface BlockDef {
  time: string; title: string; sub: string; dur: string;
  ic: keyof typeof IC; bg: string; c: string;
  acts: string[];
  main?: boolean; nap?: boolean;
}
interface BlockProps extends BlockDef {
  isInfant: boolean; day: number;
}

function Block({ time, title, sub, dur, ic, bg, c, acts, main, nap, isInfant, day }: BlockProps) {
  const [open, setOpen] = useState(false);
  const mainColor = isInfant ? "#1D9E75" : "#7F77DD";
  const dynamicSub = main ? (isInfant ? SENSORY_DAYS[day] : TODDLER_FOCUS_DAYS[day]) : sub;

  let borderStyle = "0.5px solid #e8e6df";
  let headBg = "transparent";
  if (main) { borderStyle = `1.5px solid ${mainColor}`; headBg = isInfant ? "#f4fbf8" : "#f5f4fe"; }
  if (nap)  { borderStyle = "0.5px solid #B5D4F4"; headBg = "#EBF3FF"; }

  return (
    <div style={{ borderRadius: 10, overflow: "hidden", border: borderStyle, background: "#fff", marginBottom: 5 }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 13px", cursor: "pointer", background: open ? "#f5f4ef" : headBg }}
      >
        <span style={{ fontSize: 11, fontWeight: 500, color: "#888780", minWidth: 36, flexShrink: 0 }}>{time}</span>
        <IBox bg={bg} ic={ic} c={c} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#1a1917", display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap" }}>
            {title}
            {main && <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 6px", borderRadius: 4, background: mainColor, color: "#fff" }}>★ main</span>}
            {nap  && <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 6px", borderRadius: 4, background: "#E6F1FB", color: "#185FA5" }}>nap</span>}
          </div>
          <div style={{ fontSize: 11, color: "#888780", marginTop: 1 }}>{dynamicSub}</div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: bg, color: c, whiteSpace: "nowrap", flexShrink: 0 }}>{dur}</span>
        <span style={{ fontSize: 10, color: "#888780", flexShrink: 0, marginLeft: 2, transition: "transform .15s", transform: open ? "rotate(180deg)" : "none" }}>▼</span>
      </div>
      {open && (
        <div style={{ borderTop: "0.5px solid #e8e6df", padding: "10px 13px", background: "#f9f8f5" }}>
          {acts.map((a, i) => {
            const isHi = main && i === 1;
            const txt  = isHi ? (isInfant ? SENSORY_DAYS[day] : TODDLER_FOCUS_DAYS[day]) : a;
            return (
              <div key={i} style={{ fontSize: 12, color: isHi ? "#1a1917" : "#5f5e5a", fontWeight: isHi ? 500 : 400, padding: "4px 0", borderBottom: i < acts.length - 1 ? "0.5px solid #e8e6df" : "none", lineHeight: 1.4, display: "flex", alignItems: "baseline", gap: 6 }}>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: isHi ? mainColor : "#c8c6be", flexShrink: 0, marginTop: 5 }} />
                {txt}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SecDiv({ label }: { label: string }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 500, color: "#888780", textTransform: "uppercase", letterSpacing: "0.07em", padding: "10px 2px 5px", display: "flex", alignItems: "center", gap: 6 }}>
      {label}
      <span style={{ flex: 1, height: "0.5px", background: "#e8e6df" }} />
    </div>
  );
}

// ── Schedule definitions ──────────────────────────────────────────────────────
const INFANT_SCHED: (BlockDef | { sec: string })[] = [
  { sec: "Morning" },
  { time:"7:30", title:"Arrival",              sub:"Settle in",                   dur:"30 min",    ic:"arrive",  bg:"#F1EFE8", c:"#5F5E5A", acts:["Greeting + diaper check","Morning feed · hold upright after"] },
  { time:"8:00", title:"Awake play",           sub:"Sensory & movement",          dur:"60 min",    ic:"play",    bg:"#EAF3DE", c:"#3B6D11", acts:["Tummy time · caregiver on floor face to face","Soft toys · fabric · rattle exploration","Circle time prep — calm & alert"] },
  { sec: "Morning nap" },
  { time:"9:00", title:"Nap 1",                sub:"Short morning nap",           dur:"9:00–9:30", ic:"nap",     bg:"#E6F1FB", c:"#185FA5", acts:["Wind-down: dim lights · soft music","Nap — 30 minutes","Gentle wake-up · diaper check"],            nap:true },
  { sec: "Circle time" },
  { time:"9:30", title:"Circle time",          sub:"All 9 fundamentals",          dur:"45 min",    ic:"circle",  bg:"#E1F5EE", c:"#1D9E75", acts:["Greeting song · weather · days · months","★ Sensory focus (changes daily)","Color · shape · counting · goodbye song"], main:true },
  { sec: "Late morning" },
  { time:"10:15", title:"Feed + play",         sub:"Post-circle awake window",    dur:"45 min",    ic:"meal",    bg:"#FAEEDA", c:"#BA7517", acts:["Feed — bottle or nursing · upright hold 15 min","Sensory play · texture tray · tracking extension","Outdoor pram time or window observation"] },
  { time:"11:00", title:"Tummy time + sensory",sub:"Motor development",           dur:"60 min",    ic:"play",    bg:"#EAF3DE", c:"#3B6D11", acts:["Tummy time · caregiver floor play","B&W card · soft toys · fabric exploration","1:1 bonding · face play · peek-a-boo"] },
  { sec: "Afternoon nap" },
  { time:"12:00", title:"Nap 2",               sub:"Main afternoon nap · 2 hrs",  dur:"12:00–2:00",ic:"nap",     bg:"#E6F1FB", c:"#185FA5", acts:["Feed before nap · wind-down routine","Nap — 2 hours · longer sleep cycle","Gentle wake · diaper · cheerful greeting"], nap:true },
  { sec: "Afternoon" },
  { time:"2:00", title:"Feed + awake play",    sub:"Post-nap active window",      dur:"60 min",    ic:"meal",    bg:"#FAEEDA", c:"#BA7517", acts:["Feed — bottle or nursing","Music & movement · Hello Rain Drops · gentle rocking","1:1 caregiver bonding time"] },
  { time:"3:00", title:"Outdoor time",         sub:"Fresh air & sensory",         dur:"45 min",    ic:"outdoor", bg:"#EAF3DE", c:"#3B6D11", acts:["Carried or pram outdoors · feel air & sounds","Visual exposure · describe what you see"] },
  { time:"3:45", title:"Story + quiet play",   sub:"Wind-down start",             dur:"45 min",    ic:"story",   bg:"#FBEAF0", c:"#D4537E", acts:["High-contrast board books · caregiver narrates","Soft sensory toys · gentle rocking"] },
  { time:"4:30", title:"Evening play",         sub:"Calm free play",              dur:"60 min",    ic:"play",    bg:"#EAF3DE", c:"#3B6D11", acts:["Soft toys · fabric · gentle exploration","Avoid overstimulation — keep pace calm","Feed if due"] },
  { sec: "Departure" },
  { time:"5:30", title:"Departure prep",       sub:"Handoff summary",             dur:"30 min",    ic:"arrive",  bg:"#F1EFE8", c:"#5F5E5A", acts:["Diaper change · pack belongings","Prepare daily summary: feeds, naps, mood"] },
  { time:"6:00", title:"Parent pickup",        sub:"End of day",                  dur:"by 6pm",    ic:"arrive",  bg:"#F1EFE8", c:"#5F5E5A", acts:["Share: feeding times, nap durations, sensory focus","Notable moments from today"] },
];

const TODDLER_SCHED: (BlockDef | { sec: string })[] = [
  { sec: "Morning" },
  { time:"7:30",  title:"Arrival",             sub:"Settle in",                   dur:"30 min",    ic:"arrive",  bg:"#F1EFE8", c:"#5F5E5A", acts:["Door greeting by name · hang bag","Free play — sensory table, puzzles, blocks"] },
  { time:"8:00",  title:"Morning activity",    sub:"Free & guided play",          dur:"45 min",    ic:"play",    bg:"#EAF3DE", c:"#3B6D11", acts:["Child-led free play · caregiver observes","Social play — greet friends, parallel play"] },
  { sec: "Circle time" },
  { time:"9:30",  title:"Circle time",         sub:"All 9 fundamentals",          dur:"45 min",    ic:"circle",  bg:"#EEEDFE", c:"#7F77DD", acts:["Greeting song · weather · days · months","★ Domain activity (changes daily)","Color · shape · counting · goodbye song"], main:true },
  { sec: "Mid-morning" },
  { time:"10:15", title:"Snack",               sub:"Fuel up",                     dur:"20 min",    ic:"meal",    bg:"#FAEEDA", c:"#BA7517", acts:["Snack · count and name food items","Clean-up routine · toddler helps"] },
  { time:"10:35", title:"Creative activity",   sub:"Gentle Rain theme",           dur:"40 min",    ic:"play",    bg:"#EAF3DE", c:"#3B6D11", acts:["Domain-linked art: raindrop stamps, blue collage, circle prints","Turn-taking · sharing materials"] },
  { time:"11:15", title:"Outdoor play",        sub:"Gross motor & exploration",   dur:"45 min",    ic:"outdoor", bg:"#E1F5EE", c:"#0F6E56", acts:["Run · jump · climb · puddle spotting","Count steps · name things you see outside"] },
  { time:"12:00", title:"Lunch",               sub:"Midday meal",                 dur:"15 min",    ic:"meal",    bg:"#FAEEDA", c:"#BA7517", acts:["Lunch · self-feeding · name colors & count bites","Social conversation at the table"] },
  { sec: "Nap / rest" },
  { time:"12:15", title:"Nap / rest",          sub:"Quiet time · 2 hrs",          dur:"12:15–2:15",ic:"nap",     bg:"#E6F1FB", c:"#185FA5", acts:["Wind-down: dim lights · soft music · calm books","Nap or quiet rest — 2 hours","Not required to sleep · quiet is the goal"], nap:true },
  { sec: "Afternoon" },
  { time:"2:15",  title:"Wake up + snack",     sub:"Re-energise",                 dur:"20 min",    ic:"meal",    bg:"#FAEEDA", c:"#BA7517", acts:["Gentle wake-up · stretch · cheerful greeting","Snack · count and name items"] },
  { time:"2:35",  title:"Domain reinforcement",sub:"Practice & skill-building",   dur:"40 min",    ic:"play",    bg:"#EEEDFE", c:"#7F77DD", acts:["Revisit today's letter, color, or shape","Emotion cards · friendship games · peer play"] },
  { time:"3:15",  title:"Outdoor / gross motor",sub:"Active movement",            dur:"45 min",    ic:"outdoor", bg:"#E1F5EE", c:"#0F6E56", acts:["Run · jump · climb · rain theme exploration","Find circles, count puddles, name colors outside"] },
  { time:"4:00",  title:"Free play",           sub:"Child-led exploration",       dur:"60 min",    ic:"play",    bg:"#EAF3DE", c:"#3B6D11", acts:["Blocks · dramatic play · sensory station","Child chooses · caregiver follows their lead"] },
  { time:"5:00",  title:"Tidy up + wind-down", sub:"Evening routine",             dur:"30 min",    ic:"story",   bg:"#FBEAF0", c:"#D4537E", acts:["Tidy-up routine · toddler helps put toys away","Calm activity: books, puzzles, drawing"] },
  { sec: "Departure" },
  { time:"5:30",  title:"Departure prep",      sub:"Handoff & summary",           dur:"30 min",    ic:"arrive",  bg:"#F1EFE8", c:"#5F5E5A", acts:["Pack belongings · review day highlights","Prepare what to share with parents"] },
  { time:"6:00",  title:"Parent pickup",       sub:"End of day",                  dur:"by 6pm",    ic:"arrive",  bg:"#F1EFE8", c:"#5F5E5A", acts:["Share: domains practiced · what child did well","Fun moment of the day to share with family"] },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// ── Main ──────────────────────────────────────────────────────────────────────
export function DailyScheduleTab({ week }: DailyScheduleTabProps) {
  const [day, setDay]         = useState(0);
  const [ageGroup, setAgeGroup] = useState<"i" | "t">("i");
  const isInfant = ageGroup === "i";
  const sched = isInfant ? INFANT_SCHED : TODDLER_SCHED;
  const theme = week.theme ?? "Gentle Rain";

  return (
    <div style={{ fontFamily: "inherit", paddingBottom: 8 }}>

      {/* Theme header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <div style={{ width: 32, height: 32, background: "#E1F5EE", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5C5.3 1.5 3.5 3 3.5 5.2c0 2.6 3.5 7 3.5 7s3.5-4.4 3.5-7C10.5 3 8.7 1.5 7 1.5Z" fill="#1D9E75"/></svg>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500, color: "#1a1917" }}>{theme}</div>
          <div style={{ fontSize: 12, color: "#888780" }}>Week {week.weekNumber} · {week.weekRange}</div>
        </div>
      </div>

      {/* Day tabs */}
      <div style={{ display: "flex", gap: 5, marginBottom: 14, overflowX: "auto" }}>
        {DAYS.map((d, i) => (
          <button key={d} onClick={() => setDay(i)} style={{
            padding: "6px 14px", fontSize: 12, fontWeight: 500,
            border: day === i ? "0.5px solid #2C2C2A" : "0.5px solid #e8e6df",
            borderRadius: 20, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
            background: day === i ? "#2C2C2A" : "#fff",
            color: day === i ? "#fff" : "#888780",
          }}>{d}</button>
        ))}
      </div>

      {/* Age toggle */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
        <div onClick={() => setAgeGroup("i")} style={{
          flex: 1, padding: "10px 12px", borderRadius: 12, cursor: "pointer", textAlign: "left",
          border: isInfant ? "1.5px solid #5DCAA5" : "0.5px solid #e8e6df",
          background: isInfant ? "#f4fbf8" : "#fff",
        }}>
          <div style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", color: "#0F6E56", marginBottom: 2 }}>Infants</div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#085041" }}>0–12 months</div>
          <div style={{ fontSize: 11, color: "#0F6E56", marginTop: 1 }}>{SENSORY_DAYS[day]}</div>
        </div>
        <div onClick={() => setAgeGroup("t")} style={{
          flex: 1, padding: "10px 12px", borderRadius: 12, cursor: "pointer", textAlign: "left",
          border: !isInfant ? "1.5px solid #AFA9EC" : "0.5px solid #e8e6df",
          background: !isInfant ? "#f5f4fe" : "#fff",
        }}>
          <div style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", color: "#534AB7", marginBottom: 2 }}>Toddlers</div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#3C3489" }}>1–3 years</div>
          <div style={{ fontSize: 11, color: "#534AB7", marginTop: 1 }}>{TODDLER_FOCUS_DAYS[day]}</div>
        </div>
      </div>

      {/* Focus banner */}
      {isInfant ? (
        <div style={{ background: "#f4fbf8", border: "0.5px solid #9FE1CB", borderRadius: 10, padding: "9px 13px", display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 12 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 1 }}><circle cx="7" cy="7" r="5" stroke="#085041" strokeWidth="1.3" fill="none"/><circle cx="7" cy="7" r="2" fill="#085041"/></svg>
          <div>
            <div style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", color: "#0F6E56", marginBottom: 2 }}>Today's sensory focus</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#085041" }}>{SENSORY_DAYS[day]}</div>
            <div style={{ fontSize: 11, color: "#0F6E56", marginTop: 1 }}>Repeat · expose · no pressure</div>
          </div>
        </div>
      ) : (
        <div style={{ background: "#f5f4fe", border: "0.5px solid #AFA9EC", borderRadius: 10, padding: "9px 13px", display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 12 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 1 }}><rect x="2" y="2" width="10" height="10" rx="2" stroke="#3C3489" strokeWidth="1.3" fill="none"/><path d="M5 5h4M5 7h4M5 9h2" stroke="#3C3489" strokeWidth="1" strokeLinecap="round"/></svg>
          <div>
            <div style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", color: "#534AB7", marginBottom: 2 }}>Today's domain activity</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#3C3489" }}>{TODDLER_FOCUS_DAYS[day]}</div>
            <div style={{ fontSize: 11, color: "#534AB7", marginTop: 1 }}>Language + Social-emotional · practice model</div>
          </div>
        </div>
      )}

      {/* Schedule blocks */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        {sched.map((item, i) => {
          if ("sec" in item) return <SecDiv key={i} label={item.sec} />;
          return <Block key={i} {...item} isInfant={isInfant} day={day} />;
        })}
      </div>
    </div>
  );
}
