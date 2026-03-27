import { useState } from "react";
import { WeekPlan } from "../../utils/mockData";

interface DailyScheduleTabProps {
  week: WeekPlan;
}

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const IcPin    = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 1.5C6.1 1.5 4 3.3 4 5.8c0 3 4 8.7 4 8.7s4-5.7 4-8.7C12 3.3 9.9 1.5 8 1.5Z" fill="#888780"/><circle cx="8" cy="5.8" r="1.5" fill="white"/></svg>;
const IcPlay   = ({ c = "#3B6D11" }: { c?: string }) => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M5.5 3.5L12.5 8L5.5 12.5V3.5Z" fill={c}/></svg>;
const IcFork   = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M6 2v4c0 1.1.9 2 2 2v6" stroke="#BA7517" strokeWidth="1.4" strokeLinecap="round"/><path d="M10 2v12" stroke="#BA7517" strokeWidth="1.4" strokeLinecap="round"/><path d="M6 2v2M8 2v2" stroke="#BA7517" strokeWidth="1.4" strokeLinecap="round"/></svg>;
const IcTarget = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="#5B55C2" strokeWidth="1.4"/><circle cx="8" cy="8" r="3" stroke="#5B55C2" strokeWidth="1.4"/><circle cx="8" cy="8" r="1" fill="#5B55C2"/></svg>;
const IcHill   = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2 13L7 4L12 10L14 13H2Z" stroke="#3B6D11" strokeWidth="1.3" strokeLinejoin="round" fill="none"/></svg>;
const IcMoon   = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M13 10A6 6 0 0 1 6 3a6 6 0 1 0 7 7Z" fill="#378ADD"/></svg>;
const IcList   = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><rect x="3" y="2" width="10" height="12" rx="1.5" stroke="#D4537E" strokeWidth="1.3"/><line x1="5.5" y1="5.5" x2="10.5" y2="5.5" stroke="#D4537E" strokeWidth="1.2" strokeLinecap="round"/><line x1="5.5" y1="8" x2="10.5" y2="8" stroke="#D4537E" strokeWidth="1.2" strokeLinecap="round"/><line x1="5.5" y1="10.5" x2="8.5" y2="10.5" stroke="#D4537E" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IcWave   = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2 8 Q4 5 6 8 Q8 11 10 8 Q12 5 14 8" stroke="#1D9E75" strokeWidth="1.4" strokeLinecap="round" fill="none"/></svg>;
const IcNote   = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M4 3L4 10L8 13L12 10L12 3" stroke="#D4537E" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><line x1="4" y1="6" x2="12" y2="6" stroke="#D4537E" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IcEye    = () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><ellipse cx="8" cy="8" rx="6" ry="4" stroke="#085041" strokeWidth="1.3"/><circle cx="8" cy="8" r="2" fill="#085041"/></svg>;

