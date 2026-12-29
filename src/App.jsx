import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Heart, Music, Pause, X, ArrowRight, ArrowLeft } from "lucide-react";
import c from "./config.js";

const Float = ({ items, n = 16 }) => (
  <div className="float" aria-hidden="true">
    {Array.from({ length: n }, (_, i) => (
      <span key={i} style={{ left: `${(i * 37) % 97}%`, top: `${(i * 53) % 93}%`, animationDelay: `${-i * 0.7}s` }}>{items[i % items.length]}</span>
    ))}
  </div>
);
const Confetti = () => (
  <div className="confetti" aria-hidden="true">
    {Array.from({ length: 70 }, (_, i) => (
      <i key={i} style={{ left: `${(i * 29) % 100}%`, animationDelay: `${(i % 14) / 7}s`, background: ["#873B57", "#F4B6CA", "#F8D9C7", "#e8b84a"][i % 4] }} />
    ))}
  </div>
);
const FlowerWord = ({ word }) => (
  <div className="fw" role="img" aria-label={word}>
    {[...word].map((l, i) => (
      <motion.span key={i} aria-hidden="true" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: i * 0.15, type: "spring" }}>
        <svg viewBox="-50 -50 100 100">
          {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy="-27" rx="17" ry="23" transform={`rotate(${a})`} fill={["#F4B6CA", "#e88aa8", "#f4a98c"][i % 3]} />)}
          <circle r="23" fill="#FFF8F0" />
        </svg>
        <b>{l}</b>
      </motion.span>
    ))}
  </div>
);
const Bunny = () => (
  <svg className="bunny bob" viewBox="0 0 200 220" role="img" aria-label="A cartoon bunny holding flowers">
    <g fill="#fff" stroke="#873B57" strokeWidth="3">
      <ellipse cx="72" cy="45" rx="17" ry="42" transform="rotate(-10 72 45)" /><ellipse cx="128" cy="45" rx="17" ry="42" transform="rotate(10 128 45)" />
      <ellipse cx="100" cy="172" rx="50" ry="44" /><circle cx="100" cy="105" r="50" />
    </g>
    <g fill="#873B57"><circle cx="82" cy="100" r="6" /><circle cx="118" cy="100" r="6" /><path d="M94 114h12l-6 8z" /></g>
    <path d="M88 126q12 12 24 0" stroke="#873B57" strokeWidth="3" fill="none" />
    <g fill="#F4B6CA"><circle cx="68" cy="118" r="8" /><circle cx="132" cy="118" r="8" /></g>
    <path d="M100 200L75 165M100 200L100 158M100 200L125 165" stroke="#4f8a57" strokeWidth="5" />
    {[[72, 160], [100, 150], [128, 160]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="16" fill="#e0527f" /><circle cx={x} cy={y} r="6" fill="#ffd166" /></g>)}
    <g fill="#fff" stroke="#873B57" strokeWidth="3"><circle cx="82" cy="188" r="12" /><circle cx="118" cy="188" r="12" /></g>
  </svg>
);
const Btn = (p) => <motion.button className="btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} {...p} />;

function Modal({ text, close }) {
  return (
    <motion.div className="shade" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="paper" role="dialog" onClick={(e) => e.stopPropagation()} initial={{ y: 80, rotate: -4 }} animate={{ y: 0, rotate: 0 }}>
        <button className="x" onClick={close} aria-label="Close letter"><X /></button>
        {text}
      </motion.div>
    </motion.div>
  );
}

function Opening({ next }) {
  const [open, setOpen] = useState(false);
  const go = () => { setOpen(true); setTimeout(next, 2200); };
  return (
    <>
      <Float items={["✦", "🎀", "♡", "✧"]} n={22} />
      <p className="hand big">{c.opening[0]}</p>
      <FlowerWord word={c.nickname.toUpperCase()} />
      <div className={"envelope" + (open ? " open" : "")}>
        <div className="note">for {c.nickname} ♡</div>
        <div className="front" /><div className="flap" /><div className="seal">♡</div>
        {open && <Float items={["✨"]} n={10} />}
      </div>
      <p>{c.opening[1]}</p><p className="hand">{c.opening[2]}</p>
      <Btn onClick={go} disabled={open}>OPEN YOUR SURPRISE ♡</Btn>
    </>
  );
}

