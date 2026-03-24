import { useState } from "react";
import { Music, Clock, Play, ExternalLink, FileText } from "lucide-react";
import { WeekPlan } from "../../utils/mockData";
import { YogaSection } from "../circle-time/YogaSection";
import { MusicMovementSection } from "../circle-time/MusicMovementSection";
import "../../../styles/circle-time.css";

interface CircleTimeTabProps {
  week: WeekPlan;
  planId?: string;
}

const STATIC_MATERIALS = [
  { id: "days-of-week", title: "Days of the Week", icon: "📅", url: "https://storage.googleapis.com/early-nurturer-planner-assets/static-materials/days_of_the_week.pdf" },
  { id: "months-of-year", title: "Months of the Year", icon: "🗓️", url: "https://storage.googleapis.com/early-nurturer-planner-assets/static-materials/months_of_the_year.pdf" },
  { id: "types-of-weather", title: "Types of Weather", icon: "🌤️", url: "https://storage.googleapis.com/early-nurturer-planner-assets/static-materials/weather.pdf" },
];

// ── Inline SVG icons ───────────────────────────────────────────────────────
const IcMusic  = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7L3 4L7 6L11 4L11 7" stroke="#D4537E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><ellipse cx="3" cy="8" rx="1.5" ry="1" fill="#D4537E"/><ellipse cx="11" cy="8" rx="1.5" ry="1" fill="#D4537E"/></svg>;
const IcWeather= () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="6" r="3" fill="#85B7EB"/><path d="M4 10 Q7 8.5 10 10" stroke="#378ADD" strokeWidth="1" fill="none" strokeLinecap="round"/><path d="M2.5 12 Q7 10 11.5 12" stroke="#B5D4F4" strokeWidth="1" fill="none" strokeLinecap="round"/></svg>;
const IcCalendar=()=> <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="3" width="10" height="9" rx="1.5" stroke="#BA7517" strokeWidth="1.2" fill="none"/><line x1="5" y1="1.5" x2="5" y2="4" stroke="#BA7517" strokeWidth="1.2" strokeLinecap="round"/><line x1="9" y1="1.5" x2="9" y2="4" stroke="#BA7517" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IcClock  = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5" stroke="#D4537E" strokeWidth="1.2" fill="none"/><path d="M7 4L7 7L9.5 9.5" stroke="#D4537E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcSensory= () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5" stroke="#085041" strokeWidth="1.2" fill="none"/><circle cx="7" cy="7" r="2" fill="#085041"/><line x1="7" y1="2.5" x2="7" y2="1" stroke="#085041" strokeWidth="1.2" strokeLinecap="round"/><line x1="7" y1="13" x2="7" y2="11.5" stroke="#085041" strokeWidth="1.2" strokeLinecap="round"/><line x1="2.5" y1="7" x2="1" y2="7" stroke="#085041" strokeWidth="1.2" strokeLinecap="round"/><line x1="13" y1="7" x2="11.5" y2="7" stroke="#085041" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IcColor  = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="4" width="10" height="7" rx="2" fill="#85B7EB"/><rect x="4" y="6" width="6" height="3" rx="1" fill="#B5D4F4"/></svg>;
const IcShape  = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="4.5" stroke="#BA7517" strokeWidth="1.4" fill="none"/></svg>;
const IcCount  = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="4" cy="10" r="1.5" fill="#3B6D11"/><circle cx="7" cy="7" r="1.5" fill="#3B6D11"/><circle cx="10" cy="4" r="1.5" fill="#3B6D11"/></svg>;
const IcBye    = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 10 L7 4 L10 10" stroke="#888780" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><line x1="5.5" y1="8" x2="8.5" y2="8" stroke="#888780" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IcLetter = ({ l }: { l: string }) => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="1.5" width="10" height="11" rx="1.5" fill="#EF9F27"/><text x="7" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#412402" fontFamily="sans-serif">{l}</text></svg>;