function IBox({ bg, children }: { bg: string; children: React.ReactNode }) {
  return <div style={{ width: 36, height: 36, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{children}</div>;
}

// ── Curriculum data types ─────────────────────────────────────────────────────
interface ToddlerDay {
  focus: string;
  domainTitle: string;
  domainSub: string;
  morningActivity: string[];
  circleTime: string[];
  creative: string[];
  outdoor: string[];
  domainReinforcement: string[];
  freePlay: string[];
}

interface InfantWeek {
  weeklyFocus: string;
  ageRange: string;
  goal: string;
  greeting: string[];       // same every day
  music: string[];          // same every day
  simpleExposure: string[]; // same every day
  goodbye: string[];        // same every day
  sensoryVariations: string[][]; // [Mon, Tue, Wed, Thu, Fri] — the only part that changes
}


// ── Infant repetition model ───────────────────────────────────────────────────
function buildInfantWeek(theme: string): InfantWeek {
  return {
    weeklyFocus: "Visual Tracking",
    ageRange: "0–6 months",
    goal: `Help baby follow moving objects with their eyes using ${theme.toLowerCase()}-inspired materials`,
    greeting: [
      "Caregiver smiles and says baby's name softly",
      "Hold baby close — establish eye contact at 20–30 cm",
      `"Hello [name], let's have a good day" — same phrase every day`,
      "Gentle rocking or swaying — 1–2 minutes",
    ],
    music: [
      `"Twinkle Twinkle Little Star" — same song all week`,
      "Caregiver sings slowly while maintaining eye contact",
      "Hold baby on lap facing you — use face as focus point",
      "Builds recognition through repetition by Day 3–4",
    ],
    simpleExposure: [
      "Show black & white rain pattern card — hold still at 25 cm",
      `Say: "This is a raindrop" — name it once, no repeat pressure`,
      "30 seconds max — watch for baby's gaze or look-away cue",
      "No teaching pressure — pure exposure",
    ],
    goodbye: [
      `"All done" signal — gentle wave of caregiver's hand`,
      "Lower stimulation — dim lights or reduce noise",
      "Calm transition phrase: 'Time to rest now'",
      "Same ritual every day — predictability builds security",
    ],
    sensoryVariations: [
      // Monday
      [
        "Core activity: Visual tracking with high-contrast rain card",
        "Move card slowly LEFT → RIGHT at baby's eye level",
        "Pause at each end — wait for baby's gaze to follow",
        "Repeat 3 times then rest — watch for engagement cues",
      ],
      // Tuesday
      [
        "Core activity: Visual tracking — vertical movement",
        "Move card slowly UP → DOWN in front of baby",
        "Keep card 20–30 cm from face throughout",
        "Pause mid-track — observe if eyes follow upward",
      ],
      // Wednesday
      [
        "Core activity: Use caregiver face instead of card",
        "Move your face slowly left → right while smiling",
        "Say 'follow me' gently as you move",
        "Make expressions: wide eyes, open mouth — natural & warm",
      ],
      // Thursday
      [
        "Core activity: Track a soft blue toy (high contrast)",
        "Move toy slowly in a gentle arc across baby's visual field",
        "Let baby reach toward toy if they initiate — encourage it",
        "Combine: move toy + softly say 'can you see it?'",
      ],
      // Friday
      [
        "Core activity: Combine tracking + voice — celebration day",
        "Move card slowly while narrating: 'Look at the rain… follow the rain…'",
        "Pause and celebrate: 'You did it!' with a big smile",
        "Reflect: note which direction baby tracked best this week",
      ],
    ],
  };
}

// ── Toddler variety model ─────────────────────────────────────────────────────
function buildToddlerWeek(L: string, letterWord: string, shape: string, color: string, theme: string): ToddlerDay[] {
  return [
    // Monday — Introduction
    {
      focus: `Letter ${L} + greeting circle`,
      domainTitle: `Letter ${L} + greeting circle`,
      domainSub: "Language + Social-emotional · introduction",
      morningActivity: [`Free play with ${theme.toLowerCase()}-themed puzzles`, "Block building — towers & knocking", "Name recognition — find your cubby"],
      circleTime: [`Greeting Song — Hello Rain Drops`, `Letter ${L} introduction — "What starts with ${L}?"`, `${letterWord} vocab — show picture card`],
      creative: [`Raindrop cotton-ball stamping`, `Letter ${L} tracing on textured paper`, "Talk about what rain feels like"],
      outdoor: ["Puddle-jump game (chalk circles)", "Gross motor rain dance — stomp & spin", "Collect 5 leaves — counting practice"],
      domainReinforcement: [`Letter ${L} matching card game`, "Greeting-circle role-play — practice saying hello", "Emotion check-in card"],
      freePlay: [`${theme} dramatic play corner`, "Sensory table — kinetic sand", "Loose-parts building"],
    },
    // Tuesday — Sensory & Shape
    {
      focus: `Sensory exploration + ${shape} shape`,
      domainTitle: `Sensory + ${shape} shape`,
      domainSub: `Fine Motor + Cognitive · ${shape} focus`,
      morningActivity: [`${shape} shape hunt around the room`, "Count objects on the carpet — up to 5", "Sort blue vs. other coloured blocks"],
      circleTime: ["Hello Rain Drops song + clap rhythm", `Shape of the week — ${shape} — trace in the air`, "Count to 5 together — tap knees"],
      creative: [`${shape} sponge printing — dip in blue paint`, "Raindrop collage with tissue paper", `Write number on ${shape} cutout`],
      outdoor: ["Cloud-watching & describe shapes", `${shape} chalk drawing on pavement`, "Run-stop-freeze movement game"],
      domainReinforcement: [`${shape} puzzle pieces — name the shape`, "Counting song — 1-2-3-4-5 fingers", "Fine motor — bead threading on string"],
      freePlay: ["Playdough with shape cutters", "Lego/Duplo free build", "Drawing table — free art"],
    },
    // Wednesday — Color & Language
    {
      focus: `${color} color deep dive + Letter ${L} writing`,
      domainTitle: `${color} color + Letter ${L} writing`,
      domainSub: "Language + Fine Motor · practice day",
      morningActivity: [`${color} colour sorting — group objects`, `Letter ${L} play-dough sculpting`, "Story time — choose a rain picture book"],
      circleTime: ["Hello Rain Drops — add movement verse", `${color} of the week — who is wearing ${color}?`, `Letter ${L} — brainstorm ${L} words together`],
      creative: ["Watercolour rain scene — wet-on-wet technique", `Letter ${L} with paint rollers`, "Add details — raindrops, clouds, puddles"],
      outdoor: ["Nature colour scavenger hunt — find something blue", "Sidewalk chalk — draw a rain scene", "Balance beam — walk the line"],
      domainReinforcement: [`Letter ${L} bingo card`, `${color} colour matching memory game`, "Describe a picture — full sentence practice"],
      freePlay: ["Art station — open drawing", "Book corner — independent reading", "Puppet play"],
    },
    // Thursday — Social-Emotional & Movement
    {
      focus: "Emotion cards + turn-taking + movement",
      domainTitle: "Emotion cards + turn-taking",
      domainSub: "Social-emotional + Gross Motor · cooperative play",
      morningActivity: ["Emotion card check-in — how do you feel today?", "Partner game — roll ball to a friend", `Build a '${theme.toLowerCase()} day fort' together`],
      circleTime: ["Hello Rain Drops — partner clapping verse", "Emotion of the day — act it out", "Turn-taking song — pass the microphone toy"],
      creative: ["Collaborative mural — rain scene on large paper", "Each child adds raindrops — count them together", "Label emotions in the artwork — 'The cloud looks sad'"],
      outdoor: ["Cooperative game — keep the balloon up", "Follow the leader — rain movements", "Group gross motor — jump, hop, stomp"],
      domainReinforcement: ["Role-play — sharing umbrella (prop)", "Conflict resolution story + discussion", "Feelings chart — point & name emotion"],
      freePlay: ["Dramatic play — rain day home centre", "Social board game — simple rules", "Collaborative block city"],
    },
    // Friday — Review & Celebration
    {
      focus: `Full week review — ${L}, ${shape}, ${color}, count to 5`,
      domainTitle: `Week review — Letter ${L} celebration`,
      domainSub: "All domains · reflection + celebration",
      morningActivity: [`${theme} week recap circle — 'What did we learn?'`, "Draw favourite moment from the week", `Quiz game — letter ${L}, ${shape}, ${color}, count 5`],
      circleTime: ["Hello Rain Drops — full performance version", `Letter ${L} cheer — spell it out`, "Goodbye Song — everyone leads one line"],
      creative: ["Make a rain book — fold & staple pages", `Draw: Letter ${L}, a ${shape}, something ${color}`, "Decorate cover — take home Friday folder"],
      outdoor: ["Rain dance party — music outside", "Obstacle course review of week's gross motor", "Group photo under 'rainbow' hoop"],
      domainReinforcement: [`${shape} + ${color} + number 5 review stations`, "Peer sharing — tell a friend one thing you learned", "Star chart — each child gets a sticker"],
      freePlay: ["Free art centre + dramatic play", "Peer choice — children vote on activity", "Wind-down — cosy book corner"],
    },
  ];
}

// ── Block component ───────────────────────────────────────────────────────────
interface BlockProps {
  time: string;
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  sub: string;
  pillLabel: string;
  pillBg: string;
  pillColor: string;
  highlight?: { bg: string; border: string };
  badge?: string;
  badgeBg?: string;
  items: string[];
  dotColor: string;
  expandBg?: string;
}

function Block(p: BlockProps) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginBottom: 6 }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "11px 14px", borderRadius: open ? "10px 10px 0 0" : 10,
          border: p.highlight ? `1.5px solid ${p.highlight.border}` : "1px solid #e8e6df",
          background: p.highlight ? p.highlight.bg : "#fff",
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 13, color: "#888780", width: 36, flexShrink: 0 }}>{p.time}</span>
        <IBox bg={p.iconBg}>{p.icon}</IBox>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1917" }}>{p.title}</span>
            {p.badge && (
              <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 20, background: p.badgeBg ?? "#7F77DD", color: "#fff" }}>
                ★ {p.badge}
              </span>
            )}
          </div>
          <div style={{ fontSize: 12, color: "#888780", marginTop: 1 }}>{p.sub}</div>
        </div>
        <span style={{ fontSize: 12, fontWeight: 500, padding: "3px 10px", borderRadius: 20, background: p.pillBg, color: p.pillColor, whiteSpace: "nowrap" }}>
          {p.pillLabel}
        </span>
        <span style={{ fontSize: 10, color: "#888780", flexShrink: 0 }}>{open ? "▲" : "▼"}</span>
      </div>
      {open && (
        <div style={{
          border: p.highlight ? `1.5px solid ${p.highlight.border}` : "1px solid #e8e6df",
          borderTop: "none", borderRadius: "0 0 10px 10px",
          padding: "12px 14px", background: p.expandBg ?? "#fff",
        }}>
          {p.items.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 7, marginBottom: 5, alignItems: "flex-start" }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: p.dotColor, flexShrink: 0, marginTop: 5 }} />
              <span style={{ fontSize: 12, color: "#3d3c38", lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SectionHeader({ label }: { label: string }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 600, color: "#888780", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 8, paddingBottom: 6, borderBottom: "1px solid #e8e6df", marginTop: 18 }}>
      {label}
    </div>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// ── Main component ────────────────────────────────────────────────────────────
export function DailyScheduleTab({ week }: DailyScheduleTabProps) {
  const [activeDay, setActiveDay] = useState(0);
  const [ageGroup, setAgeGroup] = useState<"i" | "t">("i");

  const letter     = (week.circleTime.letter    ?? "R").toUpperCase();
  const letterWord = week.circleTime.letterWord ?? "rain";
  const shape      = week.circleTime.shape      ?? "Circle";
  const color      = week.circleTime.color      ?? "Blue";
  const theme      = week.theme                 ?? "Gentle Rain";

  const infantWeek   = buildInfantWeek(theme);
  const toddlerWeek  = buildToddlerWeek(letter, letterWord, shape, color, theme);
  const todayToddler = toddlerWeek[activeDay];
  const todaySensory = infantWeek.sensoryVariations[activeDay];

  const isInfant = ageGroup === "i";

  return (
    <div style={{ fontFamily: "inherit" }}>

      {/* Day tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {DAYS.map((d, i) => (
          <button key={d} onClick={() => setActiveDay(i)} style={{
            padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 500,
            border: "1.5px solid",
            borderColor: activeDay === i ? "#1a1917" : "#e8e6df",
            background: activeDay === i ? "#1a1917" : "#fff",
            color: activeDay === i ? "#fff" : "#5f5e5a",
            cursor: "pointer",
          }}>{d}</button>
        ))}
      </div>

      {/* Infant / Toddler tab cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
        <div onClick={() => setAgeGroup("i")} style={{
          border: isInfant ? "2px solid #1D9E75" : "1.5px solid #9FE1CB",
          borderRadius: 10, padding: "12px 14px",
          background: isInfant ? "#E1F5EE" : "#fff",
          cursor: "pointer", transition: "all 0.15s",
        }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: "#1D9E75", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>Infants</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#085041" }}>0–12 months</div>
          <div style={{ fontSize: 12, color: "#1D9E75", marginTop: 3 }}>{infantWeek.weeklyFocus} · {infantWeek.ageRange}</div>
        </div>
        <div onClick={() => setAgeGroup("t")} style={{
          border: !isInfant ? "2px solid #5B55C2" : "1.5px solid #AFA9EC",
          borderRadius: 10, padding: "12px 14px",
          background: !isInfant ? "#EEEDFE" : "#f5f4ff",
          cursor: "pointer", transition: "all 0.15s",
        }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: "#5B55C2", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>Toddlers</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#3C3489" }}>1–3 years</div>
          <div style={{ fontSize: 12, color: "#5B55C2", marginTop: 3 }}>{todayToddler.focus}</div>
        </div>
      </div>

      {/* ── INFANT VIEW ─────────────────────────────────────────────── */}
      {isInfant && (
        <>
          {/* Weekly focus banner */}
          <div style={{ background: "#E1F5EE", border: "1.5px solid #9FE1CB", borderRadius: 10, padding: "12px 14px", marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#1D9E75", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
              Weekly Developmental Focus
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#085041", marginBottom: 2 }}>
              {infantWeek.weeklyFocus}
            </div>
            <div style={{ fontSize: 12, color: "#1D9E75" }}>{infantWeek.goal}</div>
            <div style={{ marginTop: 10, padding: "6px 10px", background: "#fff", borderRadius: 7, fontSize: 11, color: "#5f5e5a" }}>
              <strong>How it works:</strong> Greeting · Music · Simple Exposure · Goodbye stay the same all week.
              Only the <strong>Sensory Interaction</strong> changes each day — 5 small variations of one core activity.
            </div>
          </div>

          {/* Day's sensory variation badge */}
          <div style={{ background: "#f5fff9", border: "1.5px solid #1D9E75", borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
            <IcEye />
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#1D9E75", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {DAYS[activeDay]} Sensory Variation
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#085041", marginTop: 1 }}>{todaySensory[0]}</div>
            </div>
          </div>

          <SectionHeader label="Morning" />
          <Block
            time="7:30" iconBg="#f1efe8" icon={<IcPin />}
            title="Arrival" sub="Settle in — same every day"
            pillLabel="30 min" pillBg="#f1efe8" pillColor="#5f5e5a"
            items={["Caregiver greets infant by name", "Health & nappy check", "Settle with favourite comfort object"]}
            dotColor="#888780"
          />
          <Block
            time="8:00" iconBg="#E1F5EE" icon={<IcWave />}
            title="Greeting" sub="Bonding routine — same every day"
            pillLabel="15 min" pillBg="#E1F5EE" pillColor="#085041"
            items={infantWeek.greeting}
            dotColor="#1D9E75"
          />

          <SectionHeader label="Sensory Interaction — Main Focus" />
          <Block
            time="9:00" iconBg="#E1F5EE" icon={<IcEye />}
            title="Sensory Interaction" sub={`${DAYS[activeDay]} variation · ${infantWeek.weeklyFocus}`}
            pillLabel="20 min" pillBg="#E1F5EE" pillColor="#085041"
            highlight={{ bg: "#f0fff8", border: "#1D9E75" }}
            badge="main" badgeBg="#1D9E75"
            items={todaySensory}
            dotColor="#1D9E75"
            expandBg="#f0fff8"
          />

          <SectionHeader label="Mid-Morning" />
          <Block
            time="10:00" iconBg="#FEF3E2" icon={<IcFork />}
            title="Feed / Snack" sub="Bottle or age-appropriate solids"
            pillLabel="20 min" pillBg="#FEF3E2" pillColor="#BA7517"
            items={["Bottle or puree feeding — held & engaged", "Caregiver narrates textures & flavours", "Burp & nappy check after"]}
            dotColor="#BA7517"
          />
          <Block
            time="10:30" iconBg="#FDE8F0" icon={<IcNote />}
            title="Music" sub="Same song all week — builds recognition"
            pillLabel="10 min" pillBg="#FDE8F0" pillColor="#D4537E"
            items={infantWeek.music}
            dotColor="#D4537E"
          />
          <Block
            time="10:45" iconBg="#E1F5EE" icon={<IcHill />}
            title="Fresh Air" sub="Outdoor gentle time"
            pillLabel="30 min" pillBg="#E1F5EE" pillColor="#3B6D11"
            items={["Pram walk — caregiver points out sounds & sights", "Tummy time on grass blanket", "Caregiver narrates: colours, shapes, nature"]}
            dotColor="#3B6D11"
          />
          <Block
            time="11:30" iconBg="#FEF3E2" icon={<IcFork />}
            title="Lunch / Feed" sub="Midday meal"
            pillLabel="20 min" pillBg="#FEF3E2" pillColor="#BA7517"
            items={["Bottle or stage-appropriate solids", "Sit in high chair — upright positioning", "Caregiver models eating & gentle conversation"]}
            dotColor="#BA7517"
          />

          <SectionHeader label="Nap / Rest" />
          <Block
            time="12:00" iconBg="#E8F2FC" icon={<IcMoon />}
            title="Nap / rest" sub="Quiet time · follow baby's cues"
            pillLabel="12:00–2:00" pillBg="#E8F2FC" pillColor="#378ADD"
            highlight={{ bg: "#f0f6fd", border: "#85B7EB" }}
            badge="nap" badgeBg="#378ADD"
            items={["Follow individual sleep cues — don't force schedule", "Consistent cot routine — same blanket/comfort object", "White noise or soft lullaby if helpful"]}
            dotColor="#378ADD"
            expandBg="#f0f6fd"
          />

          <SectionHeader label="Afternoon" />
          <Block
            time="2:00" iconBg="#FEF3E2" icon={<IcFork />}
            title="Wake up + feed" sub="Gentle re-energise"
            pillLabel="20 min" pillBg="#FEF3E2" pillColor="#BA7517"
            items={["Gentle wake — pick up at first stir", "Nappy change & fresh clothes", "Small bottle or yoghurt snack"]}
            dotColor="#BA7517"
          />
          <Block
            time="2:30" iconBg="#E1F5EE" icon={<IcWave />}
            title="Simple Exposure" sub="Light input — no teaching pressure — same every day"
            pillLabel="15 min" pillBg="#E1F5EE" pillColor="#085041"
            items={infantWeek.simpleExposure}
            dotColor="#1D9E75"
          />
          <Block
            time="3:00" iconBg="#E1F5EE" icon={<IcPlay />}
            title="Free exploration" sub="Child-led — follow baby's interest"
            pillLabel="60 min" pillBg="#E1F5EE" pillColor="#3B6D11"
            items={["Soft book exploration — caregiver narrates", "Tummy time with mirror toy", "Rolling ball back & forth — cause & effect"]}
            dotColor="#3B6D11"
          />
          <Block
            time="4:30" iconBg="#FEF3E2" icon={<IcFork />}
            title="Afternoon feed" sub="Light snack or bottle"
            pillLabel="20 min" pillBg="#FEF3E2" pillColor="#BA7517"
            items={["Bottle or finger food snack", "Quiet lap time after feeding", "Watch for tiredness cues"]}
            dotColor="#BA7517"
          />

          <SectionHeader label="Wind-Down & Departure" />
          <Block
            time="5:00" iconBg="#E1F5EE" icon={<IcList />}
            title="Goodbye routine" sub="Calm closing ritual — same every day"
            pillLabel="20 min" pillBg="#E1F5EE" pillColor="#085041"
            items={infantWeek.goodbye}
            dotColor="#1D9E75"
          />
          <Block
            time="5:30" iconBg="#f1efe8" icon={<IcPin />}
            title="Departure prep" sub="Handoff & daily log"
            pillLabel="30 min" pillBg="#f1efe8" pillColor="#5f5e5a"
            items={["Complete daily log — feeds, naps, mood, milestones", "Pack nappy bag & belongings", "Warm handoff — share highlights with parent"]}
            dotColor="#888780"
          />
          <Block
            time="6:00" iconBg="#f1efe8" icon={<IcPin />}
            title="Parent pickup" sub="End of day"
            pillLabel="by 6pm" pillBg="#f1efe8" pillColor="#5f5e5a"
            items={["Last nappy check before departure", "Share daily log with family", "Goodbye hug — consistent warm farewell"]}
            dotColor="#888780"
          />
        </>
      )}

      {/* ── TODDLER VIEW ─────────────────────────────────────────────── */}
      {!isInfant && (
        <>
          {/* Domain activity banner */}
          <div style={{ background: "#EEEDFE", border: "1.5px solid #AFA9EC", borderRadius: 10, padding: "12px 14px", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 10 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
              <rect x="2" y="2" width="12" height="12" rx="2" stroke="#5B55C2" strokeWidth="1.3"/>
              <line x1="4.5" y1="5.5" x2="11.5" y2="5.5" stroke="#5B55C2" strokeWidth="1.2" strokeLinecap="round"/>
              <line x1="4.5" y1="8" x2="11.5" y2="8" stroke="#5B55C2" strokeWidth="1.2" strokeLinecap="round"/>
              <line x1="4.5" y1="10.5" x2="8.5" y2="10.5" stroke="#5B55C2" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#5B55C2", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>Today's Domain Activity</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#3C3489" }}>{todayToddler.domainTitle}</div>
              <div style={{ fontSize: 12, color: "#5B55C2", marginTop: 2 }}>{todayToddler.domainSub}</div>
            </div>
          </div>

          <SectionHeader label="Morning" />
          <Block
            time="7:30" iconBg="#f1efe8" icon={<IcPin />}
            title="Arrival" sub="Settle in"
            pillLabel="30 min" pillBg="#f1efe8" pillColor="#5f5e5a"
            items={["Self-guided arrival — put bag in cubby", "Name card check-in on board", "Free choice until group starts"]}
            dotColor="#5B55C2" expandBg="#faf9ff"
          />
          <Block
            time="8:00" iconBg="#EEEDFE" icon={<IcPlay c="#7F77DD" />}
            title="Morning activity" sub="Free & guided play"
            pillLabel="45 min" pillBg="#EEEDFE" pillColor="#5B55C2"
            items={todayToddler.morningActivity}
            dotColor="#5B55C2" expandBg="#faf9ff"
          />

          <SectionHeader label="Circle Time" />
          <Block
            time="9:30" iconBg="#EEEDFE" icon={<IcTarget />}
            title="Circle time" sub={`Letter ${letter} + ${letterWord}`}
            pillLabel="45 min" pillBg="#EEEDFE" pillColor="#5B55C2"
            highlight={{ bg: "#f5f4ff", border: "#AFA9EC" }}
            badge="main" badgeBg="#7F77DD"
            items={todayToddler.circleTime}
            dotColor="#5B55C2" expandBg="#f5f4ff"
          />

          <SectionHeader label="Mid-Morning" />
          <Block
            time="10:15" iconBg="#FEF3E2" icon={<IcFork />}
            title="Snack" sub="Fuel up"
            pillLabel="20 min" pillBg="#FEF3E2" pillColor="#BA7517"
            items={["Wash hands — 20 second routine", "Self-serve snack — pour & choose", "Table conversation — weather, how are you?"]}
            dotColor="#BA7517"
          />
          <Block
            time="10:35" iconBg="#EEEDFE" icon={<IcPlay c="#7F77DD" />}
            title="Creative activity" sub={`${theme} theme`}
            pillLabel="40 min" pillBg="#EEEDFE" pillColor="#5B55C2"
            items={todayToddler.creative}
            dotColor="#5B55C2" expandBg="#faf9ff"
          />
          <Block
            time="11:15" iconBg="#E1F5EE" icon={<IcHill />}
            title="Outdoor play" sub="Gross motor & exploration"
            pillLabel="45 min" pillBg="#E1F5EE" pillColor="#3B6D11"
            items={todayToddler.outdoor}
            dotColor="#3B6D11"
          />
          <Block
            time="12:00" iconBg="#FEF3E2" icon={<IcFork />}
            title="Lunch" sub="Midday meal"
            pillLabel="15 min" pillBg="#FEF3E2" pillColor="#BA7517"
            items={["Family-style serving — spoon practice", "Talk about the meal — colours, textures", "Clear own plate when finished"]}
            dotColor="#BA7517"
          />

          <SectionHeader label="Nap / Rest" />
          <Block
            time="12:15" iconBg="#E8F2FC" icon={<IcMoon />}
            title="Nap / rest" sub="Quiet time · 2 hrs"
            pillLabel="12:15–2:15" pillBg="#E8F2FC" pillColor="#378ADD"
            highlight={{ bg: "#f0f6fd", border: "#85B7EB" }}
            badge="nap" badgeBg="#378ADD"
            items={["Cot / mat rest — quiet expectation", "Books allowed if not sleeping", "Lights dimmed, soft music playing"]}
            dotColor="#378ADD" expandBg="#f0f6fd"
          />

          <SectionHeader label="Afternoon" />
          <Block
            time="2:15" iconBg="#FEF3E2" icon={<IcFork />}
            title="Wake up + snack" sub="Re-energise"
            pillLabel="20 min" pillBg="#FEF3E2" pillColor="#BA7517"
            items={["Gradual wake routine — soft lights first", "Wash face & hands", "Afternoon snack — fruit or crackers"]}
            dotColor="#BA7517"
          />
          <Block
            time="2:35" iconBg="#EEEDFE" icon={<IcPlay c="#7F77DD" />}
            title="Domain reinforcement" sub="Practice & skill-building"
            pillLabel="40 min" pillBg="#EEEDFE" pillColor="#5B55C2"
            items={todayToddler.domainReinforcement}
            dotColor="#5B55C2" expandBg="#faf9ff"
          />
          <Block
            time="3:15" iconBg="#E1F5EE" icon={<IcHill />}
            title="Outdoor / gross motor" sub="Active movement"
            pillLabel="45 min" pillBg="#E1F5EE" pillColor="#3B6D11"
            items={["Structured outdoor game", "Climbing & balancing equipment", "Caregiver-led movement activity"]}
            dotColor="#3B6D11"
          />
          <Block
            time="4:00" iconBg="#E1F5EE" icon={<IcPlay />}
            title="Free play" sub="Child-led exploration"
            pillLabel="60 min" pillBg="#E1F5EE" pillColor="#3B6D11"
            items={todayToddler.freePlay}
            dotColor="#3B6D11"
          />
          <Block
            time="5:00" iconBg="#FDE8F0" icon={<IcList />}
            title="Tidy up + wind-down" sub="Evening routine"
            pillLabel="30 min" pillBg="#FDE8F0" pillColor="#D4537E"
            items={["Clean-up song — everyone helps", "Calm activity — drawing or books", "Daily diary update for families"]}
            dotColor="#D4537E"
          />

          <SectionHeader label="Departure" />
          <Block
            time="5:30" iconBg="#f1efe8" icon={<IcPin />}
            title="Departure prep" sub="Handoff & summary"
            pillLabel="30 min" pillBg="#f1efe8" pillColor="#5f5e5a"
            items={["Child shares one thing from their day", "Artwork & Friday folder ready", "Educator shares learning moments with parent"]}
            dotColor="#888780"
          />
          <Block
            time="6:00" iconBg="#f1efe8" icon={<IcPin />}
            title="Parent pickup" sub="End of day"
            pillLabel="by 6pm" pillBg="#f1efe8" pillColor="#5f5e5a"
            items={["Child says goodbye to friends", "Take home Friday folder (Fridays)", `Share one word summary: "Today we learned ${letter}!"`]}
            dotColor="#888780"
          />
        </>
      )}
    </div>
  );
}