const Reveal = ({ music, toggle }) => (
  <>
    <Confetti /><Float items={["🎈", "🎀", "🌸"]} n={12} />
    <h1>{c.birthday.split(" ").map((w, i) => (
      <motion.span key={i} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.3 }}>{w} </motion.span>
    ))}</h1>
    <FlowerWord word={c.name.toUpperCase()} />
    <div className="friends"><Bunny /><span className="emoji bob">🎂</span></div>
    <p className="hand big">{c.birthdayNote}</p>
    <div className="paper song"><b>{c.songTitle}</b>{"\n"}{c.song}</div>
    <Btn onClick={toggle}>{music ? "PAUSE THE TUNE" : "PLAY THE TUNE ♫"}</Btn>
  </>
);

function Museum() {
  const [seen, setSeen] = useState({});
  return (
    <>
      <h2>THE EXTRAORDINARY SPECIMEN: {c.nickname.toUpperCase()}</h2>
      <p className="hand">A rare species. Difficult to understand. Impossible to replace.</p>
      <div className="grid">{c.museum.map(([icon, name, text, extra], i) => (
        <button key={name} className="card frame" aria-expanded={!!seen[i]} onClick={() => setSeen({ ...seen, [i]: !seen[i] })}>
          <span className="emoji">{icon}</span><b>EXHIBIT {"ABCDE"[i] || i + 1}: {name}</b><span>{text}</span>
          <em className="hand">{seen[i] ? extra : "tap to investigate"}</em>
        </button>
      ))}</div>
    </>
  );
}

function Appreciate() {
  const [f, setF] = useState({});
  return (
    <>
      <h2>Okay, jokes aside...</h2>
      <p>There's actually a lot about you that I don't say enough.</p>
      <div className="grid small">{c.appreciate.map((t, i) => (
        <button key={i} className="flip" onClick={() => setF({ ...f, [i]: !f[i] })} aria-label={f[i] ? t : `Card ${i + 1}`}>
          <motion.div animate={{ rotateY: f[i] ? 180 : 0 }}>
            <span className="face">🎀<b>{i + 1}</b></span><span className="face back">{t}</span>
          </motion.div>
        </button>
      ))}</div>
    </>
  );
}

function Letters() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <h2>The Little Letter Room</h2>
      <div className="grid">{c.letters.map(([label], i) => (
        <motion.button key={label} className="mail" whileHover={{ rotate: -2, y: -6 }} onClick={() => setOpen(i)}>
          <span>♡</span><b>{label}</b>
        </motion.button>
      ))}</div>
      {open !== null && <Modal text={c.letters[open][1]} close={() => setOpen(null)} />}
    </>
  );
}

const Friend = ({ hair, dress }) => (
  <svg viewBox="0 0 100 130" width="110" aria-hidden="true">
    <circle cx="50" cy="45" r="36" fill={hair} /><circle cx="50" cy="50" r="28" fill="#f1c7a5" />
    <path d="M22 46Q30 14 72 28L78 46Q55 32 22 46" fill={hair} />
    <path d="M25 128L36 78H64L75 128Z" fill={dress} />
    <g fill="#4a2430"><circle cx="40" cy="50" r="3" /><circle cx="60" cy="50" r="3" /></g>
    <path d="M41 62q9 9 18 0" stroke="#4a2430" strokeWidth="2.5" fill="none" />
  </svg>
);

const Universe = () => (
  <>
    <Float items={["⭐", "☁️", "🌸", "🦋", "☕"]} n={18} />
    <div className="friends"><Friend hair="#4a2430" dress="#873B57" /><span className="emoji bob">☕☕</span><Friend hair="#7a4a32" dress="#e88aa8" /></div>
    <p className="hand">certified partners in nonsense ♡</p>
    <h2>{c.timelineTitle}</h2>
    <ol>{c.timeline.map(([t, d]) => (
      <motion.li key={t} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><b>{t}</b><br />{d}</motion.li>
    ))}</ol>
  </>
);

