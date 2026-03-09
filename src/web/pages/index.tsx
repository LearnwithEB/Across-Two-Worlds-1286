import { useState, useEffect, useRef } from 'react';
import {
  Users, ShieldCheck, Sparkles, Instagram, ArrowDown, Zap,
  BookOpen, Activity, FileText, Presentation, Terminal, Cpu,
  Quote, ChevronRight, MapPin, RotateCcw,
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';

// ─── ATOMS ─────────────────────────────────────────────────────────────────────

const HalftoneBg = ({ color = "#ef4444", opacity = 0.06 }: { color?: string; opacity?: number }) => (
  <div className="absolute inset-0 pointer-events-none" style={{
    backgroundImage: `radial-gradient(circle, ${color} 1.5px, transparent 1.5px)`,
    backgroundSize: '28px 28px', opacity,
  }} />
);

const BlueprintGrid = () => (
  <div className="absolute inset-0 pointer-events-none" style={{
    backgroundImage: `linear-gradient(rgba(96,165,250,0.04) 1px, transparent 1px),linear-gradient(90deg, rgba(96,165,250,0.04) 1px, transparent 1px)`,
    backgroundSize: '60px 60px',
  }} />
);

const BridgeArch = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 90 Q100 10 190 90" />
    <line x1="10" y1="90" x2="190" y2="90" />
    <line x1="55" y1="55" x2="55" y2="90" strokeDasharray="4 3" />
    <line x1="100" y1="30" x2="100" y2="90" strokeDasharray="4 3" />
    <line x1="145" y1="55" x2="145" y2="90" strokeDasharray="4 3" />
    <line x1="10" y1="90" x2="10" y2="100" /><line x1="190" y1="90" x2="190" y2="100" />
  </svg>
);

