// src/Factiverse.jsx
import React, { useState, useMemo } from "react";

// === FACT DATA ===
const FACTS = [
  { id: 1, category: "Space", title: "There are more trees on Earth than stars in the Milky Way", body: "Estimates suggest Earth has ~3 trillion trees, while the Milky Way has 100–400 billion stars — so there are more trees than stars in our galaxy.", tags: ["astronomy", "scale"] },
  { id: 2, category: "Animals", title: "Octopuses have three hearts", body: "Two hearts pump blood to the gills, while the third pumps it to the rest of the body. Their blood is copper-based, which is blue when oxygenated.", tags: ["biology", "weird"] },
  { id: 3, category: "Technology", title: "The first computer bug was an actual moth", body: "In 1947 a moth shorted out a relay in the Harvard Mark II calculator — engineers taped it into the logbook and called it a 'bug'.", tags: ["history", "computing"] },
  { id: 4, category: "History", title: "Cleopatra lived closer in time to the iPhone than the pyramids", body: "The Great Pyramid was completed ~2560 BCE. Cleopatra lived ~30 BCE. The iPhone launched in 2007 — Cleopatra is chronologically closer to us than to the pyramid's builders.", tags: ["timeline", "history"] },
  { id: 5, category: "Music", title: "The most streamed song isn't always the most popular worldwide", body: "Streaming trends differ by region, culture, and platform — global headlines about 'most streamed' usually reflect specific windows or services.", tags: ["culture", "music"] },
  { id: 6, category: "Space", title: "Time passes differently on GPS satellites", body: "Because of relativity — both general and special — GPS satellite clocks tick slightly faster than on Earth. Systems correct for this to keep navigation accurate.", tags: ["physics", "tech"] },
  { id: 7, category: "Animals", title: "Honey never spoils", body: "Archaeologists have found edible honey in ancient Egyptian tombs — high sugar concentration and low water content make it inhospitable to microbes.", tags: ["food", "history"] },
  { id: 8, category: "Technology", title: "There are invisible colors humans can't name", body: "Our vision is limited to a band of wavelengths; some animals (like mantis shrimp) see more color channels. Humans can imagine but not directly perceive many wavelengths.", tags: ["vision", "biology"] },
  { id: 9, category: "History", title: "Oxford University is older than the Aztec Empire", body: "Teaching at Oxford started in the late 11th century; the Aztec Empire is generally dated from the 14th–16th centuries.", tags: ["timeline", "education"] },
  { id: 10, category: "Music", title: "Sound is slower than light: you can see lightning before hearing thunder", body: "Light travels ~1,000,000 times faster than sound. This is why we often see a flash of lightning long before the thunder reaches us.", tags: ["physics", "nature"] },
];

const CATEGORIES = ["All", "Space", "Technology", "History", "Animals", "Music"];

function NeonTitle({ children }) {
  return (
    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-200 to-indigo-400 drop-shadow-lg">
      {children}
    </h1>
  );
}

function ParticleSky() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="animate-slow-float absolute -left-20 -top-10 w-[600px] h-[600px] bg-gradient-to-br from-purple-700/30 via-cyan-400/20 to-transparent rounded-full filter blur-3xl opacity-60"></div>
      <div className="animate-slow-float-delay absolute right-0 top-32 w-[450px] h-[450px] bg-gradient-to-tr from-indigo-700/20 via-sky-400/10 to-transparent rounded-full filter blur-2xl opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(closest-side,#ffffff10,transparent)] opacity-10 mix-blend-screen"></div>
    </div>
  );
}

function Nav({ current, onNav }) {
  return (
    <nav className="flex gap-4 items-center">
      {[
        ["Home", "home"],
        ["Explore", "explore"],
        ["Fact of the Day", "fod"],
        ["About", "about"],
      ].map(([label, key]) => (
        <button
          key={key}
          onClick={() => onNav(key)}
          className={`px-3 py-2 rounded-md text-sm transition-all border border-transparent hover:border-cyan-400/40 ${current === key ? 'bg-gradient-to-r from-cyan-700/30 to-indigo-800/30 ring-1 ring-cyan-300/20' : 'bg-transparent'}`}>
          {label}
        </button>
      ))}
    </nav>
  );
}

function FactCard({ fact }) {
  return (
    <article className="max-w-3xl mx-auto p-6 rounded-2xl backdrop-blur-md bg-gradient-to-b from-white/3 to-white/2 border border-white/5 shadow-2xl">
      <h3 className="text-xl font-semibold mb-2">{fact.title}</h3>
      <p className="text-sm leading-relaxed text-slate-200">{fact.body}</p>
      <div className="mt-4 flex gap-2">
        <span className="text-xs px-2 py-1 rounded-full bg-white/6 border border-white/4">{fact.category}</span>
        {fact.tags.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/3">#{t}</span>
        ))}
      </div>
    </article>
  );
}

