import { useEffect, useRef, useState } from "react";

const PASS = "1212";
const LETTER = `Baby လေးရေ
Happy Birthday ပါနော် 🐧

ပျော်စရာ ၂၃ နှစ်ပြည့် မွေးနေ့လေး ဖြစ်ပါစေ။

နောက်နှစ်တွေကစပြီး Baby လေးရဲ့ မွေးနေ့တိုင်း KoKo ဘေးနားမှာ အမြဲရှိနေမယ်နော်။

ချစ်တယ် ❤️
— KoKo`;
const HER_PHOTO = "/her.jpg";
const PHOTOS = ["/photo1.jpg", "/photo2.jpg", "/photo3.png", "/photo4.png"];
// =================================

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Padauk:wght@400;700&display=swap");
.app { font-family: Caveat, Padauk, cursive; font-size: 1.15rem; transition: background-color 1.2s; line-height: 1.8; }
@keyframes show { 0% { opacity: 0; transform: translateY(20px); } 20%, 80% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes pop { from { opacity: 0; transform: scale(.4); } }
@keyframes slide { to { transform: translateX(-50%); } }
.msg { animation: show 2.5s both; }
.pop { animation: pop .8s ease both; }
.wall { position: absolute; inset: 0; background: radial-gradient(circle at 50% 8%, #ffe6b0cc, transparent 55%), radial-gradient(#fff5 2px, transparent 3px) 0 0 / 34px 34px, linear-gradient(#d99a9a, #b96f78); }
@keyframes pan { from { background-position: 0% 50%; } to { background-position: 100% 50%; } }
@media (orientation: portrait) { .room { animation: pan 30s ease-in-out infinite alternate; } }
.floor { position: absolute; inset: auto 0 0; height: 22%; border-top: 12px solid #f3e3c8; background: repeating-linear-gradient(90deg, #8a5a3b 0 70px, #6f452c 70px 73px); }
.tag { background: #fff6e3; color: #5a2e22; border: 2px solid #5a2e22; border-radius: 8px 16px 9px 14px; box-shadow: 3px 4px 0 #5a2e22; transform: rotate(-2deg); }
.tag:nth-child(even) { transform: rotate(2deg); }
.tag:active { box-shadow: 0 0 0 #5a2e22; translate: 3px 4px; }
.slide { display: flex; width: max-content; animation: slide 16s linear infinite; }
`;
const btn = "tag px-5 py-2 text-xl font-bold";

function playSong() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  const notes = [[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]];
  let t = ctx.currentTime;
  notes.forEach(([freq, beats]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const len = beats * 0.45;
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + len);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + len);
    t += len;
  });
}

function Intro({ onDone }) {
  const lines = ["Hey 👋", "နည်းနည်း မထူးဆန်းနေဘူးလား\nFeels a little strange, right? 🤔", "အရမ်းမှောင်နေတာပဲနော်\nIt’s so dark in here 🌚"];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= lines.length) return;
    const id = setTimeout(() => setI(i + 1), 2500);
    return () => clearTimeout(id);
  }, [i]);

  if (i < lines.length) return <p key={i} className="msg whitespace-pre-line text-2xl text-white">{lines[i]}</p>;
  return (
    <div className="pop space-y-6 text-white">
      <div className="text-8xl grayscale">💡</div>
      <button className={btn} onClick={onDone}>မီးလေး အရင်ထွန်းလိုက် · Turn on the light ✨</button>
    </div>
  );
}

function Envelope({ onOpen }) {
  const [locked, setLocked] = useState(false);
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);

  const press = (k) => {
    setWrong(false);
    const next = k === "⌫" ? code.slice(0, -1) : code + k;
    if (next.length < PASS.length) return setCode(next);
    if (next === PASS) return onOpen();
    setCode("");
    setWrong(true);
  };

  if (!locked)
    return (
      <button className="pop tag space-y-4 p-6" onClick={() => setLocked(true)}>
        <div className="animate-bounce text-9xl">✉️</div>
        <p className="text-xl font-bold">စာအိတ်လေး ဖွင့်ကြည့်ပါလား<br />Won’t you open it? 💌</p>
      </button>
    );

  return (
    <div className="pop rounded-3xl bg-white p-6 shadow-2xl">
      <div className="text-5xl">🔒</div>
      <p className="my-3 text-2xl">{wrong ? "မှားနေတယ် · Try again 🥺" : "♥".repeat(code.length) + "♡".repeat(PASS.length - code.length)}</p>
      <div className="mx-auto grid max-w-xs grid-cols-3 gap-2">
        {["1","2","3","4","5","6","7","8","9","⌫","0"].map((k) => (
          <button key={k} onClick={() => press(k)} className="tag py-2 text-2xl font-bold">{k}</button>
        ))}
      </div>
    </div>
  );
}

function Photo({ src }) {
  const [missing, setMissing] = useState(false);
  return missing ? (
    <div className="flex h-full items-center justify-center text-5xl">📷</div>
  ) : (
    <img src={src} alt="အမှတ်တရ" onError={() => setMissing(true)} className="h-full w-full object-cover" />
  );
}

function Gallery() {
  return (
    <div className="pop overflow-hidden py-4">
      <div className="slide">
        {[...PHOTOS, ...PHOTOS].map((src, i) => (
          <div key={i} className={`mr-4 h-52 w-40 shrink-0 bg-white p-2 pb-6 shadow-xl ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
            <Photo src={src} />
          </div>
        ))}
      </div>
    </div>
  );
}

const ROCKS = [100, 175, 250, 325];
const HEARTS = [65, 135, 210, 285, 360];
const GOAL = 410;
const fresh = () => ({ x: 0, y: 0, v: 0, jumps: 0, lives: 3, safe: 0, got: [], status: "ready" });

const COMIC = [
  { art: "🏃💨🌵", text: "မင်းသားလေး KoKo ဟာ ကန္တာရကို ဖြတ်ပြီး ပြေးလာပါတယ်။ " },
  { art: "👸🍜", text: "ကောင်မလေးကတော့ ကြောက်မနေပါဘူး… ခေါက်ဆွဲ စားနေပါတယ်။" },
  { art: "🦸❤️👸", text: "“ကယ်ဖို့ ရောက်ပြီ!” “နောက်ကျတယ်… မုန့်ရော ပါလား?” 🙄" },
  { art: "🥰", text: "နောက်ဆုံးတော့ မင်းသားလေးက ကောင်မလေးကို ကယ်လိုက်နိုင်ပါပြီ။ ထိုအချိန်မှာ ကောင်မလေး အရမ်းပျော်သွားပါတယ်… မုန့်ပါလာလို့ပါ 🍰", photo: "/comic.jpg" },
];

function Comic() {
  return (
    <div className="space-y-3">
      {COMIC.map((c, i) => (
        <div key={i} className="pop rounded-lg border-4 border-stone-900 bg-white p-3 text-stone-900 shadow-lg" style={{ animationDelay: `${i * 2}s` }}>
          {c.photo ? (
            <div className="mb-2 h-64 border-2 border-stone-900"><Photo src={c.photo} /></div>
          ) : (
            <div className="bg-yellow-100 py-4 text-5xl">{c.art}</div>
          )}
          <p className="mt-2 font-bold">{c.text}</p>
        </div>
      ))}
    </div>
  );
}

function Game() {
  const g = useRef(fresh());
  const [, draw] = useState(0);

  useEffect(() => {
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const s = g.current;
      if (s.status !== "run") return;
      s.x += 28 * dt;
      s.v -= 800 * dt;
      s.y = Math.max(0, s.y + s.v * dt);
      if (s.y === 0) s.jumps = 0;
      s.safe = Math.max(0, s.safe - dt);
      HEARTS.forEach((h) => {
        if (Math.abs(h - s.x - 12) < 6 && s.y > 20 && !s.got.includes(h)) s.got.push(h);
      });
      if (!s.safe && s.y < 22 && ROCKS.some((r) => Math.abs(r - s.x - 12) < 4)) {
        s.lives -= 1;
        s.safe = 1.2;
        if (!s.lives) s.status = "lost";
      }
      if (s.x >= GOAL - 24) s.status = "won";
      draw(now);
    }, 16);
    return () => clearInterval(id);
  }, []);

  const jump = () => {
    const s = g.current;
    if (s.status === "won" || s.status === "lost") g.current = { ...fresh(), status: "run" };
    else if (s.status === "ready") s.status = "run";
    else if (s.jumps < 2) { s.v = 330; s.jumps += 1; }
    draw(performance.now());
  };

  const s = g.current;
  const running = s.status === "run";
  const at = (pos) => ({ left: `${pos - s.x}%` });

  return (
    <div className="pop space-y-3">
      <h2 className="text-2xl font-bold">Rescue the birthday girl 👸</h2>
      <div className="flex justify-between font-bold">
        <span>{"❤️".repeat(s.lives)}{"🤍".repeat(3 - s.lives)}</span>
        <span>💖 {s.got.length}/{HEARTS.length}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-rose-200">
        <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, (s.x / (GOAL - 24)) * 100)}%` }} />
      </div>
      <button
        onPointerDown={jump}
        onKeyDown={(e) => e.key === " " && jump()}
        aria-label="Jump"
        className="relative block h-64 w-full touch-none select-none overflow-hidden rounded-3xl border-4 border-white text-4xl shadow-2xl"
        style={{ background: "linear-gradient(#1e1b4b, #7c3aed 55%, #fda4af)" }}
      >
        <span className="absolute right-6 top-4">🌙</span>
        {[10, 30, 55, 80, 105].map((p, i) => (
          <span key={p} className="absolute text-sm" style={{ left: `${(((p - s.x * 0.2) % 110) + 110) % 110}%`, top: 12 + (i % 3) * 22 }}>✨</span>
        ))}
        {[0, 45, 90, 135].map((p) => (
          <span key={p} className="absolute h-24 w-40 rounded-t-full bg-indigo-900 opacity-60" style={{ left: `${((((p - s.x * 0.5) % 180) + 180) % 180) - 40}%`, bottom: 20 }} />
        ))}
        <span className="absolute inset-x-0 bottom-0 h-8 border-t-8 border-emerald-400" style={{ background: "repeating-linear-gradient(90deg, #854d0e 0 20px, #713f12 20px 40px)", backgroundPositionX: -s.x * 6 }} />
        {HEARTS.filter((h) => !s.got.includes(h)).map((h) => (
          <span key={h} className="absolute animate-pulse text-2xl" style={{ ...at(h), bottom: 96 }}>💖</span>
        ))}
        {ROCKS.map((r) => (
          <span key={r} className="absolute" style={{ ...at(r), bottom: 28 }}>🌵</span>
        ))}
        <span className="absolute animate-bounce text-6xl" style={{ ...at(GOAL), bottom: 28 }}>👸</span>
        <span className={`absolute text-5xl ${s.safe ? "animate-pulse opacity-60" : ""}`} style={{ left: "12%", bottom: 28 + s.y + (running && !s.y ? Math.abs(Math.sin(s.x * 1.5)) * 6 : 0), transform: `scaleX(-1) rotate(${s.y ? 12 : 0}deg)` }}>🏃</span>
        {!running && (
          <span className="absolute inset-0 flex items-center justify-center whitespace-pre-line bg-black/40 p-4 text-2xl font-bold text-white">
            {s.status === "won" ? "ကောင်မလေးကို ကယ်လိုက်နိုင်ပါပြီ 🎉\n💑 Happy Birthday!" : s.status === "lost" ? "အို! ထပ်ကြိုးစားကြည့်ပါ\nTap to retry" : "▶ Tap to start\nနှစ်ချက်နှိပ်ရင် အမြင့်ခုန်မယ်"}
          </span>
        )}
      </button>
      {s.status === "won" && <Comic />}
    </div>
  );
}

function Room() {
  const tape = "absolute h-6 w-16 bg-amber-100 opacity-80";
  return (
    <div aria-hidden="true" className="pop pointer-events-none fixed inset-0">
      <div className="room absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/room.jpg)" }} />
      <div className="absolute inset-0 bg-black/20" />
      {/* one taped photo */}
      <div className="absolute left-1/2 top-12 h-44 w-36 -translate-x-1/2 -rotate-3 bg-white p-2 pb-6 shadow-2xl">
        <Photo src={HER_PHOTO} />
        <span className={`${tape} -left-6 -top-1 -rotate-45`} />
        <span className={`${tape} -right-6 -top-1 rotate-45`} />
      </div>
    </div>
  );
}

function Cake({ onDone }) {
  const [lit, setLit] = useState([false, false, false]);
  const [bites, setBites] = useState(0);
  const ready = lit.every(Boolean);

  useEffect(() => {
    if (bites < 3) return;
    const id = setTimeout(onDone, 1000);
    return () => clearTimeout(id);
  }, [bites]);

  const edge = 100 - bites * 33;
  const clip = bites
    ? `polygon(0 0, ${Array.from({ length: 13 }, (_, k) => `${edge - 9 * Math.abs(Math.sin((k * Math.PI) / 3))}% ${(k * 100) / 12}%`).join(", ")}, 0 100%)`
    : "none";

  return (
    <div className="pop space-y-4 text-amber-50">
      <p className="whitespace-pre-line text-2xl font-bold">
        {bites >= 3 ? "စားလို့ကောင်းလား 🐧💕" : ready ? "Cake လေး စားလိုက်ပါအုံး 🍰" : "ဖယောင်းတိုင်လေး မီးထွန်းပါအုံး 🕯️"}
      </p>
      <div
        onClick={() => ready && setBites((b) => Math.min(b + 1, 3))}
        className={`relative mx-auto h-52 w-56 transition-all duration-700 ${bites >= 3 ? "scale-0 opacity-0" : ""}`}
        style={{ clipPath: clip }}
      >
        <div className="absolute inset-x-0 top-0 flex h-20 items-end justify-center gap-6">
          {lit.map((on, i) => (
            <button key={i} aria-label={`Candle ${i + 1}`} onClick={() => setLit((l) => l.map((v, j) => v || j === i))} className="flex h-20 w-10 flex-col items-center justify-end">
              <span className={`mb-1 h-5 w-3 rounded-full ${on ? "animate-pulse bg-amber-300" : "bg-transparent"}`} style={on ? { boxShadow: "0 0 20px 8px #fbbf2499" } : undefined} />
              <span className="h-10 w-2 rounded" style={{ background: "repeating-linear-gradient(45deg, #fff 0 4px, #f472b6 4px 8px)" }} />
            </button>
          ))}
        </div>
        <div className="absolute left-8 top-20 h-14 w-40 rounded-t-2xl bg-rose-200">
          <div className="h-5 rounded-t-2xl bg-rose-50" />
        </div>
        <div className="absolute left-2 h-16 w-52 rounded-t-2xl bg-rose-300" style={{ top: 136 }}>
          <div className="h-5 rounded-t-2xl bg-rose-50" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-2 rounded-full bg-stone-200" />
      </div>
    </div>
  );
}

function Home() {
  const [step, setStep] = useState("letter");
  const [tab, setTab] = useState("");

  if (step === "letter")
    return (
      <div className="pop space-y-4 rounded-2xl p-6 shadow-2xl" style={{ background: "repeating-linear-gradient(#fffaf0 0 31px, #f1d9c9 31px 32px)" }}>
        <p className="whitespace-pre-line text-center text-xl">{LETTER}</p>
        <button className={btn} onClick={() => setStep("cake")}>Next · ရှေ့ဆက်မယ် 🐧</button>
      </div>
    );

  if (step === "cake") return <Cake onDone={() => setStep("menu")} />;

  return (
    <div className="pop space-y-6">
      <div className="flex justify-center gap-3">
        <button className={btn} onClick={() => setTab("gallery")}>ဓာတ်ပုံ · Gallery 📸</button>
        <button className={btn} onClick={() => setTab("game")}>ဂိမ်း · Game 🎮</button>
      </div>
      <button className={btn} onClick={() => setTab("video")}>မွေးနေ့ရှင်လေးရဲ့မှာစကား 🎥</button>
      {tab === "video" && (
        <video src="/wish.mp4" controls autoPlay playsInline className="pop w-full rounded-2xl border-8 border-white bg-black shadow-2xl" />
      )}
      {tab === "gallery" && <Gallery />}
      {tab === "game" && <div className="rounded-2xl bg-amber-50 p-3"><Game /></div>}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("intro");

  return (
    <div className={`app relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 text-center text-pink-900 ${page === "intro" ? "bg-black" : "bg-stone-800"}`}>
      <style>{CSS}</style>
      {page !== "intro" && <Room />}
      <main className="relative w-full max-w-md pb-10 pt-56">
        {page === "intro" && <Intro onDone={() => setPage("envelope")} />}
        {page === "envelope" && <Envelope onOpen={() => { setPage("home"); playSong(); }} />}
        {page === "home" && <Home />}
      </main>
    </div>
  );
}