const BridgeIcon = ({ className = "", size = 24 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 21c3 0 3-7 9-7s6 7 9 7" />
    <path d="M3 8c3 0 3 7 9 7s6-7 9-7" />
    <path d="M3 14h18" />
  </svg>
);

// ─── CURSOR GLOW ───────────────────────────────────────────────────────────────
const CursorGlow = ({ mode }: { mode: string }) => {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  useEffect(() => {
    const h = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);
  const color = mode === 'student' ? '220,38,38' : '217,119,6';
  return (
    <div className="fixed inset-0 pointer-events-none z-0" style={{
      background: `radial-gradient(600px at ${pos.x}px ${pos.y}px, rgba(${color},0.07), transparent 80%)`,
      transition: 'background 0.08s ease',
    }} />
  );
};

// ─── COUNTER ───────────────────────────────────────────────────────────────────
const Counter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let n = 0;
    const step = Math.ceil(target / 40);
    const iv = setInterval(() => { n += step; if (n >= target) { setCount(target); clearInterval(iv); } else setCount(n); }, 30);
    return () => clearInterval(iv);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
};

// ─── VIEW TOGGLE ───────────────────────────────────────────────────────────────
const ViewToggle = ({ mode, setMode }: { mode: string; setMode: (m: string) => void }) => (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] w-[calc(100vw-24px)] sm:w-auto max-w-sm sm:max-w-none">
    <div className="relative p-1 rounded-2xl bg-[#0a0a0a]/95 border border-white/10 backdrop-blur-2xl flex shadow-2xl shadow-black/60 w-full sm:w-auto">
      <motion.div
        className={`absolute top-1 h-[calc(100%-8px)] rounded-xl ${mode === 'student' ? 'bg-red-600' : 'bg-amber-600'}`}
        style={{ width: 'calc(50% - 4px)' }}
        animate={{ left: mode === 'student' ? '4px' : 'calc(50%)' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />
      <button onClick={() => setMode('student')} className={`relative z-10 px-5 sm:px-7 py-3 rounded-xl text-[10px] sm:text-[11px] font-black tracking-[0.15em] transition-colors flex items-center gap-2.5 ${mode === 'student' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}>
        <Zap size={12} /> STUDENT MODE
      </button>
      <button onClick={() => setMode('facilitator')} className={`relative z-10 px-7 py-3 rounded-xl text-[10px] font-black tracking-[0.18em] transition-colors flex items-center gap-2.5 ${mode === 'facilitator' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}>
        <ShieldCheck size={12} /> FACILITATOR MODE
      </button>
    </div>
  </div>
);

// ─── MARQUEE ───────────────────────────────────────────────────────────────────
const Marquee = ({ items, reverse = false }: { items: string[]; reverse?: boolean }) => (
  <div className="relative overflow-hidden w-full">
    <div className={`flex whitespace-nowrap ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
      {[...items, ...items].map((item, i) => (
        <span key={i} className="inline-flex items-center gap-5 px-5 text-xs font-black tracking-[0.22em] uppercase text-white/40">
          {item} <span className="text-red-500 text-base leading-none">✦</span>
        </span>
      ))}
    </div>
  </div>
);

// ─── SCRIPTURE BLOCK ───────────────────────────────────────────────────────────
const ScriptureBlock = ({ verse, reference, color = "amber" }: { verse: string; reference: string; color?: string }) => {
  const colorMap: Record<string, { bg: string; border: string; accent: string; quote: string }> = {
    red:     { bg: 'bg-red-950/40',     border: 'border-red-500/30',     accent: 'text-red-400',     quote: 'text-red-500/50' },
    purple:  { bg: 'bg-purple-950/40',  border: 'border-purple-500/30',  accent: 'text-purple-400',  quote: 'text-purple-500/50' },
    emerald: { bg: 'bg-emerald-950/40', border: 'border-emerald-500/30', accent: 'text-emerald-400', quote: 'text-emerald-500/50' },
    blue:    { bg: 'bg-blue-950/40',    border: 'border-blue-500/30',    accent: 'text-blue-400',    quote: 'text-blue-500/50' },
    amber:   { bg: 'bg-amber-950/40',   border: 'border-amber-500/30',   accent: 'text-amber-400',   quote: 'text-amber-500/50' },
  };
  const t = colorMap[color] ?? colorMap.amber;
  return (
    <div className={`relative p-8 rounded-3xl border overflow-hidden ${t.bg} ${t.border}`}>
      <Quote size={32} className={`mb-5 ${t.quote}`} />
      <p className={`text-xl md:text-2xl font-black leading-snug mb-4 tracking-tight ${t.accent}`}>
        &ldquo;{verse}&rdquo;
      </p>
      <div className="text-xs font-black tracking-[0.35em] uppercase text-white/55">{reference}</div>
    </div>
  );
};

// ─── SCRIPTURE PANEL — multi-verse per section ─────────────────────────────────
type ScriptureEntry = { verse: string; reference: string; note?: string };
const ScripturePanel = ({ verses, color = "amber" }: { verses: ScriptureEntry[]; color?: string }) => {
  const colorMap: Record<string, { border: string; accent: string; notebg: string; notetext: string }> = {
    red:     { border: 'border-red-500/20',     accent: 'text-red-400',     notebg: 'bg-red-500/8',     notetext: 'text-red-300/90' },
    purple:  { border: 'border-purple-500/20',  accent: 'text-purple-400',  notebg: 'bg-purple-500/8',  notetext: 'text-purple-300/90' },
    emerald: { border: 'border-emerald-500/20', accent: 'text-emerald-400', notebg: 'bg-emerald-500/8', notetext: 'text-emerald-300/90' },
    blue:    { border: 'border-blue-500/20',    accent: 'text-blue-400',    notebg: 'bg-blue-500/8',    notetext: 'text-blue-300/90' },
    amber:   { border: 'border-amber-500/20',   accent: 'text-amber-400',   notebg: 'bg-amber-500/8',   notetext: 'text-amber-300/90' },
  };
  const t = colorMap[color] ?? colorMap.amber;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className={`rounded-3xl border divide-y divide-white/8 overflow-hidden ${t.border}`}>
      {verses.map((v, i) => (
        <div key={i} className="p-7 bg-black/30 hover:bg-black/50 transition-colors">
          <p className={`text-xl md:text-2xl font-black leading-snug mb-2 italic ${t.accent}`}>
            &ldquo;{v.verse}&rdquo;
          </p>
          <div className="text-[11px] font-black tracking-[0.3em] uppercase text-white/50 mb-2">{v.reference}</div>
          {v.note && <p className={`text-sm leading-relaxed mt-3 pl-4 border-l-2 border-white/30 ${t.notetext}`}>{v.note}</p>}
        </div>
      ))}
    </motion.div>
  );
};

// ─── SECTION HEADER ────────────────────────────────────────────────────────────
const SectionHeader = ({ label, title, sub, color = "red" }: { label: string; title: React.ReactNode; sub?: string; color?: string }) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 sm:mb-16 md:mb-20">
    <div className={`inline-flex items-center gap-2 text-[11px] font-black tracking-[0.35em] uppercase mb-5 ${
      color === 'red' ? 'text-red-400' : color === 'purple' ? 'text-purple-400' :
      color === 'emerald' ? 'text-emerald-400' : color === 'blue' ? 'text-blue-400' : 'text-amber-400'
    }`}>
      <div className={`h-px w-8 ${
        color === 'red' ? 'bg-red-500' : color === 'purple' ? 'bg-purple-500' :
        color === 'emerald' ? 'bg-emerald-500' : color === 'blue' ? 'bg-blue-500' : 'bg-amber-500'
      }`} />
      {label}
    </div>
    <h2 className="font-display text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tight leading-[0.92] uppercase italic mb-5">{title}</h2>
    {sub && <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-3xl font-medium">{sub}</p>}
  </motion.div>
);

// ─── STUDENT VOICE CARD ────────────────────────────────────────────────────────
const VoiceCard = ({ quote, tag, featured = false, delay = 0 }: { quote: string; tag: string; featured?: boolean; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.55 }} viewport={{ once: true }}
    className={`relative p-7 rounded-3xl overflow-hidden ${featured
      ? 'bg-gradient-to-br from-red-950/80 to-purple-950/80 border border-red-500/30'
      : 'bg-white/[0.04] border border-white/10 hover:border-white/18 transition-all'
    }`}
  >
    {featured && <HalftoneBg color="#ef4444" opacity={0.06} />}
    <div className="relative z-10">
      <Quote size={28} className={`mb-5 ${featured ? 'text-red-500/70' : 'text-white/15'}`} />
      <p className="text-slate-200 text-base md:text-lg leading-relaxed mb-5 italic">"{quote}"</p>
      <div className={`text-[12px] font-black tracking-[0.15em] uppercase ${featured ? 'text-red-400' : 'text-slate-400'}`}>{tag}</div>
    </div>
  </motion.div>
);

// ─── BE THE BRIDGE APP ─────────────────────────────────────────────────────────
const giftData: Record<string, {
  career: string; kingdomAngle: string; scripture: string;
  deResources: string; orgs: string[]; paperprompt: string;
}> = {
  Finance: {
    career: "Investment Analyst · Financial Planner · CPA · Entrepreneur · Stock Trader",
    kingdomAngle: "Stewardship is a Kingdom value. Proverbs 21:20 — the wise store up resources. Build wealth to serve, not to hoard. Your spreadsheet is a sermon on faithfulness.",
    scripture: "\"Wealth gained hastily will dwindle, but whoever gathers little by little will increase it.\" — Proverbs 13:11",
    deResources: "Junior Achievement of Delaware (JA.com) · Delaware Small Business Development Center · Wilmington SCORE Chapter",
    orgs: ["Junior Achievement DE", "DSBC", "Wilmington SCORE"],
    paperprompt: 'Paper trading guides + Build Wealth to Serve mission',
  },
  Architecture: {
    career: "Urban Designer · Civil Engineer · Real Estate Developer · Construction PM · Structural Engineer",
    kingdomAngle: "God was the first Architect. Genesis 1 — structure before habitation. Bridges crossing deep water need deep foundations. AutoCAD is your blueprint; Jesus is your load-bearing wall.",
    scripture: "\"By wisdom a house is built, and through understanding it is established.\" — Proverbs 24:3",
    deResources: "ACE Mentor Program (New Castle) · UD Architecture Dept · Urban Promise Wilmington",
    orgs: ["ACE Mentor Program", "UD Architecture", "Urban Promise"],
    paperprompt: 'AutoCAD resources + God was the first Architect - theological framing',
  },
  "Visual Arts": {
    career: "Graphic Designer · Illustrator · Photographer · Film Director · Brand Strategist",
    kingdomAngle: "Every image carries a worldview. Matthew 5:14 — you are the light of the world. A town on a hill cannot be hidden. Use your portfolio to depict hope, identity, and truth in a world of distortion.",
    scripture: "\"You are the light of the world. A town built on a hill cannot be hidden.\" — Matthew 5:14",
    deResources: "Delaware College of Art & Design · Grand Opera House Arts Pathways · Delaware Art Museum",
    orgs: ["DCAD", "Grand Opera House", "Delaware Art Museum"],
    paperprompt: 'Portfolio builder + You are the light of the world - integration',
  },
  Music: {
    career: "Producer · Songwriter · Audio Engineer · Music Therapist · A&R",
    kingdomAngle: "Music moves before words land. David used it to shift atmospheres and minister to kings. Your playlist is pastoral care. Your melody is a bridge across emotional walls.",
    scripture: "\"Sing to him a new song; play skillfully, and shout for joy.\" — Psalm 33:3",
    deResources: "Christina Cultural Arts Center · Cab Calloway School of the Arts · Delaware Symphony Orchestra",
    orgs: ["Christina Cultural Arts", "Cab Calloway School", "DE Symphony"],
    paperprompt: "Music theory + worship-to-career pathway resources",
  },
  Tech: {
    career: "Software Engineer · Cybersecurity Analyst · AI Developer · UX Designer · Systems Architect",
    kingdomAngle: "Technology is a bridge by nature — it connects people who couldn't connect before. EB built this app live in front of 40 students using Claude AI. Build with Kingdom intent and the tools become testimonies.",
    scripture: "\"Whatever you do, work at it with all your heart, as working for the Lord.\" — Colossians 3:23",
    deResources: "Zip Code Wilmington · University of Delaware CS Dept · Delaware Technical Community College",
    orgs: ["Zip Code Wilmington", "UD CS Dept", "Delaware Tech CC"],
    paperprompt: 'Full-stack dev path + technology as bridge ministry framework',
  },
  Sports: {
    career: "Athletic Trainer · Sports Agent · Coach · Sports Medicine · Sports Media · Recruiter",
    kingdomAngle: "Your discipline on the field is a testimony. 1 Corinthians 9:25 — every athlete exercises self-control in all things. Lead your team beyond the scoreboard. The locker room is your mission field.",
    scripture: "\"I can do all things through Christ who strengthens me.\" — Philippians 4:13",
    deResources: "YMCA Black Achievers Program · Delaware Interscholastic Athletic Association · UD Athletics",
    orgs: ["YMCA Black Achievers", "DIAA", "UD Athletics"],
    paperprompt: "Leadership pipeline + sports ministry resources",
  },
};

const BeTheBridgeApp = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const result = selected ? giftData[selected] : null;

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-[#030308]" id="be-the-bridge-app">
      <BlueprintGrid />
      <HalftoneBg color="#8b5cf6" opacity={0.025} />
      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">

        <SectionHeader
          label="Built Live in Session · Claude AI"
          title={<>BE THE<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-500">BRIDGE</span></>}
          sub='40 students. One session. EB opened Claude AI and said: "Build a web app for these kids based on their gifts — and show them how to share the Gospel through each one." Students named it. This is it.'
          color="purple"
        />

        {/* The prompt slide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-10 rounded-2xl overflow-hidden border border-white/8"
        >
          <img src="/slide-livebuild.png" alt="The Live Build Prompt" className="w-full block" />
        </motion.div>

        {/* App UI */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
          className="rounded-[2.5rem] bg-[#080812] border border-white/12 overflow-hidden shadow-2xl shadow-black/80"
        >
          {/* App chrome */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-black/40">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-amber-400/70" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
            <div className="flex-1 mx-4">
              <div className="bg-white/5 rounded-lg px-4 py-1.5 text-[10px] font-mono text-slate-500 text-center">
                be-the-bridge.app · <span className="text-purple-400">New Castle, DE</span>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-10">
            <div className="text-[11px] font-black text-slate-400 tracking-[0.3em] uppercase mb-4">// SELECT YOUR GIFT FIELD</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3 mb-8">
              {Object.keys(giftData).map((gift) => (
                <button key={gift} onClick={() => setSelected(selected === gift ? null : gift)}
                  className={`py-3 px-3 rounded-xl text-[11px] font-black uppercase tracking-tight transition-all border ${
                    selected === gift
                      ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/20 scale-[1.04]'
                      : 'bg-white/3 border-white/8 text-slate-500 hover:text-white hover:border-white/20'
                  }`}
                >
                  {gift}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {!selected ? (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="py-14 text-center border border-dashed border-white/8 rounded-2xl"
                >
                  <div className="text-3xl mb-3">🌉</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Choose your field above to see your pathway</div>
                </motion.div>
              ) : result && (
                <motion.div key={selected} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }} className="space-y-4"
                >
                  <div className="bg-black/60 rounded-xl p-4 border border-purple-500/15 font-mono">
                    <div className="text-xs text-purple-400 mb-1">&gt; mapping_gift({selected.toLowerCase()}) <span className="animate-pulse">_</span></div>
                    <div className="text-xs text-emerald-400">✓ Kingdom pathways loaded · New Castle, DE · March 8, 2026</div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-blue-950/30 border border-blue-500/20">
                      <div className="text-[11px] font-black text-blue-400 tracking-[0.25em] uppercase mb-3">Career Pathways</div>
                      <p className="text-slate-300 text-sm leading-relaxed">{result.career}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-amber-950/30 border border-amber-500/20">
                      <div className="text-[11px] font-black text-amber-400 tracking-[0.25em] uppercase mb-3">Kingdom Angle</div>
                      <p className="text-slate-300 text-sm leading-relaxed sm:italic">{result.kingdomAngle}</p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-purple-900/20 border border-purple-500/15">
                    <div className="text-[11px] font-black text-purple-400 tracking-[0.25em] uppercase mb-2 flex items-center gap-2">
                      <Quote size={10} /> Scripture Foundation
                    </div>
                    <p className="text-slate-300 text-sm italic leading-relaxed">{result.scripture}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/15">
                    <div className="text-[11px] font-black text-emerald-400 tracking-[0.25em] uppercase mb-3 flex items-center gap-2">
                      <MapPin size={10} /> Delaware Resources
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">{result.deResources}</p>
                    <div className="flex flex-wrap gap-2">
                      {result.orgs.map(org => (
                        <span key={org} className="px-3 py-1 rounded-full bg-white/5 border border-white/8 text-[10px] font-bold text-slate-400 uppercase">{org}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-1 p-4 rounded-xl bg-white/3 border border-white/6 text-[11px] font-mono text-slate-500">
                      // Version 1.0 note from the slide: <span className="text-slate-400">{result.paperprompt}</span>
                    </div>
                    <button onClick={() => setSelected(null)} className="px-4 rounded-xl bg-white/5 border border-white/8 text-slate-500 hover:text-white transition-colors">
                      <RotateCcw size={14} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <p className="text-center text-[10px] font-black text-slate-600 uppercase tracking-widest mt-6">
          Named by students · Built with Claude AI · Victory Elevate · March 8, 2026
        </p>
      </div>
    </section>
  );
};

// ─── STUDENT MODE ──────────────────────────────────────────────────────────────
const StudentMode = () => {
  const babylonTraits = ["Cancel Culture", "Gossip", "Backstabbing", "Isolation", "Fake friendships", "Going along to get along"];
  const kingdomTraits = ["Peace", "Love", "Truth", "Eternity", "Courage to speak up", "Showing up when it costs"];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="space-y-0">

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 1 — THE DUALITY: Babylon vs. The Kingdom
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        {/* Full-bleed split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 min-h-[50vh] sm:min-h-[70vh]">
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} viewport={{ once: true }}
            className="relative bg-gradient-to-br from-[#1c0404] to-[#0a0002] border-b sm:border-b-0 sm:border-r border-white/5 p-6 sm:p-10 lg:p-16 flex flex-col justify-between overflow-hidden"
          >
            <HalftoneBg color="#ef4444" opacity={0.09} />
            <div className="absolute bottom-0 left-0 w-96 h-80 rounded-full blur-[120px] bg-red-700/25 pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/25 text-[11px] font-black text-red-400 tracking-[0.25em] uppercase mb-6">Shore A</div>
              <h3 className="font-display text-[14vw] sm:text-[10vw] lg:text-[7vw] font-black text-red-500 tracking-normal leading-[0.92] uppercase italic">BABYLON</h3>
              <p className="text-slate-400 text-base leading-relaxed mt-4 max-w-xs">
                The system of the world. The group chat making fun of the kid failing AP Calculus. The fake friends who smile in your face but talk behind your back. A culture built on shifting sand.
              </p>
            </div>
            <div className="relative z-10 grid grid-cols-1 xs:grid-cols-2 gap-2 mt-6 sm:mt-10">
              {babylonTraits.map((t, i) => (
                <motion.div key={t} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.06 }} viewport={{ once: true }}
                  className="flex items-center gap-2 text-sm md:text-base text-slate-300">
                  <span className="w-4 h-4 rounded-full bg-red-600/15 flex items-center justify-center text-red-500 text-[9px] font-black shrink-0">—</span>
                  {t}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} viewport={{ once: true }}
            className="relative bg-gradient-to-bl from-[#041408] to-[#020602] p-6 sm:p-10 lg:p-16 flex flex-col justify-between overflow-hidden"
          >
            <HalftoneBg color="#10b981" opacity={0.06} />
            <div className="absolute bottom-0 right-0 w-96 h-80 rounded-full blur-[120px] bg-emerald-700/20 pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/15 border border-emerald-500/25 text-[11px] font-black text-emerald-400 tracking-[0.25em] uppercase mb-6">Shore B</div>
              <h3 className="font-display text-[14vw] sm:text-[10vw] lg:text-[7vw] font-black text-emerald-400 tracking-normal leading-[0.92] uppercase italic">KINGDOM</h3>
              <p className="text-slate-400 text-base leading-relaxed mt-4 max-w-xs">
                The reality of God's design. Offering words of encouragement to the kid failing class. Taking a leap of faith to FaceTime a friend who just lost their dog and praying for them. A culture built on solid rock.
              </p>
            </div>
            <div className="relative z-10 grid grid-cols-1 xs:grid-cols-2 gap-2 mt-6 sm:mt-10">
              {kingdomTraits.map((t, i) => (
                <motion.div key={t} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.06 }} viewport={{ once: true }}
                  className="flex items-center gap-2 text-sm md:text-base text-slate-300">
                  <span className="w-4 h-4 rounded-full bg-emerald-600/15 flex items-center justify-center text-emerald-400 text-[9px] font-black shrink-0">✓</span>
                  {t}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Purple bridge strip */}
        <div className="relative bg-[#0d0015] border-y border-purple-900/30 py-6 px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-4 overflow-hidden">
          <HalftoneBg color="#a855f7" opacity={0.05} />
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-purple-500/15 hidden md:block" />
          <div className="relative z-10 flex items-center gap-4">
            <BridgeIcon className="text-purple-400 shrink-0" size={26} />
            <span className="text-white font-black text-sm md:text-base uppercase tracking-widest">You Are The Bridge</span>
          </div>
          <div className="relative z-10 text-center md:text-right">
            <div className="text-[11px] font-black text-purple-400 tracking-[0.25em] uppercase">John 14:6</div>
            <div className="text-sm text-slate-400 italic mt-0.5">"I am the way and the truth and the life. No one comes to the Father except through me."</div>
          </div>
        </div>

        {/* Student voice from room — on duality */}
        <div className="bg-[#050505] py-16 px-6 lg:px-12">
          <div className="max-w-5xl mx-auto space-y-10">
            {/* Scripture Panel */}
            <ScripturePanel color="red" verses={[
              {
                verse: "I am the way and the truth and the life. No one comes to the Father except through me.",
                reference: "John 14:6 — Jesus speaking",
                note: "There is only one crossing point between the two worlds. Every bridge must be anchored to this truth."
              },
              {
                verse: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind.",
                reference: "Romans 12:2",
                note: "You live in Babylon but you are not of Babylon. Your mind is the first thing the Kingdom renovates."
              },
              {
                verse: "In the world you will have tribulation. But take heart; I have overcome the world.",
                reference: "John 16:33 — Jesus speaking",
                note: "The tension between the two shores is real — Jesus names it. But the outcome is already decided."
              },
            ]} />

            {/* Student voices */}
            <div>
              <div className="text-xs font-black text-red-400 tracking-[0.3em] uppercase mb-6 text-center">What Students Said in the Room</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <VoiceCard quote="I believe I'm probably in between both worlds right now. Being honest. It's a lot to stand up and say I'm a Christian in this generation — because a lot of people are hateful towards Christ." tag="On the tension of duality" featured />
                <VoiceCard quote="Being a bridge requires a lot of love — being able to love the side that you may not necessarily connect with. And communication, to find the middleman between the two." tag="On what it takes" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────────────────────── */}
      <div className="py-6 border-y border-white/5 bg-[#040404] overflow-hidden">
        <Marquee items={["You Are A Bridge", "Jesus Is The Foundation", "1 Corinthians 3:11", "Hebrews 11:1", "John 14:6", "Matthew 5:14", "New Castle DE"]} />
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 2 — THE FOUNDATION: Jesus Is The Only Load-Bearing Wall
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-[#050505]">
        <BlueprintGrid />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <SectionHeader
            label="Theme 02 · The Foundation"
            title={<>ONLY ONE<br/><span className="text-amber-400">FOUNDATION</span></>}
            sub="Human effort collapses. Good intentions collapse. Even ChatGPT as therapy collapses. There is only one load-bearing wall — and His name is Jesus Christ."
            color="amber"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-20">
            <div className="space-y-8">
              {/* Two chair object lesson */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/10">
                <div className="text-[11px] font-black text-amber-400 tracking-[0.3em] uppercase mb-4">The Two-Chair Object Lesson</div>
                <div className="flex gap-4 mb-6">
                  {[
                    { label: "Babylon", color: "red", item: "A chair representing the world" },
                    { label: "Kingdom", color: "emerald", item: "A chair representing God" },
                    { label: "Paper", color: "slate", item: "Human effort between them" },
                    { label: "Ruler", color: "amber", item: "Jesus — holds firm" },
                  ].map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                      className="flex-1 text-center">
                      <div className={`w-8 h-8 mx-auto rounded-lg mb-2 flex items-center justify-center text-sm ${
                        s.color === 'red' ? 'bg-red-500/15 text-red-400' :
                        s.color === 'emerald' ? 'bg-emerald-500/15 text-emerald-400' :
                        s.color === 'amber' ? 'bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30' :
                        'bg-white/5 text-slate-500'
                      }`}>{i === 0 ? '🪑' : i === 1 ? '🪑' : i === 2 ? '📄' : '📏'}</div>
                      <div className="text-[10px] font-black uppercase tracking-wide text-slate-500">{s.label}</div>
                    </motion.div>
                  ))}
                </div>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                  The paper (human effort) was placed between the two chairs. It collapsed. The ruler marked "Jesus" held firm. 1 Corinthians 3:11 — made physical.
                </p>
              </motion.div>

              {/* Architecture analogy */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} viewport={{ once: true }}
                className="p-8 rounded-3xl bg-amber-950/20 border border-amber-500/20">
                <div className="text-[11px] font-black text-amber-400 tracking-[0.3em] uppercase mb-4">The Architecture Analogy</div>
                <p className="text-slate-300 text-base leading-relaxed">
                  A student interested in architecture established the principle: bridges crossing deep water must have <span className="text-amber-400 font-bold">deep, strong foundations</span> to withstand weight — while retaining the flexibility to sway with wind and load.
                </p>
                <div className="mt-5 pt-5 border-t border-amber-500/10">
                  <p className="text-sm text-amber-400/80 italic">The deeper the water, the deeper the foundation must go. The deeper your pain, the more sufficient Christ is.</p>
                </div>
              </motion.div>

              <ScripturePanel color="amber" verses={[
                {
                  verse: "For no one can lay any foundation other than the one already laid, which is Jesus Christ.",
                  reference: "1 Corinthians 3:11",
                  note: "This isn't advice — it's architecture. One foundation. Every other support structure is secondary."
                },
                {
                  verse: "By the grace God has given me, I laid a foundation as a wise builder, and someone else is building on it. But each one should build with care.",
                  reference: "1 Corinthians 3:10",
                  note: "You are always building on something — or for something. Choose the load-bearing truth."
                },
                {
                  verse: "The rain came down, the streams rose, and the winds blew and beat against that house; yet it did not fall, because it had its foundation on the rock.",
                  reference: "Matthew 7:25",
                  note: "Babylon's algorithm can't hold the weight of grief, failure, or identity. The rock can."
                },
              ]} />
            </div>

            <div className="space-y-6">
              {/* Therapy Algorithm slide */}
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-white/10">
                <img src="/slide-therapy.png" alt="The Therapy Algorithm" className="w-full block" />
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} viewport={{ once: true }}
                className="p-7 rounded-2xl bg-[#0a0a0a] border border-white/10">
                <div className="text-[11px] font-black text-slate-400 tracking-[0.25em] uppercase mb-4">The Therapy Algorithm</div>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-4">
                  The #1 use case for AI today is <span className="text-white font-bold">therapy</span>. People are pouring their deepest secrets into algorithms, searching for meaning. We have more intelligence in our pockets than Einstein ever had access to — yet people are <span className="text-red-400 font-bold">profoundly disconnected</span>.
                </p>
                <p className="text-slate-300 text-base md:text-lg italic border-l-2 border-amber-500/50 pl-5">
                  They don't just need an algorithm. They need a bridge.
                </p>
              </motion.div>

              <VoiceCard quote="Anyone can be chosen to be a bridge. You just have to follow what God says to do." tag="Student, on the foundation" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3 — THE LEAP: Miles Morales & Everyday Faith
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[#08000f]" />
        <HalftoneBg color="#a855f7" opacity={0.04} />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <SectionHeader
            label="Theme 03 · The Leap of Faith"
            title={<>ANALYZING ISN'T<br/><span className="text-purple-400">ENOUGH</span></>}
            sub="Like Miles Morales in the Spider-Verse, you are navigating two dimensions. At some point, analyzing the blueprint isn't enough. You have to take a leap of faith to make the connection."
            color="purple"
          />

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-16 items-start mb-16">
            <div className="space-y-6">
              {/* Miles slide */}
              <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-purple-500/15 shadow-2xl shadow-purple-500/10">
                <img src="/slide-miles.png" alt="The Miles Morales Leap" className="w-full block" />
              </motion.div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "The Tension", body: "Can't stand between two worlds forever. You have to commit.", color: "red" },
                  { label: "The Truth", body: "Faith is confidence in what we hope for. Heb 11:1.", color: "purple" },
                  { label: "The Action", body: "Step out in the group chat. In the hallway. In the quiet moment.", color: "emerald" },
                ].map((p, i) => (
                  <motion.div key={p.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                    className={`p-4 rounded-2xl border ${p.color === 'red' ? 'bg-red-950/30 border-red-500/20' : p.color === 'purple' ? 'bg-purple-950/30 border-purple-500/20' : 'bg-emerald-950/30 border-emerald-500/20'}`}>
                    <div className={`text-[11px] font-black tracking-[0.2em] uppercase mb-2 ${p.color === 'red' ? 'text-red-400' : p.color === 'purple' ? 'text-purple-400' : 'text-emerald-400'}`}>{p.label}</div>
                    <p className="text-slate-300 text-sm md:text-base leading-relaxed">{p.body}</p>
                  </motion.div>
                ))}
              </div>

              <ScripturePanel color="purple" verses={[
                {
                  verse: "Now faith is confidence in what we hope for and assurance about what we do not see.",
                  reference: "Hebrews 11:1",
                  note: "Miles Morales didn't see the landing before he leaped. Neither did you. Neither did they."
                },
                {
                  verse: "For we walk by faith, not by sight.",
                  reference: "2 Corinthians 5:7",
                  note: "The bridge is invisible until you step onto it. That's the design — not a bug."
                },
                {
                  verse: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
                  reference: "Proverbs 3:5–6",
                  note: "The analysis phase ends. The faith phase begins. God straightens the path as you walk it."
                },
              ]} />
            </div>

            <div className="space-y-6">
              {/* AP Calculus role-play */}
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/10">
                <div className="text-[11px] font-black text-purple-400 tracking-[0.3em] uppercase mb-5">The AP Calculus Scenario</div>
                <p className="text-slate-400 text-[11px] uppercase tracking-widest mb-5">What does your response look like?</p>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/20">
                    <div className="text-[11px] font-black text-red-400 tracking-[0.2em] uppercase mb-2">🏙 Babylon Response</div>
                    <p className="text-slate-300 text-sm md:text-base leading-relaxed">Laugh in the group chat. Talk behind their back. Screenshot and send it. Leave them to fail alone.</p>
                  </div>
                  <div className="flex items-center gap-3 py-1">
                    <div className="flex-1 h-px bg-white/5" />
                    <BridgeIcon className="text-purple-500/40 shrink-0" size={16} />
                    <div className="flex-1 h-px bg-white/5" />
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/20">
                    <div className="text-[11px] font-black text-emerald-400 tracking-[0.2em] uppercase mb-2">👑 Kingdom Response</div>
                    <p className="text-slate-300 text-sm md:text-base leading-relaxed">Offer to tutor them. Send words of encouragement. Show up — not because it's easy, but because the bridge can hold it.</p>
                  </div>
                </div>
              </motion.div>

              {/* Builder's Audit */}
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-white/10">
                <img src="/slide-audit.png" alt="The Builder's Audit" className="w-full block" />
              </motion.div>

              {/* Live student FaceTime leap */}
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }}>
                <VoiceCard
                  quote="God, or the Holy Spirit, something was telling me to pray for him. I was skeptical. But I asked him, he said yeah. So I got on FaceTime with him and prayed for him — and he was better after."
                  tag="A student's real leap of faith — after his friend's dog died"
                  featured
                />
              </motion.div>

              <VoiceCard quote="When you're pouring out to them, you have to apply it to yourself as you're going out and being a bridge." tag="Student, on the cost of being a bridge" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 4 — GIFTS: Your Talent Is Your Mission Field
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-[#050505]">
        <BlueprintGrid />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <SectionHeader
            label="Theme 04 · Gifts & Technology"
            title={<>YOUR GIFT IS YOUR<br/><span className="text-blue-400">MISSION FIELD</span></>}
            sub="You are an early adopter. Your specific interests are the exact materials needed to build bridges in your specific environment. These aren't hobbies — they're assignments."
            color="blue"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-16">
            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-white/10">
                <img src="/slide-gifts.png" alt="Your Gifts Are Not Accidents" className="w-full block" />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-white/10">
                <img src="/slide-mission-field.png" alt="Your Gift is Your Mission Field" className="w-full block" />
              </motion.div>
            </div>

            <div className="space-y-6">
              {/* Student profiles from session */}
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/10">
                <div className="text-[11px] font-black text-blue-400 tracking-[0.3em] uppercase mb-6">Real Students in the Room</div>
                <div className="space-y-5">
                  {[
                    {
                      field: "Finance & Stock Trading",
                      story: "Started trading at age 10 with his dad and uncle. Has been practicing with real market data since middle school. Plans to major in finance.",
                      color: "amber", icon: "📈"
                    },
                    {
                      field: "Visual Arts & Photography",
                      story: "Already has a professional portfolio website and shoots for community events. Uses their gift to tell stories of their neighborhood.",
                      color: "purple", icon: "🎨"
                    },
                    {
                      field: "Architecture & Design",
                      story: "Helped EB explain bridge foundation principles to the entire room — and connected them directly to the lesson. Natural teacher.",
                      color: "blue", icon: "📐"
                    },
                  ].map((s, i) => (
                    <motion.div key={s.field} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                      className="flex gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg ${
                        s.color === 'amber' ? 'bg-amber-500/10' : s.color === 'purple' ? 'bg-purple-500/10' : 'bg-blue-500/10'
                      }`}>{s.icon}</div>
                      <div>
                        <div className={`text-xs font-black mb-1 ${s.color === 'amber' ? 'text-amber-400' : s.color === 'purple' ? 'text-purple-400' : 'text-blue-400'}`}>{s.field}</div>
                        <p className="text-slate-300 text-sm leading-relaxed">{s.story}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} viewport={{ once: true }}>
                <img src="/slide-elevate.png" alt="Version 1.0: Elevate" className="w-full rounded-2xl border border-white/10" />
              </motion.div>

              <ScripturePanel color="blue" verses={[
                {
                  verse: "You are the light of the world. A town built on a hill cannot be hidden.",
                  reference: "Matthew 5:14",
                  note: "Your gift placed in God's hand becomes a lighthouse. You don't have to announce it — it cannot be hidden."
                },
                {
                  verse: "Each of you should use whatever gift you have received to serve others, as faithful stewards of God's grace in its various forms.",
                  reference: "1 Peter 4:10",
                  note: "Finance, art, music, tech — all of these are forms of grace. Steward them toward others."
                },
                {
                  verse: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.",
                  reference: "Colossians 3:23",
                  note: "Excellence in your craft is an act of worship. The student who built the portfolio website is already a minister."
                },
              ]} />
            </div>
          </div>
        </div>
      </section>

      {/* ── BE THE BRIDGE APP ──────────────────────────────────────────── */}
      <BeTheBridgeApp />

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 5 — THE GAP: Standing in the Middle
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[#030303]" />
        <BlueprintGrid />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <SectionHeader
            label="Theme 05 · Standing in the Gap"
            title={<>THE REALITY<br/><span className="text-red-400">OF THE GAP</span></>}
            sub="This is the human condition. There are some things an algorithm can never fix. The whiteboard doesn't lie — these are real students, carrying real weight. Only Jesus can span this deep."
            color="red"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-16">
            <div className="space-y-6">
              {/* Gap reality slide — the whiteboard */}
              <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-red-500/15 shadow-2xl shadow-red-500/10">
                <img src="/slide-gap-reality.png" alt="The Reality of the Gap — Student Whiteboard" className="w-full block" />
              </motion.div>

              {/* What was written on the board */}
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
                className="p-8 rounded-3xl bg-[#100008] border border-red-900/30">
                <div className="text-[11px] font-black text-red-400 tracking-[0.3em] uppercase mb-5">What Students Wrote on the Board</div>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  A student artist drew the bridge on the whiteboard — God above, Jesus as the bridge, sin and Babylon below. The board was passed around the room. Students wrote their own burdens on the front, and names of people they're standing in the gap for on the back. EB closed by praying over every word.
                </p>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
                  {["Depression", "Suicidal thoughts", "Betrayal", "Fake friends", "Confusion", "Lost faith due to insecurities", "Doubt", "People who don't like themselves"].map((burden, i) => (
                    <motion.div key={burden} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: i * 0.07 }} viewport={{ once: true }}
                      className="px-4 py-3 rounded-xl bg-red-500/8 border border-red-500/20 text-sm text-slate-300 italic">
                      "{burden}"
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <ScripturePanel color="red" verses={[
                {
                  verse: "By the grace God has given me, I laid a foundation as a wise builder. But each one should build with care.",
                  reference: "1 Corinthians 3:10",
                  note: "You don't need to fix the whole house. You're called to lay one careful, faithful plank."
                },
                {
                  verse: "I looked for someone among them who would build up the wall and stand before me in the gap on behalf of the land.",
                  reference: "Ezekiel 22:30",
                  note: "God literally searched for one person willing to stand in the middle. That's you. Right now. In that school."
                },
                {
                  verse: "Bear one another's burdens, and so fulfill the law of Christ.",
                  reference: "Galatians 6:2",
                  note: "The board wasn't just an exercise. Carrying someone's name in prayer is bearing their burden. That's Kingdom."
                },
              ]} />
            </div>

            <div className="space-y-6">
              {/* Stand in the Middle slide */}
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-white/10">
                <img src="/slide-stand-middle.png" alt="Stand in the Middle" className="w-full block" />
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
                className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/10">
                <div className="text-[11px] font-black text-emerald-400 tracking-[0.3em] uppercase mb-5">Stand in the Middle</div>
                <div className="space-y-4">
                  {[
                    { point: "You don't have to be perfect to be a bridge.", note: "You just need to be anchored to the perfect foundation." },
                    { point: "Point them to the truth.", note: "Bring a scent of the Kingdom into the middle of the mess." },
                    { point: "You don't have to cross to the other side.", note: "You just have to be the connection — the handrail they need to take one step." },
                  ].map((p, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-1 bg-gradient-to-b from-amber-500 to-emerald-500 rounded-full shrink-0" />
                      <div>
                        <p className="text-white text-base md:text-lg font-black mb-2">{p.point}</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{p.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* The Builder's Audit — take-home */}
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} viewport={{ once: true }}
                className="p-8 rounded-3xl bg-gradient-to-br from-amber-950/30 to-purple-950/30 border border-amber-500/20">
                <div className="text-[11px] font-black text-amber-400 tracking-[0.3em] uppercase mb-5">The Builder's Audit — Take This Home</div>
                <div className="space-y-4">
                  {[
                    { n: "1", label: "Location Check", q: "Where are you right now? Trapped in Babylon? Secure in the Kingdom? Stuck on the bridge?" },
                    { n: "2", label: "Project Target", q: "Who is one specific person that needs you to be their bridge?" },
                    { n: "3", label: "Next Action", q: "What is one practical leap of faith you can take this week?" },
                  ].map((item, i) => (
                    <motion.div key={item.n} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                      className="flex gap-4">
                      <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400 text-xs font-black shrink-0">{item.n}</div>
                      <div>
                        <div className="text-white text-base font-black mb-2">{item.label}</div>
                        <p className="text-slate-400 text-sm md:text-base leading-relaxed italic">{item.q}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Final student voice chorus */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <VoiceCard quote="Being a bridge requires a lot of love — being able to love the side that you may not necessarily connect with." tag="On being a bridge" />
            <VoiceCard quote="Anyone can be chosen to be a bridge. You just have to follow what God says to do." tag="On the calling" featured />
            <VoiceCard quote="When you're pouring out to them, you have to apply it to yourself as you're going out and being a bridge." tag="On the cost" />
          </div>
        </div>
      </section>

    </motion.div>
  );
};

// ─── FACILITATOR MODE ──────────────────────────────────────────────────────────
const FacilitatorMode = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="space-y-0">

    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <BlueprintGrid />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 text-[9px] font-black text-amber-500 tracking-[0.4em] uppercase mb-8">
                <div className="h-px w-8 bg-amber-500" /> Session Recap · March 8, 2026
              </div>
              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tight leading-[0.92] uppercase italic mb-8">
                RECAP<br/>OF<br/><span className="text-amber-500">INCHES</span>
              </h2>
              <p className="text-slate-300 text-xl leading-relaxed max-w-md">
                Engagement built in 10-minute blocks. Live data, physical transitions, and high-contrast visuals maintained focus for 60+ minutes across 5 schools.
              </p>
            </motion.div>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { label: "Students in the Room", value: 40, suffix: "+", sub: "Ages 12–18" },
              { label: "Schools Represented", value: 5, suffix: "", sub: "MOT, Howard, Christiana, Odyssey, Academy" },
              { label: "Session Length", value: 60, suffix: "min", sub: "30-min window extended" },
              { label: "Core Scripture Refs", value: 3, suffix: "", sub: "1 Cor 3:11 · John 14:6 · Heb 11:1" },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="flex justify-between items-center py-6 px-2">
                <div>
                  <div className="text-[11px] font-black text-slate-400 tracking-[0.2em] uppercase mb-1">{stat.label}</div>
                  <div className="text-xs text-slate-400">{stat.sub}</div>
                </div>
                <div className="font-display text-5xl font-black text-white italic"><Counter target={stat.value} suffix={stat.suffix} /></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <div className="py-6 border-y border-white/5 bg-[#050505] overflow-hidden">
      <Marquee items={["Entrance Survey", "Two-Chair Object Lesson", "Spider-Verse Moment", "Live AI Build", "Student Artwork", "Be The Bridge App", "QR + NFC Demo"]} reverse />
    </div>

    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <div className="text-[11px] font-black text-amber-500 tracking-[0.4em] uppercase mb-4">The Architecture</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase italic">Run of Show</h2>
        </motion.div>
        <div className="relative">
          <div className="absolute top-[2.75rem] left-0 right-0 h-px bg-gradient-to-r from-red-600 via-purple-600 to-emerald-500 opacity-30" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 relative">
            {[
              { time: "0–3 Min", label: "Set the Room & Intro", icon: "🪑", color: "red" },
              { time: "3–10 Min", label: "Icebreaker & The Flip", icon: "🎲", color: "orange" },
              { time: "10–16 Min", label: "The Message", icon: "📖", color: "purple" },
              { time: "16–22 Min", label: "Role-Play Factions", icon: "🎭", color: "blue" },
              { time: "22–27 Min", label: "Personal Reflection", icon: "🪞", color: "indigo" },
              { time: "27–30 Min", label: "Anchor & Invitation", icon: "🚪", color: "emerald" },
            ].map((phase, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} viewport={{ once: true }} className="pt-14 relative">
                <div className={`absolute top-8 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-current flex items-center justify-center ${
                  phase.color === 'red' ? 'text-red-500 bg-red-500/10' : phase.color === 'orange' ? 'text-orange-500 bg-orange-500/10' :
                  phase.color === 'purple' ? 'text-purple-500 bg-purple-500/10' : phase.color === 'blue' ? 'text-blue-500 bg-blue-500/10' :
                  phase.color === 'indigo' ? 'text-indigo-500 bg-indigo-500/10' : 'text-emerald-500 bg-emerald-500/10'
                }`}><div className="w-2 h-2 rounded-full bg-current" /></div>
                <div className="text-2xl mb-3">{phase.icon}</div>
                <div className={`text-[11px] font-black tracking-[0.15em] uppercase mb-2 ${
                  phase.color === 'red' ? 'text-red-400' : phase.color === 'orange' ? 'text-orange-400' :
                  phase.color === 'purple' ? 'text-purple-400' : phase.color === 'blue' ? 'text-blue-400' :
                  phase.color === 'indigo' ? 'text-indigo-400' : 'text-emerald-400'
                }`}>{phase.time}</div>
                <div className="text-white text-sm font-bold leading-snug">{phase.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <HalftoneBg color="#d97706" opacity={0.03} />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <div className="text-[11px] font-black text-amber-500 tracking-[0.4em] uppercase mb-4">Highlights</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase italic">Key Moments</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { n: "01", title: "The Snack Illustration", body: "Students chose different snacks. EB paused mid-session — same goal, different methods. This anchored the bridge metaphor for the entire room.", icon: Terminal, color: "amber" },
            { n: "02", title: "QR + NFC Demo", body: "Half tapped, half scanned — both reached the same destination. Different methods, same mission. Kingdom logic made tactile.", icon: Cpu, color: "blue", featured: true },
            { n: "03", title: "Two-Chair Object Lesson", body: "Two chairs: Babylon and Kingdom. Paper between them collapsed. A ruler marked 'Jesus' held firm. 1 Corinthians 3:11 — made physical.", icon: Activity, color: "purple" },
            { n: "04", title: "Student FaceTime Leap", body: "A student felt led to FaceTime a grieving friend and pray live. He was skeptical — but he leaped. His friend was better after.", icon: BookOpen, color: "emerald" },
            { n: "05", title: "Live AI App Build", body: "EB built 'Be The Bridge' in Claude, live on screen — career pathways, local DE contacts, and gospel angles for each student's field.", icon: Cpu, color: "red" },
            { n: "06", title: "Student Whiteboard Art", body: "A student drew the bridge illustration — God above, Jesus as bridge, Babylon below. Passed around for prayer requests. EB prayed over every word.", icon: Activity, color: "amber" },
          ].map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} viewport={{ once: true }}
              className={`relative p-8 rounded-3xl border overflow-hidden group hover:scale-[1.01] active:scale-[0.99] transition-all ${m.featured ? 'bg-blue-950/30 border-blue-500/30 shadow-[0_0_40px_-10px_rgba(59,130,246,0.3)]' : 'bg-white/[0.02] border-white/5 hover:border-white/10'}`}>
              <div className="flex justify-between items-start mb-6">
                <span className={`font-display text-7xl font-black opacity-10 leading-none italic ${
                  m.color === 'amber' ? 'text-amber-400' : m.color === 'blue' ? 'text-blue-400' :
                  m.color === 'purple' ? 'text-purple-400' : m.color === 'emerald' ? 'text-emerald-400' : 'text-red-400'
                }`}>{m.n}</span>
                <m.icon size={20} className="text-white/20 group-hover:text-white/40 transition-colors" />
              </div>
              <h4 className="text-white font-black text-xl tracking-tight mb-3 leading-snug">{m.title}</h4>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">{m.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="relative py-16 sm:py-24 lg:py-32 bg-[#030303] border-t border-white/5 overflow-hidden">
      <BlueprintGrid />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="text-[11px] font-black text-amber-500 tracking-[0.4em] uppercase mb-4">The Archive</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase italic mb-4">Materials</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { src: "/slide-babylon.png", label: "Shore A: Modern Babylon" },
            { src: "/slide-kingdom.png", label: "Shore B: The Kingdom" },
            { src: "/slide-eb-story.png", label: "Blueprint Revived: EB's Story" },
          ].map((slide, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/30 transition-all">
              <img src={slide.src} alt={slide.label} className="w-full block group-hover:scale-[1.02] transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-xs font-black text-white/80 uppercase tracking-wider">{slide.label}</div>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Across Two Worlds", sub: "Full Slide Deck", icon: Presentation, ext: ".PPTX" },
            { title: "Kingdom Blueprint", sub: "Speaker Playbook", icon: FileText, ext: ".PPTX" },
            { title: "Session Recap", sub: "Full Facilitation Notes", icon: Activity, ext: ".DOCX" },
          ].map((doc, i) => (
            <motion.button key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="group p-7 rounded-2xl bg-black border border-white/10 hover:border-amber-500/40 transition-all text-left flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-all">
                <doc.icon size={20} className="text-amber-500" />
              </div>
              <div className="flex-1">
                <div className="text-white font-black text-sm uppercase tracking-tight">{doc.title}</div>
                <div className="text-slate-400 text-xs">{doc.sub} · {doc.ext}</div>
              </div>
              <ChevronRight size={16} className="text-slate-600 group-hover:text-amber-500 transition-colors" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  </motion.div>
);

// ─── INTERACTIVE BRIDGE ────────────────────────────────────────────────────────

const BRIDGE_CHARACTERS = [
  {
    id: 'finance',
    label: 'Finance',
    emoji: '💰',
    cx: '18%', cy: '52%',
    role: 'Your Portfolio Is a Sermon',
    verse: '"The earth is the Lord\'s, and everything in it." — Ps 24:1',
    desc: 'Every investment decision reflects whose economy you trust. Kingdom finance operates on stewardship, not just returns — building wealth that serves the city and funds the mission.',
    color: '#f59e0b',
  },
  {
    id: 'arts',
    label: 'Visual Arts',
    emoji: '🎨',
    cx: '35%', cy: '38%',
    role: 'Beauty as Resistance',
    verse: '"Whatever is true, whatever is noble... think about such things." — Phil 4:8',
    desc: 'In a city saturated with darkness, Kingdom artists create beauty that disrupts. Your canvas, your design, your lens — each one a window into a world Babylon can\'t manufacture.',
    color: '#a855f7',
  },
  {
    id: 'music',
    label: 'Music',
    emoji: '🎵',
    cx: '52%', cy: '45%',
    role: 'The Sound That Reorders Reality',
    verse: '"Sing to Him a new song; play skillfully." — Ps 33:3',
    desc: 'Music shapes culture faster than sermons do. Kingdom musicians carry a frequency Babylon can\'t synthesize — one that calls people home even when they don\'t know the address.',
    color: '#ec4899',
  },
  {
    id: 'tech',
    label: 'Technology',
    emoji: '⚡',
    cx: '68%', cy: '36%',
    role: 'Tools, Not Gods',
    verse: '"You intended to harm me, but God intended it for good." — Gen 50:20',
    desc: 'Every algorithm, every platform, every system can be redeemed. Kingdom technologists build for human dignity, not engagement metrics — and they know the difference between a tool and an idol.',
    color: '#06b6d4',
  },
  {
    id: 'athletics',
    label: 'Athletics',
    emoji: '🏆',
    cx: '78%', cy: '52%',
    role: 'The Body as Testimony',
    verse: '"Run in such a way as to get the prize." — 1 Cor 9:24',
    desc: 'Your discipline is your witness. In arenas where idols are made of champions, Kingdom athletes point glory upward — proving excellence and humility can coexist in the same jersey.',
    color: '#10b981',
  },
  {
    id: 'architecture',
    label: 'Architecture',
    emoji: '🏛️',
    cx: '84%', cy: '36%',
    role: 'Building the City of God',
    verse: '"Unless the Lord builds the house, the builders labor in vain." — Ps 127:1',
    desc: 'Space shapes the soul. Kingdom architects and designers create environments that breathe dignity — where walls tell stories of redemption and every room becomes a sanctuary.',
    color: '#f97316',
  },
];

const InteractiveBridge = () => {
  const [active, setActive] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const activeChar = BRIDGE_CHARACTERS.find(c => c.id === active);

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-[#0a0202] py-0">
      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.7; }
          50%  { transform: scale(1.55); opacity: 0;   }
          100% { transform: scale(1);   opacity: 0.7; }
        }
        @keyframes pulse-ring-slow {
          0%   { transform: scale(1);   opacity: 0.5; }
          50%  { transform: scale(1.9); opacity: 0;   }
          100% { transform: scale(1);   opacity: 0.5; }
        }
        .pulse-ring { animation: pulse-ring 1.8s ease-out infinite; }
        .pulse-ring-slow { animation: pulse-ring-slow 2.8s ease-out infinite; }
      `}</style>

      {/* Section label */}
      <div className="relative z-20 pt-20 pb-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-purple-500/60" />
            <span className="text-[11px] font-black tracking-[0.35em] uppercase text-purple-400">The Bridge Principle</span>
            <div className="h-px w-12 bg-purple-500/60" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-black text-white tracking-tight uppercase italic leading-[0.92]">
            Kingdom People<br/><span className="text-red-500">Inside Babylon</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base max-w-xl mx-auto leading-relaxed">
            You don't escape the city. You illuminate it.<br/>
            <span className="text-slate-200 font-medium">Tap a field to see how your calling becomes a bridge.</span>
          </p>
        </motion.div>
      </div>

      {/* Scene */}
      <div className="relative w-full" style={{ height: 'clamp(460px, 65vw, 720px)' }}>

        {/* Babylon city backdrop */}
        <div className="absolute inset-0">
          {/* Red halftone overlay */}
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle, #ef444440 1.5px, transparent 1.5px)`,
            backgroundSize: '22px 22px',
          }} />
          {/* Oppressive dark-red gradient base */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(180deg, #1a0505 0%, #0f0101 40%, #000 100%)',
          }} />
          {/* City skyline SVG */}
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax meet" fill="none">
            {/* Far background buildings (dark) */}
            <rect x="0" y="180" width="80" height="140" fill="#1a0505"/>
            <rect x="10" y="140" width="18" height="40" fill="#1a0505"/>
            <rect x="90" y="200" width="60" height="120" fill="#160404"/>
            <rect x="160" y="150" width="100" height="170" fill="#1a0505"/>
            <rect x="170" y="100" width="20" height="50" fill="#1a0505"/>
            <rect x="195" y="80" width="12" height="70" fill="#ef444422"/>
            <rect x="270" y="170" width="50" height="150" fill="#150303"/>
            <rect x="330" y="130" width="90" height="190" fill="#1a0505"/>
            <rect x="335" y="90" width="25" height="40" fill="#1a0505"/>
            <rect x="430" y="180" width="70" height="140" fill="#120202"/>
            <rect x="510" y="120" width="110" height="200" fill="#1a0505"/>
            <rect x="515" y="70" width="30" height="50" fill="#1a0505"/>
            <rect x="535" y="40" width="6" height="30" fill="#ef444433"/>
            <rect x="630" y="160" width="85" height="160" fill="#160404"/>
            <rect x="640" y="110" width="22" height="50" fill="#1a0505"/>
            <rect x="725" y="140" width="100" height="180" fill="#1a0505"/>
            <rect x="730" y="90" width="28" height="50" fill="#1a0505"/>
            <rect x="740" y="60" width="8" height="30" fill="#ef444433"/>
            <rect x="835" y="175" width="65" height="145" fill="#150303"/>
            <rect x="910" y="145" width="90" height="175" fill="#1a0505"/>
            <rect x="915" y="95" width="24" height="50" fill="#1a0505"/>
            <rect x="1010" y="190" width="55" height="130" fill="#160404"/>
            <rect x="1075" y="155" width="80" height="165" fill="#1a0505"/>
            <rect x="1080" y="105" width="22" height="50" fill="#1a0505"/>
            <rect x="1165" y="180" width="40" height="140" fill="#120202"/>
            {/* Accent red windows scattered */}
            <rect x="175" y="120" width="5" height="5" fill="#ef4444" opacity="0.4"/>
            <rect x="340" y="150" width="4" height="4" fill="#ef4444" opacity="0.3"/>
            <rect x="520" y="90" width="5" height="5" fill="#ef4444" opacity="0.35"/>
            <rect x="635" y="130" width="4" height="4" fill="#ef4444" opacity="0.25"/>
            <rect x="732" y="110" width="5" height="5" fill="#ef4444" opacity="0.4"/>
            <rect x="916" y="115" width="4" height="4" fill="#ef4444" opacity="0.3"/>
            {/* Ground plane */}
            <rect x="0" y="310" width="1200" height="10" fill="#0a0202"/>
          </svg>
        </div>

        {/* Character nodes */}
        {BRIDGE_CHARACTERS.map((char, i) => {
          const isActive = active === char.id;
          return (
            <motion.button
              key={char.id}
              onClick={() => setActive(isActive ? null : char.id)}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? {
                opacity: isActive ? 1 : (active ? 0.45 : 1),
                scale: isActive ? 1.15 : 1,
              } : { opacity: 0, scale: 0 }}
              transition={{ delay: 0.2 + i * 0.12, type: 'spring', stiffness: 200, damping: 18 }}
              className="absolute z-10 flex flex-col items-center gap-1 cursor-pointer select-none"
              style={{
                left: char.cx,
                top: char.cy,
                transform: 'translate(-50%, -50%)',
                padding: '12px',
                margin: '-12px',
                touchAction: 'manipulation',
                WebkitTapHighlightColor: 'transparent',
                minWidth: 64,
                minHeight: 64,
              }}
            >
              {/* Outer slow pulse ring */}
              <div className="absolute rounded-full pulse-ring-slow" style={{
                width: 72, height: 72,
                backgroundColor: char.color + '22',
                border: `1.5px solid ${char.color}55`,
                left: '50%', top: '50%',
                marginLeft: -36, marginTop: -36,
              }} />
              {/* Inner fast pulse ring */}
              <div className="absolute rounded-full pulse-ring" style={{
                width: 50, height: 50,
                backgroundColor: char.color + '33',
                border: `1.5px solid ${char.color}88`,
                left: '50%', top: '50%',
                marginLeft: -25, marginTop: -25,
              }} />
              {/* Core orb */}
              <div className="relative w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-2xl z-10 transition-all duration-300" style={{
                background: `radial-gradient(circle at 35% 35%, ${char.color}dd, ${char.color}77)`,
                boxShadow: isActive
                  ? `0 0 32px 12px ${char.color}88, 0 0 60px 20px ${char.color}33`
                  : `0 0 18px 6px ${char.color}55`,
              }}>
                {char.emoji}
              </div>
              {/* Label */}
              <span className="text-[11px] font-black tracking-[0.1em] uppercase whitespace-nowrap" style={{ color: char.color }}>
                {char.label}
              </span>
            </motion.button>
          );
        })}

        {/* Glow rays connecting characters (Kingdom light spreading) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-5" viewBox="0 0 100 100" preserveAspectRatio="none">
          {BRIDGE_CHARACTERS.map((char, i) => {
            const next = BRIDGE_CHARACTERS[(i + 1) % BRIDGE_CHARACTERS.length];
            const x1 = parseFloat(char.cx);
            const y1 = parseFloat(char.cy);
            const x2 = parseFloat(next.cx);
            const y2 = parseFloat(next.cy);
            return (
              <line key={char.id}
                x1={`${x1}%`} y1={`${y1}%`}
                x2={`${x2}%`} y2={`${y2}%`}
                stroke={char.color}
                strokeWidth="0.15"
                strokeOpacity="0.2"
                strokeDasharray="1 2"
              />
            );
          })}
        </svg>

        {/* Active character card */}
        <AnimatePresence>
          {activeChar && (
            <motion.div
              key={activeChar.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="absolute z-30 pointer-events-none"
              style={{
                left: '50%',
                bottom: '8%',
                transform: 'translateX(-50%)',
                width: 'min(88vw, 480px)',
                maxWidth: 'calc(100% - 32px)',
              }}
            >
              <div className="rounded-2xl border p-5 backdrop-blur-xl shadow-2xl" style={{
                background: `linear-gradient(135deg, #0d0d0d, #0a0a0a)`,
                borderColor: activeChar.color + '55',
                boxShadow: `0 8px 40px ${activeChar.color}33`,
              }}>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{
                    background: `radial-gradient(circle at 35% 35%, ${activeChar.color}cc, ${activeChar.color}55)`,
                    boxShadow: `0 0 20px ${activeChar.color}55`,
                  }}>
                    {activeChar.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-black tracking-[0.25em] uppercase mb-1" style={{ color: activeChar.color }}>
                      {activeChar.label} · Bridge Role
                    </div>
                    <div className="text-white font-black text-xl leading-tight mb-2">
                      {activeChar.role}
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">
                      {activeChar.desc}
                    </p>
                    <div className="flex items-start gap-2 border-t pt-2" style={{ borderColor: activeChar.color + '33' }}>
                      <Quote size={10} className="flex-shrink-0 mt-0.5" style={{ color: activeChar.color }} />
                      <p className="text-sm italic leading-relaxed" style={{ color: activeChar.color + 'cc' }}>
                        {activeChar.verse}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer scripture */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
        className="relative z-20 py-10 text-center border-t border-white/5"
      >
        <p className="text-xs font-black tracking-[0.35em] uppercase text-purple-400 mb-2">Matthew 5:14</p>
        <p className="text-2xl md:text-3xl font-display font-black text-white/90 tracking-tight italic">
          "You are the light of the world —<br/>
          <span className="text-red-400">a city on a hill cannot be hidden."</span>
        </p>
        <p className="mt-3 text-slate-500 text-sm">You weren't called out of Babylon. You were called to illuminate it.</p>
      </motion.div>
    </section>
  );
};

// ─── MASTER PAGE ───────────────────────────────────────────────────────────────
export default function Index() {
  const [mode, setMode] = useState<'student' | 'facilitator'>('student');
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 700], [1, 0]);
  const heroY = useTransform(scrollY, [0, 700], [0, -100]);

  return (
    <div className={`min-h-screen font-sans relative overflow-x-hidden transition-colors duration-1000 ${mode === 'student' ? 'bg-[#0a0004]' : 'bg-[#06060a]'} text-slate-200`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Barlow+Condensed:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&display=swap');
        * { font-family: 'Space Grotesk', system-ui, sans-serif; }
        .font-display, h1, h2, h3 { font-family: 'Barlow Condensed', system-ui, sans-serif; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes marquee-reverse { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
        .animate-marquee { animation: marquee 32s linear infinite; display: flex; width: max-content; }
        .animate-marquee-reverse { animation: marquee-reverse 32s linear infinite; display: flex; width: max-content; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 10px; }
        html { scroll-behavior: smooth; }
      `}</style>

      <CursorGlow mode={mode} />
      <ViewToggle mode={mode} setMode={setMode} />

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 flex">
          <div className="flex-1 bg-[#0e0303]" />
          <div className="flex-1 bg-[#020804]" />
        </div>
        <HalftoneBg color="#ef4444" opacity={0.04} />
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-white/5 z-[2]" />

        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.22, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[130px] bg-red-700/30 pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.15, 1, 1.15], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-1/4 translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[130px] bg-emerald-700/20 pointer-events-none"
        />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 text-center px-4 w-full max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="mb-6 space-y-3">
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-white/10" />
              <span className="text-[10px] font-black tracking-[0.4em] uppercase text-white/60">Session Recap</span>
              <div className="h-px w-12 bg-white/10" />
            </div>
            <div className="flex items-center justify-center gap-6">
              <span className="font-display text-[5vw] md:text-5xl font-black italic text-red-600/80 tracking-normal uppercase leading-tight">BABYLON</span>
              <div className="w-px h-12 bg-white/10 shrink-0" />
              <span className="font-display text-[5vw] md:text-5xl font-black italic text-emerald-500/80 tracking-normal uppercase leading-tight">KINGDOM</span>
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.25 }}
            className="font-display text-[13vw] sm:text-[15vw] md:text-[12rem] font-black tracking-normal text-white leading-[0.9] mb-6 uppercase italic">
            ACROSS<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-purple-400 to-emerald-400 inline-block pb-2">TWO WORLDS</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }} className="flex flex-col items-center gap-3 mb-12">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-purple-500/40" />
              <span className="text-[11px] font-black tracking-[0.35em] uppercase text-purple-400">You Are The Bridge. Jesus Is The Foundation.</span>
              <div className="h-px w-8 bg-purple-500/40" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[10px] font-black tracking-[0.2em] uppercase text-white/50">
              <span>Victory Christian Fellowship</span><span className="text-white/10">·</span>
              <span>New Castle, Delaware</span><span className="text-white/10">·</span>
              <span>Facilitated by Eric Brown Jr. (EB)</span><span className="text-white/10">·</span>
              <span>March 8, 2026</span>
            </div>
          </motion.div>


        </motion.div>

        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <ArrowDown size={20} className="text-white" />
          <div className="text-[10px] font-black tracking-[0.3em] uppercase text-white">Scroll</div>
        </motion.div>
      </section>

      {/* ── INTERACTIVE BRIDGE ─────────────────────────────────────────── */}
      <InteractiveBridge />

      {/* ── CONTENT ────────────────────────────────────────────────────── */}
      <main id="main-content" className="pb-28">
        <AnimatePresence mode="wait">
          {mode === 'student' ? <StudentMode key="student" /> : <FacilitatorMode key="facilitator" />}
        </AnimatePresence>
      </main>

      {/* ── EB BROWN JR ─────────────────────────────────────────────────── */}
      <section className="relative py-16 sm:py-24 lg:py-32 px-6 lg:px-12 border-t border-white/5 overflow-hidden bg-[#030303]">
        <HalftoneBg color="#d97706" opacity={0.03} />
        <BlueprintGrid />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-20 items-center">
            <div className="space-y-10">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-amber-500" />
                  <div className="text-[11px] font-black text-amber-500 tracking-[0.35em] uppercase">The Facilitator</div>
                </div>
                <h2 className="font-display text-6xl sm:text-8xl md:text-[9rem] font-black text-white tracking-normal leading-[0.92] uppercase italic mb-8">
                  ERIC<br/>BROWN<br/><span className="text-slate-700">JR.</span><span className="text-amber-500/60 text-4xl sm:text-5xl md:text-6xl align-baseline ml-3">(EB)</span>
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed max-w-md mb-4">
                  Strategist. Minister. Technologist. Harvard. Microsoft. But started with a sub-2.0 GPA and zero college acceptances.
                </p>
                <blockquote className="border-l-2 border-amber-500 pl-5">
                  <p className="text-slate-200 italic text-base leading-relaxed mb-2">"The facts were the facts. I was struggling. But by God's grace, I walked by faith — and He was able to do way beyond what I could imagine."</p>
                  <cite className="text-[11px] font-black text-amber-500 tracking-widest uppercase not-italic">— EB Brown Jr.</cite>
                </blockquote>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }}>
                <img src="/slide-eb-story.png" alt="Blueprint Revived: EB's Story" className="w-full rounded-2xl border border-white/10" />
              </motion.div>
              <div className="flex gap-3">
                <button className="flex-1 px-8 py-4 rounded-2xl bg-white text-black font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all">Contact EB</button>
                <button className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"><Instagram size={20} /></button>
              </div>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} viewport={{ once: true }}>
              <div className="relative aspect-square rounded-[4rem] bg-gradient-to-br from-[#0a0a18] to-[#000] border border-amber-500/10 overflow-hidden flex flex-col items-center justify-center p-12 shadow-2xl shadow-amber-500/5">
                <BlueprintGrid />
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(217,119,6,0.08) 0%, transparent 70%)' }} />
                <div className="relative z-10 text-center space-y-6">
                  <BridgeArch className="w-full max-w-[220px] mx-auto text-amber-500/30" />
                  <div className="w-px h-12 bg-amber-500/20 mx-auto" />
                  <div>
                    <h3 className="font-display text-5xl font-black text-white tracking-tight leading-[0.92] uppercase italic mb-1">Victory<br/>Elevate</h3>
                    <p className="text-[10px] font-black text-amber-500/80 tracking-[0.4em] uppercase">Victory Christian Fellowship · New Castle, DE</p>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <p className="text-sm text-slate-400 italic">"No one can lay any foundation other than the one already laid, which is Jesus Christ."</p>
                    <p className="text-[10px] font-black text-amber-500/80 tracking-widest uppercase mt-1">1 Corinthians 3:11</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="py-14 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-black tracking-[0.15em] text-white/50 uppercase">
          <div>Log: Session_Recap_2026_V1</div>
          <div className="flex items-center gap-3"><div className="h-px w-6 bg-amber-500/20" />1 Corinthians 3:11 · The_Only_Foundation<div className="h-px w-6 bg-amber-500/20" /></div>
          <div>© 2026 Eric Brown Jr.</div>
        </div>
      </footer>
    </div>
  );
}