function Home({ onGenerate, lastFact }) {
  return (
    <section className="space-y-8 px-4 sm:px-8">
      <div className="text-center">
        <NeonTitle>Welcome to the Factiverse</NeonTitle>
        <p className="mt-3 text-sm text-slate-300 max-w-2xl mx-auto">A futuristic hub of short, sharp fun facts — click the neon button and let curiosity spark.</p>
      </div>

      <div className="flex justify-center">
        <button onClick={onGenerate} className="px-6 py-4 rounded-xl text-lg font-semibold tracking-wide transform transition hover:-translate-y-1 active:scale-95 border border-cyan-300/40 bg-gradient-to-r from-cyan-700/40 to-indigo-800/30 backdrop-blur-md">
          ⚡ Generate Fun Fact
        </button>
      </div>

      <div>
        {lastFact ? (
          <div className="mt-6">
            <FactCard fact={lastFact} />
          </div>
        ) : (
          <p className="text-center text-slate-400">No fact generated yet — press the neon button to begin.</p>
        )}
      </div>
    </section>
  );
}

function Explore({ onPickCategory }) {
  return (
    <section className="px-4 sm:px-8">
      <h2 className="text-2xl font-bold mb-4">Explore Categories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => onPickCategory(c)} className="rounded-xl p-4 flex flex-col items-center justify-center min-h-[110px] border border-white/6 hover:scale-105 transform transition bg-gradient-to-br from-white/3 to-transparent">
            <div className="text-sm font-semibold">{c}</div>
            <div className="text-xs mt-2 text-slate-300">{c === 'All' ? FACTS.length : FACTS.filter(f => f.category === c).length} facts</div>
          </button>
        ))}
      </div>
    </section>
  );
}

function FactList({ category, onBack }) {
  const list = category && category !== 'All' ? FACTS.filter(f => f.category === category) : FACTS;
  return (
    <section className="px-4 sm:px-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{category || 'All'} Facts</h2>
        <button onClick={onBack} className="text-sm px-3 py-2 rounded-md border border-white/5">Back</button>
      </div>
      <div className="space-y-4">
        {list.map(f => (
          <FactCard key={f.id} fact={f} />
        ))}
      </div>
    </section>
  );
}

function FactOfDay() {
  // choose deterministic fact based on current date so it changes daily
  const index = useMemo(() => {
    const date = new Date();
    const seed = date.getFullYear() * 10000 + (date.getMonth()+1) * 100 + date.getDate();
    return seed % FACTS.length;
  }, []);
  const fact = FACTS[index];
  return (
    <section className="px-4 sm:px-8">
      <h2 className="text-2xl font-bold mb-4">Fact of the Day</h2>
      <div className="max-w-3xl">
        <FactCard fact={fact} />
      </div>
      <p className="mt-4 text-sm text-slate-400">Fact chosen by the cosmic RNG — updates automatically each day.</p>
    </section>
  );
}

function About() {
  return (
    <section className="px-4 sm:px-8 max-w-3xl">
      <h2 className="text-2xl font-bold mb-3">About the Factiverse</h2>
      <p className="text-slate-300 leading-relaxed">Factiverse is a compact, futuristic hub designed to deliver short, interesting facts across science, history, music, and culture. Built with a neon sci-fi aesthetic, it aims to make curiosity feel like exploring an archive aboard a starship.</p>
      <p className="mt-3 text-slate-300">Use the "Generate Fun Fact" button or explore categories. All facts are curated and read-only — a safe place to discover and learn.</p>
      <div className="mt-6 text-sm text-slate-400">Made with curiosity ✨</div>
    </section>
  );
}

export default function Factiverse() {
  const [route, setRoute] = useState('home');
  const [lastFact, setLastFact] = useState(null);
  const [pickedCategory, setPickedCategory] = useState(null);

  function generateFact() {
    const idx = Math.floor(Math.random() * FACTS.length);
    setLastFact(FACTS[idx]);
    setRoute('home');
  }

  return (
    <div className="min-h-screen relative bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-100 font-sans antialiased">
      <ParticleSky />

      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-black font-bold">FV</div>
          <div>
            <div className="text-sm opacity-80">Factiverse</div>
            <div className="text-xs text-slate-400">A futuristic hub of fun facts</div>
          </div>
        </div>
        <Nav current={route} onNav={(r) => { setRoute(r); setPickedCategory(null); }} />
      </header>

      <main className="max-w-6xl mx-auto py-8">
        {route === 'home' && <Home onGenerate={generateFact} lastFact={lastFact} />}
        {route === 'explore' && !pickedCategory && <Explore onPickCategory={(c) => { setPickedCategory(c); setRoute('explore'); }} />}
        {route === 'explore' && pickedCategory && <FactList category={pickedCategory} onBack={() => setPickedCategory(null)} />}
        {route === 'fod' && <FactOfDay />}
        {route === 'about' && <About />}
      </main>

      <footer className="max-w-6xl mx-auto p-6 text-center text-sm text-slate-400">
        <div>© Factiverse • Built with a sci-fi vibe</div>
      </footer>

      <style>{`
        @keyframes slowFloat { 0% { transform: translateY(0px) } 50% { transform: translateY(-40px) } 100% { transform: translateY(0px) } }
        .animate-slow-float { animation: slowFloat 14s ease-in-out infinite; }
        .animate-slow-float-delay { animation: slowFloat 18s ease-in-out 3s infinite; }
        .backdrop-blur-md { backdrop-filter: blur(6px); }
      `}</style>
    </div>
  );
}