function Cake() {
  const [out, setOut] = useState(false);
  return (
    <>
      {out && <Confetti />}
      <h2>Make a wish, {c.name}.</h2>
      <div className={"cake" + (out ? " out" : "")}>
        <div className="candles">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</div>
        <div className="tier top" /><div className="tier" />
      </div>
      <Btn onClick={() => setOut(!out)}>{out ? "LIGHT THEM AGAIN" : "BLOW THE CANDLES"}</Btn>
      <p className="hand big" aria-live="polite">{out && c.wish}</p>
    </>
  );
}

function Gift() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <h2>Wait... there's one more thing.</h2>
      <div className={"gift" + (open ? " open" : "")}><div className="lid">🎀</div><div className="box" /></div>
      {!open ? <Btn onClick={() => setOpen(true)}>OPEN YOUR LAST GIFT</Btn> : (
        <><Confetti /><motion.div className="paper" initial={{ opacity: 0, y: -80, scale: 0.6 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.6 }}>{c.finalLetter}</motion.div></>
      )}
    </>
  );
}

const End = ({ replay }) => (
  <>
    <Confetti /><Float items={["♡", "🌸", "✨"]} />
    <h2>{c.ending[0]}</h2><h1>{c.ending[1]}</h1><Bunny /><p className="hand big">{c.ending[2]}</p>
    <Btn onClick={replay}>LET'S DO THIS AGAIN ♡</Btn>
  </>
);

function useMusic() {
  const [on, setOn] = useState(false);
  const ref = useRef(null);
  const stop = () => { ref.current?.(); ref.current = null; setOn(false); };
  const start = () => {
    if (c.musicSrc) {
      const a = new Audio(c.musicSrc); a.loop = true;
      a.play().catch(stop); ref.current = () => a.pause();
    } else {
      const ctx = new AudioContext();
      const notes = [[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,3]];
      let timer;
      const loop = () => {
        let t = ctx.currentTime + 0.1;
        for (const [f, b] of notes) {
          const o = ctx.createOscillator(), g = ctx.createGain(), d = b * 0.5;
          o.type = "triangle"; o.frequency.value = f;
          g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + d);
          o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d); t += d;
        }
        timer = setTimeout(loop, (t - ctx.currentTime + 1) * 1000);
      };
      loop(); ref.current = () => { clearTimeout(timer); ctx.close(); };
    }
    setOn(true);
  };
  useEffect(() => () => ref.current?.(), []);
  return [on, () => (on ? stop() : start())];
}

export default function App() {
  const [step, setStep] = useState(0);
  const [music, toggle] = useMusic();
  useEffect(() => {
    Object.entries(c.colors).forEach(([k, v]) => document.documentElement.style.setProperty("--" + k, v));
  }, []);
useEffect(() => { window.scrollTo(0, 0); }, [step]);
  const next = () => setStep((s) => s + 1);
  const pages = [<Opening next={next} />, <Reveal music={music} toggle={toggle} />, <Museum />, <Appreciate />, <Letters />, <Universe />, <Cake />, <Gift />, <End replay={() => setStep(0)} />];
  return (
    <MotionConfig reducedMotion="user">
      <header><span className="hand">{c.title}</span>
        <button className="music" onClick={toggle}>{music ? <Pause size={18} /> : <Music size={18} />} {music ? "Pause" : "Music"}</button>
      </header>
      {step === 0 && <p className="sub">{c.subtitle}</p>}
      <AnimatePresence mode="wait">
        <motion.main key={step} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}>
          {pages[step]}
          {step > 0 && step < 8 && (
            <nav>
              <button className="back" onClick={() => setStep(step - 1)}><ArrowLeft size={18} /> Back</button>
              <Btn onClick={next}>{step === 1 ? "Okay, tell me more..." : <>Next chapter <ArrowRight size={16} /></>}</Btn>
            </nav>
          )}
        </motion.main>
      </AnimatePresence>
      <footer><Heart size={14} /> made for {c.name}</footer>
    </MotionConfig>
  );
}