// ── Activity row ───────────────────────────────────────────────────────────
const Act = ({ dot, children }: { dot: string; children: React.ReactNode }) => (
  <div className="ct-col-act">
    <span className="ct-col-dot" style={{ background: dot }} />
    <span>{children}</span>
  </div>
);

// ── Note box ───────────────────────────────────────────────────────────────
const Note = ({ children }: { children: React.ReactNode }) => (
  <div className="ct-col-note">{children}</div>
);

// ── Column label ───────────────────────────────────────────────────────────
const Lbl = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <div className="ct-col-lbl" style={{ color }}>{children}</div>
);

// ── Accordion section ──────────────────────────────────────────────────────
interface SecProps {
  num: number;
  numStyle: React.CSSProperties;
  iconBg: string;
  icon: React.ReactNode;
  name: string;
  sub: string;
  tag: string;
  tagStyle: React.CSSProperties;
  daily?: "i" | "t";
  defaultOpen?: boolean;
  split?: boolean;
  children: React.ReactNode;
}

function Sec({ num, numStyle, iconBg, icon, name, sub, tag, tagStyle, daily, defaultOpen = false, split = false, children }: SecProps) {
  const [open, setOpen] = useState(defaultOpen);
  const rowClass = ["ct-sec-row", daily === "i" ? "ct-daily" : daily === "t" ? "ct-daily-t" : ""].filter(Boolean).join(" ");
  const bodyClass = ["ct-sec-body", split ? "ct-split" : ""].filter(Boolean).join(" ");

  return (
    <div className={rowClass}>
      <div className="ct-sec-head" onClick={() => setOpen(o => !o)}>
        <div className="ct-sec-num" style={numStyle}>{num}</div>
        <div className="ct-sec-icon" style={{ background: iconBg }}>{icon}</div>
        <div className="ct-sec-title">
          <div className="ct-sec-name">{name}</div>
          <div className="ct-sec-sub">{sub}</div>
        </div>
        <span className="ct-sec-tag" style={tagStyle}>{tag}</span>
        <span className={`ct-chv${open ? " ct-open" : ""}`}>▼</span>
      </div>
      {open && <div className={bodyClass}>{children}</div>}
    </div>
  );
}

// ── Split column ───────────────────────────────────────────────────────────
const Col = ({ children }: { children: React.ReactNode }) => (
  <div className="ct-split-col">{children}</div>
);

// ── Colour tokens ──────────────────────────────────────────────────────────
const G = { bg: "#E1F5EE", text: "#085041", solid: "#1D9E75" };
const P = { bg: "#EEEDFE", text: "#3C3489", solid: "#7F77DD" };
const neutral: React.CSSProperties = { background: "#f1efe8", color: "#5f5e5a" };

export function CircleTimeTab({ week }: CircleTimeTabProps) {
  const [age, setAge] = useState<"i" | "t">("i");
  const letter   = (week.circleTime.letter ?? "R").toUpperCase();
  const color    = week.circleTime.color  ?? "Blue";
  const shape    = week.circleTime.shape  ?? "Circle";
  const countTo  = week.circleTime.countingTo ?? 5;
  const letterWord = week.circleTime.letterWord ?? "our theme";

  return (
    <div className="ct-wrap space-y-6">

      {/* ── Time badge ── */}
      <div className="rounded-2xl p-4 border theme-transition" style={{ backgroundColor: "var(--theme-background)", borderColor: "var(--theme-primary)" }}>
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-foreground">
          <Clock className="w-4 h-4" style={{ color: "var(--theme-primary)" }} />
          <span>Used Monday–Friday · 8:45 AM · 10–15 minutes</span>
        </div>
      </div>

      {/* ── Age toggle ── */}
      <div className="ct-age-toggle">
        <button className={`ct-at${age === "i" ? " ct-ion" : ""}`} onClick={() => setAge("i")}>Infants 0–12m</button>
        <button className={`ct-at${age === "t" ? " ct-ton" : ""}`} onClick={() => setAge("t")}>Toddlers 1–3y</button>
      </div>

      {/* ══════════════ INFANT ══════════════ */}
      {age === "i" && (
        <div>
          <div className="ct-sbar">
            <span className="ct-sbl">Developmental focus</span>
            <span className="ct-chip ct-chip-i">Sensory exploration</span>
            <span className="ct-sbar-note">Exposure model · simple · repetitive · caregiver-led</span>
          </div>

          <Sec num={1} numStyle={{ background: G.bg, color: G.text }} iconBg="#FBEAF0" icon={<IcMusic/>}
            name="Greeting song" sub={`${week.circleTime.greetingSong.title} · same every day`}
            tag="Daily routine" tagStyle={{ background: G.bg, color: G.text }} daily="i" defaultOpen>
            <Act dot={G.solid}>Hold or rock baby while singing softly</Act>
            <Act dot={G.solid}>Maintain eye contact throughout</Act>
            <Act dot={G.solid}>Gentle sway or bounce to the rhythm</Act>
            <Note>Routine builds trust and security — use the same song every day</Note>
          </Sec>

          <Sec num={2} numStyle={{ background: G.bg, color: G.text }} iconBg="#E6F1FB" icon={<IcWeather/>}
            name="Weather" sub="Simple sensory awareness"
            tag="Exposure" tagStyle={neutral}>
            <Act dot={G.solid}>Point to window and say one word — "Rain!" or "Wet!"</Act>
            <Act dot={G.solid}>Let baby feel a damp cloth — connect sensation to the word</Act>
            <Act dot={G.solid}>Listen to rain sounds together — no explanation needed</Act>
            <Note>No teaching — just exposure. Single words only.</Note>
          </Sec>

          <Sec num={3} numStyle={{ background: G.bg, color: G.text }} iconBg="#FAEEDA" icon={<IcCalendar/>}
            name="Days of the week" sub="Sound & rhythm exposure"
            tag="Exposure" tagStyle={neutral}>
            <Act dot={G.solid}>Sing or chant the days slowly in a sing-song voice</Act>
            <Act dot={G.solid}>Tap baby's hand on each day — rhythm and touch</Act>
            <Act dot={G.solid}>Point to calendar poster — visual tracking opportunity</Act>
            <Note>Infants absorb rhythm and sound patterns — not the actual days. That's ok.</Note>
          </Sec>

          <Sec num={4} numStyle={{ background: G.bg, color: G.text }} iconBg="#FBEAF0" icon={<IcClock/>}
            name="Months of the year" sub="Language rhythm exposure"
            tag="Exposure" tagStyle={neutral}>
            <Act dot={G.solid}>Chant month names to a simple beat</Act>
            <Act dot={G.solid}>Clap or bounce on each syllable</Act>
            <Note>Goal is auditory rhythm, not memorization. Keep it musical.</Note>
          </Sec>

          <Sec num={5} numStyle={{ background: G.solid, color: "#fff" }} iconBg="#9FE1CB" icon={<IcSensory/>}
            name="Sensory exploration · main focus" sub="Visual tracking — changes daily (Day 1–5)"
            tag="Main · changes daily" tagStyle={{ background: G.solid, color: "#fff" }} daily="i" defaultOpen split>
            <Col>
              <Lbl color="#0F6E56">This week's activity</Lbl>
              <Act dot={G.solid}>Day 1: Track B&amp;W card left → right</Act>
              <Act dot={G.solid}>Day 2: Track card up → down</Act>
              <Act dot={G.solid}>Day 3: Track caregiver's face</Act>
              <Act dot={G.solid}>Day 4: Track high-contrast toy</Act>
              <Act dot={G.solid}>Day 5: Tracking + voice together</Act>
            </Col>
            <Col>
              <Lbl color="#888">How to do it</Lbl>
              <Act dot="#d3d1c7">Hold object 12" from baby's face</Act>
              <Act dot="#d3d1c7">Move slowly — pause when baby tracks</Act>
              <Act dot="#d3d1c7">Smile and narrate softly</Act>
              <Act dot="#d3d1c7">Stop if baby looks away — no pressure</Act>
            </Col>
          </Sec>

          <Sec num={6} numStyle={{ background: G.bg, color: G.text }} iconBg="#E6F1FB" icon={<IcColor/>}
            name={`Color · ${color}`} sub="Touch and name"
            tag="Exposure" tagStyle={neutral}>
            <Act dot={G.solid}>Show {color.toLowerCase()} fabric swatch — let baby touch it</Act>
            <Act dot={G.solid}>Say "{color.toLowerCase()}" calmly as they feel it</Act>
            <Act dot={G.solid}>Connect to theme — "{color} is the color of the week"</Act>
            <Note>Tactile + auditory — no quiz, no response needed</Note>
          </Sec>

          <Sec num={7} numStyle={{ background: G.bg, color: G.text }} iconBg="#FAEEDA" icon={<IcShape/>}
            name={`Shape · ${shape}`} sub="Visual & tactile exposure"
            tag="Exposure" tagStyle={neutral}>
            <Act dot={G.solid}>Show a {shape.toLowerCase()} object — a ball, ring, or card</Act>
            <Act dot={G.solid}>Trace the edge with baby's finger</Act>
            <Act dot={G.solid}>Say "{shape.toLowerCase()}" — connect to the theme</Act>
            <Note>Shape recognition begins with touch — not visual memorization</Note>
          </Sec>

          <Sec num={8} numStyle={{ background: G.bg, color: G.text }} iconBg="#EAF3DE" icon={<IcCount/>}
            name={`Counting · 1 to ${countTo}`} sub="Rhythm & touch"
            tag="Exposure" tagStyle={neutral}>
            <Act dot={G.solid}>Tap baby's fingers gently — one tap per count</Act>
            <Act dot={G.solid}>Count in a slow sing-song voice: "One… two… three…"</Act>
            <Act dot={G.solid}>Pause after {countTo} — smile and repeat</Act>
            <Note>Counting rhythm builds number sense — no understanding expected yet</Note>
          </Sec>

          <Sec num={9} numStyle={{ background: G.bg, color: G.text }} iconBg="#F1EFE8" icon={<IcBye/>}
            name="Goodbye song" sub="Calm close · same every day"
            tag="Daily routine" tagStyle={{ background: G.bg, color: G.text }} daily="i" defaultOpen>
            <Act dot={G.solid}>Lower voice and slow movements to signal close</Act>
            <Act dot={G.solid}>Wave baby's hand during the song</Act>
            <Act dot={G.solid}>Say "all done" with a smile — same words every day</Act>
            <Note>Predictable endings feel safe for infants — consistency is the goal</Note>
          </Sec>
        </div>
      )}

      {/* ══════════════ TODDLER ══════════════ */}
      {age === "t" && (
        <div>
          <div className="ct-sbar">
            <span className="ct-sbl">Active domains</span>
            <span className="ct-chip ct-chip-t">Language development</span>
            <span className="ct-chip ct-chip-t">Social-emotional growth</span>
            <span className="ct-sbar-note">Practice model · goal-oriented · child-participatory</span>
          </div>

          <Sec num={1} numStyle={{ background: P.bg, color: P.text }} iconBg="#FBEAF0" icon={<IcMusic/>}
            name="Greeting song" sub={`${week.circleTime.greetingSong.title} · clap & move`}
            tag="Daily routine" tagStyle={{ background: P.bg, color: P.text }} daily="t" defaultOpen split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Clap and move to the song together</Act>
              <Act dot={P.solid}>Call each child's name — they wave back</Act>
              <Act dot={P.solid}>Encourage singing along</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Language: name recognition, responding</Act>
              <Act dot="#d3d1c7">Social-emotional: belonging, community</Act>
            </Col>
          </Sec>

          <Sec num={2} numStyle={{ background: P.bg, color: P.text }} iconBg="#E6F1FB" icon={<IcWeather/>}
            name="Weather" sub="Observe, name, describe"
            tag="Discussion" tagStyle={neutral} split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Look outside — "What do you see?"</Act>
              <Act dot={P.solid}>Name the weather: rainy, cloudy, sunny</Act>
              <Act dot={P.solid}>Point to weather poster and find the match</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Language: vocabulary, describing</Act>
              <Act dot="#d3d1c7">Cognitive: observation, matching</Act>
            </Col>
          </Sec>

          <Sec num={3} numStyle={{ background: P.bg, color: P.text }} iconBg="#FAEEDA" icon={<IcCalendar/>}
            name="Days of the week" sub="Today is Monday"
            tag="Calendar" tagStyle={neutral} split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Sing the days of the week song together</Act>
              <Act dot={P.solid}>Ask "What day is today?" — point to calendar</Act>
              <Act dot={P.solid}>Cross off yesterday — "that was Sunday"</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Language: sequencing, recall</Act>
              <Act dot="#d3d1c7">Cognitive: time concepts, memory</Act>
            </Col>
          </Sec>

          <Sec num={4} numStyle={{ background: P.bg, color: P.text }} iconBg="#FBEAF0" icon={<IcClock/>}
            name="Months of the year" sub="Chant & point to current month"
            tag="Calendar" tagStyle={neutral} split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Chant all 12 months together</Act>
              <Act dot={P.solid}>Point to current month on calendar</Act>
              <Act dot={P.solid}>Connect to theme: "This month is special!"</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Language: chant, vocabulary</Act>
              <Act dot="#d3d1c7">Cognitive: sequencing, time</Act>
            </Col>
          </Sec>

          <Sec num={5} numStyle={{ background: P.solid, color: "#fff" }} iconBg="#FAEEDA" icon={<IcLetter l={letter}/>}
            name={`Letter of the week · ${letter}`} sub="Language development domain"
            tag="Active domain" tagStyle={{ background: P.solid, color: "#fff" }} daily="t" defaultOpen split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Show large letter {letter} card — say the sound together</Act>
              <Act dot={P.solid}>Trace {letter} with finger — "{letter} for {letterWord}!"</Act>
              <Act dot={P.solid}>Find {letter} in the room — label hunt</Act>
              <Act dot={P.solid}>Name more {letter} words together</Act>
            </Col>
            <Col>
              <Lbl color="#888">Infant parallel</Lbl>
              <Act dot="#d3d1c7">Show letter card as visual stimulus</Act>
              <Act dot="#d3d1c7">Say "{letter}" with exaggerated mouth movement</Act>
              <Act dot="#d3d1c7">High-contrast card doubles as tracking tool</Act>
            </Col>
          </Sec>

          <Sec num={6} numStyle={{ background: P.bg, color: P.text }} iconBg="#E6F1FB" icon={<IcColor/>}
            name={`Color of the week · ${color}`} sub="Identify, sort, name"
            tag="Theme focus" tagStyle={neutral} split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Show {color.toLowerCase()} objects — "What color is this?"</Act>
              <Act dot={P.solid}>Sort {color.toLowerCase()} vs non-{color.toLowerCase()} items</Act>
              <Act dot={P.solid}>Find something {color.toLowerCase()} in the room</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Cognitive: classification, sorting</Act>
              <Act dot="#d3d1c7">Language: naming, describing</Act>
            </Col>
          </Sec>

          <Sec num={7} numStyle={{ background: P.bg, color: P.text }} iconBg="#FAEEDA" icon={<IcShape/>}
            name={`Shape of the week · ${shape}`} sub="Trace, draw, find"
            tag="Theme focus" tagStyle={neutral} split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Draw {shape.toLowerCase()} in the air with finger</Act>
              <Act dot={P.solid}>Find {shape.toLowerCase()}s in the room</Act>
              <Act dot={P.solid}>Trace {shape.toLowerCase()} on paper or whiteboard</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Physical: fine motor, drawing</Act>
              <Act dot="#d3d1c7">Cognitive: shape recognition</Act>
            </Col>
          </Sec>

          <Sec num={8} numStyle={{ background: P.bg, color: P.text }} iconBg="#EAF3DE" icon={<IcCount/>}
            name={`Counting · 1 to ${countTo}`} sub="Count objects, fingers, and more"
            tag="Theme focus" tagStyle={neutral} split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Count theme objects laid on the floor</Act>
              <Act dot={P.solid}>Hold up fingers — count together out loud</Act>
              <Act dot={P.solid}>"How many do you see?" — point and count</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Cognitive: number sense, one-to-one</Act>
              <Act dot="#d3d1c7">Language: number words, sequence</Act>
            </Col>
          </Sec>

          <Sec num={9} numStyle={{ background: P.bg, color: P.text }} iconBg="#F1EFE8" icon={<IcBye/>}
            name="Goodbye song" sub="Until We Meet Again · wave together"
            tag="Daily routine" tagStyle={{ background: P.bg, color: P.text }} daily="t" defaultOpen split>
            <Col>
              <Lbl color="#534AB7">Toddler activity</Lbl>
              <Act dot={P.solid}>Sing together — encourage full participation</Act>
              <Act dot={P.solid}>Wave to each friend by name</Act>
              <Act dot={P.solid}>"See you tomorrow — what day will that be?"</Act>
            </Col>
            <Col>
              <Lbl color="#888">Domain connection</Lbl>
              <Act dot="#d3d1c7">Social-emotional: closure, community</Act>
              <Act dot="#d3d1c7">Language: recall, anticipation</Act>
            </Col>
          </Sec>
        </div>
      )}

      {/* ── Featured Songs ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="p-4 border-b theme-transition" style={{ backgroundColor: "var(--theme-accent-light)", borderColor: "var(--theme-accent)" }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5" style={{ color: "var(--theme-accent)" }} />
                <h3 className="font-medium text-foreground">Greeting Song</h3>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Play className="w-3.5 h-3.5" /><span>{week.circleTime.greetingSong.duration}</span>
              </div>
            </div>
            <p className="text-sm text-foreground">{week.circleTime.greetingSong.title}</p>
          </div>
          <div className="aspect-video bg-muted">
            <iframe width="100%" height="100%" src={week.circleTime.greetingSong.videoUrl}
              title={week.circleTime.greetingSong.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen className="w-full h-full" />
          </div>
          <div className="p-4 bg-muted/5">
            <p className="text-xs font-medium text-muted-foreground mb-2">Educator Script</p>
            <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">{week.circleTime.greetingSong.script}</pre>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="bg-secondary/20 p-4 border-b border-secondary/30">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-secondary" />
                <h3 className="font-medium text-foreground">Goodbye Song</h3>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Play className="w-3.5 h-3.5" /><span>{week.circleTime.goodbyeSong.duration}</span>
              </div>
            </div>
            <p className="text-sm text-foreground">{week.circleTime.goodbyeSong.title}</p>
          </div>
          <div className="aspect-video bg-muted">
            <iframe width="100%" height="100%" src={week.circleTime.goodbyeSong.videoUrl}
              title={week.circleTime.goodbyeSong.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen className="w-full h-full" />
          </div>
          <div className="p-4 bg-muted/5">
            <p className="text-xs font-medium text-muted-foreground mb-2">Educator Script</p>
            <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">{week.circleTime.goodbyeSong.script}</pre>
          </div>
        </div>
      </div>

      {/* ── Yoga ── */}
      <div>
        <h2 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
          <span>🧘</span><span>Yoga & Mindful Movement</span>
        </h2>
        <YogaSection poses={week.circleTime.yogaPoses} />
      </div>

      {/* ── Music & Movement ── */}
      <div>
        <h2 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
          <span>🎵</span><span>Music & Movement</span>
        </h2>
        <MusicMovementSection videos={week.circleTime.musicMovementVideos} />
      </div>

      {/* ── Daily Fundamentals ── */}
      <div>
        <h2 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5" style={{ color: "var(--theme-primary)" }} />
          <span>Daily Fundamentals</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATIC_MATERIALS.map((mat) => (
            <a key={mat.id} href={mat.url} target="_blank" rel="noopener noreferrer"
              className="group bg-white rounded-2xl shadow-sm border border-border p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
              <span className="text-3xl">{mat.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm truncate">{mat.title}</p>
                <p className="text-xs text-muted-foreground">Universal poster</p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
