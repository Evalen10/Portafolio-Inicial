import React, { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
// DATOS DE CONTACTO
// ─────────────────────────────────────────────────────────────
const CONTACT = {
  email: "elias.valenzuelam98@gmail.com",
  linkedin: "https://www.linkedin.com/in/elias-valenzuelam/",
  whatsapp: "https://wa.me/56955309296",
  // github: "https://github.com/Evalen10", // guardado para cuando subas proyectos
};

const T = {
  es: {
    menu: { about: "Perfil", projects: "Misiones", experience: "Trayectoria", skills: "Habilidades", contact: "Contacto" },
    pressStart: "▼ NUEVA PARTIDA",
    role: "Desarrollador Full-Stack",
    heroTitle: "Construyo aplicaciones web completas, de la idea a producción.",
    heroSub: "React · TypeScript · FastAPI · Supabase. Sistemas con integraciones de pago, automatizaciones e inteligencia artificial.",
    cta1: "Ver misiones",
    cta2: "Contactar",
    aboutTitle: "Perfil del personaje",
    aboutBody: [
      "Soy Ingeniero Civil Informático, enfocado en desarrollo web full-stack. Diseño y construyo soluciones reales: desde productos propios hasta plataformas a medida para clientes.",
      "Me importa que lo que entrego funcione bien, se vea profesional y resuelva un problema concreto. Manejo integraciones complejas como pasarelas de pago, OAuth, automatizaciones y servicios con IA.",
    ],
    statsLabel: "Atributos",
    stats: [
      { k: "Frontend", v: 90 }, { k: "Backend", v: 85 },
      { k: "Integraciones", v: 88 }, { k: "Resolución", v: 92 },
    ],
    projectsTitle: "Misiones completadas",
    projectsSub: "Proyectos reales en producción.",
    experienceTitle: "Bitácora de trayectoria",
    experienceSub: "Mi recorrido profesional y académico.",
    timeline: [
      {
        period: "2024",
        title: "Ingeniero Civil Informático",
        org: "Universidad Andrés Bello",
        body: "Titulación con proyecto de tesis: un asistente de tareas escolares basado en IA, desarrollado con React, FastAPI e integración con OpenAI.",
        tag: "Formación",
      },
      {
        period: "2024 — Actualidad",
        title: "Analista de Control de Riesgo Jr.",
        org: "Itaú Chile",
        body: "Análisis de riesgo crediticio: monitoreo de mora diaria y vintages, y seguimiento del desempeño de modelos. Trabajo con grandes volúmenes de datos en un entorno bancario de alta exigencia.",
        tag: "Experiencia actual",
      },
      {
        period: "2025 — Actualidad",
        title: "Desarrollador Full-Stack Freelance",
        org: "Proyectos propios y para clientes",
        body: "Desarrollo de aplicaciones web completas: ReservaPlus (SaaS propio) y PackGo (plataforma para cliente), con integraciones de pago, automatizaciones e IA.",
        tag: "Desarrollo",
      },
    ],
    skillsTitle: "Inventario de habilidades",
    contactTitle: "Iniciar conversación",
    contactSub: "¿Tienes un proyecto en mente? Conversemos.",
    live: "Visitar",
    role1: "Proyecto propio",
    role2: "Proyecto para cliente",
    statusDone: "COMPLETADO",
  },
  en: {
    menu: { about: "Profile", projects: "Quests", experience: "Journey", skills: "Skills", contact: "Contact" },
    pressStart: "▼ NEW GAME",
    role: "Full-Stack Developer",
    heroTitle: "I build complete web applications, from idea to production.",
    heroSub: "React · TypeScript · FastAPI · Supabase. Systems with payment integrations, automations and artificial intelligence.",
    cta1: "View quests",
    cta2: "Contact",
    aboutTitle: "Character profile",
    aboutBody: [
      "I'm a Computer Engineer focused on full-stack web development. I design and build real solutions: from my own products to custom platforms for clients.",
      "I care that what I deliver works well, looks professional and solves a concrete problem. I handle complex integrations like payment gateways, OAuth, automations and AI services.",
    ],
    statsLabel: "Attributes",
    stats: [
      { k: "Frontend", v: 90 }, { k: "Backend", v: 85 },
      { k: "Integrations", v: 88 }, { k: "Problem-solving", v: 92 },
    ],
    projectsTitle: "Completed quests",
    projectsSub: "Real projects in production.",
    experienceTitle: "Journey log",
    experienceSub: "My professional and academic path.",
    timeline: [
      {
        period: "2024",
        title: "Computer Engineer",
        org: "Universidad Andrés Bello",
        body: "Graduated with a thesis project: an AI-powered school homework assistant built with React, FastAPI and OpenAI integration.",
        tag: "Education",
      },
      {
        period: "2024 — Present",
        title: "Jr. Risk Control Analyst",
        org: "Itaú Chile",
        body: "Credit risk analysis: daily delinquency and vintage monitoring, and model performance tracking. Working with large data volumes in a demanding banking environment.",
        tag: "Current role",
      },
      {
        period: "2025 — Present",
        title: "Freelance Full-Stack Developer",
        org: "Personal & client projects",
        body: "Building complete web applications: ReservaPlus (own SaaS) and PackGo (client platform), with payment integrations, automations and AI.",
        tag: "Development",
      },
    ],
    skillsTitle: "Skill inventory",
    contactTitle: "Start conversation",
    contactSub: "Have a project in mind? Let's talk.",
    live: "Visit",
    role1: "Personal project",
    role2: "Client project",
    statusDone: "CLEARED",
  },
};

const PROJECTS = [
  {
    name: "ReservaPlus", url: "https://reservaplus.cl", roleKey: "role1",
    img: "/reservaplus.jpg",
    desc: {
      es: "Plataforma SaaS de reservas online para profesionales independientes. Pagos con Flow (únicos y recurrentes), sincronización con Google Calendar, boletas electrónicas y recordatorios automáticos.",
      en: "SaaS booking platform for independent professionals. Flow payments (one-time & recurring), Google Calendar sync, e-invoicing and automatic reminders.",
    },
    tags: ["React", "TypeScript", "Supabase", "Flow", "OAuth 2.0", "AES-256"],
  },
  {
    name: "PackGo", url: "https://packgo.cl", roleKey: "role2",
    img: "/packgo.jpg",
    desc: {
      es: "Plataforma de cotización de mudanzas que conecta personas con empresas de transporte. Motor de cotización automática según volumen, distancia y tipo de servicio.",
      en: "Moving quote platform connecting people with transport companies. Automatic quoting engine based on volume, distance and service type.",
    },
    tags: ["React 18", "TypeScript", "Vite", "Supabase", "Deno", "Scraping"],
  },
];

const SKILLS = [
  { group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Vite", "React Router"] },
  { group: "Backend", items: ["FastAPI", "Python", "Node.js", "Supabase", "PostgreSQL", "Deno"] },
  { group: "Integraciones", items: ["Flow", "Google Calendar", "OpenAI", "OAuth 2.0", "SMTP"] },
  { group: "Infra & Tools", items: ["Vercel", "Git", "REST APIs", "Edge Functions"] },
];

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, shown];
}
function Reveal({ children, delay = 0 }) {
  const [ref, shown] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: shown ? 1 : 0, transform: shown ? "translateY(0)" : "translateY(26px)",
      transition: `opacity .7s ease ${delay}s, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}s`,
    }}>{children}</div>
  );
}

// ── Paleta inspirada en Final Fantasy IX: pergamino, oro envejecido,
//    azul terciopelo profundo, granate. Más cálida y medieval.
const PAL = {
  bg: "#0e0b18",
  bgVignette: "#1a132b",
  parchment: "#e8d8b0",
  gold: "#c9a44c",
  goldLight: "#e6c878",
  goldDim: "#7d6324",
  velvet: "#241a3d",
  velvetEdge: "#3a2a5c",
  garnet: "#9e4a52",
  text: "#f0e6d2",
  dim: "#b7a98c",
  ink: "#2a2038",
};

// Marco ornamentado estilo FF IX (esquinas con filigrana + doble borde)
function FFWindow({ children, glow, style, className }) {
  const C = PAL;
  return (
    <div className={className} style={{
      position: "relative",
      background: "linear-gradient(165deg, rgba(36,26,61,.94), rgba(20,14,38,.97))",
      border: `1px solid ${C.goldDim}`,
      borderRadius: 10,
      boxShadow: glow
        ? `0 0 0 4px ${C.velvet} inset, 0 0 0 5px ${C.goldDim} inset, 0 0 26px rgba(201,164,76,.13), 0 10px 30px rgba(0,0,0,.4)`
        : `0 0 0 4px ${C.velvet} inset, 0 0 0 5px ${C.goldDim} inset, 0 8px 24px rgba(0,0,0,.35)`,
      ...style,
    }}>
      {/* esquinas de filigrana */}
      {[
        { t: -1, l: -1, r: false, b: false },
        { t: -1, r: -1, l: false, b: false },
        { b: -1, l: -1, t: false, r: false },
        { b: -1, r: -1, t: false, l: false },
      ].map((p, i) => (
        <span key={i} style={{
          position: "absolute", width: 16, height: 16, pointerEvents: "none",
          borderTop: p.t !== false ? `2px solid ${C.goldLight}` : "none",
          borderBottom: p.b !== false ? `2px solid ${C.goldLight}` : "none",
          borderLeft: p.l !== false ? `2px solid ${C.goldLight}` : "none",
          borderRight: p.r !== false ? `2px solid ${C.goldLight}` : "none",
          borderRadius: i === 0 ? "8px 0 0 0" : i === 1 ? "0 8px 0 0" : i === 2 ? "0 0 0 8px" : "0 0 8px 0",
          top: p.t, bottom: p.b, left: p.l, right: p.r,
          filter: "drop-shadow(0 0 3px rgba(201,164,76,.5))",
        }} />
      ))}
      {/* gema central superior */}
      <span style={{
        position: "absolute", top: -5, left: "50%", transform: "translateX(-50%) rotate(45deg)",
        width: 8, height: 8, background: C.garnet, border: `1px solid ${C.goldLight}`,
        boxShadow: `0 0 8px ${C.garnet}`, pointerEvents: "none",
      }} />
      {children}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("es");
  const t = T[lang];
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const id = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(id); }, []);
  const C = PAL;
  const pixel = "'Press Start 2P', monospace";
  const heading = "'Cinzel', 'Trajan Pro', serif";
  const body = "'Spectral', Georgia, serif";

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", fontFamily: body, overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Cinzel:wght@500;600;700&family=Spectral:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }
        ::selection { background: ${C.gold}; color: ${C.bg}; }
        .vignette {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background:
            radial-gradient(ellipse 90% 70% at 50% 0%, rgba(58,42,92,.55), transparent 70%),
            radial-gradient(ellipse 70% 50% at 80% 90%, rgba(158,74,82,.12), transparent 60%),
            radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,.45) 100%);
        }
        .motes {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: .5;
          background:
            radial-gradient(2px 2px at 15% 40%, rgba(230,200,120,.6), transparent),
            radial-gradient(1.5px 1.5px at 70% 25%, rgba(230,200,120,.5), transparent),
            radial-gradient(2px 2px at 45% 75%, rgba(240,230,210,.4), transparent),
            radial-gradient(1.5px 1.5px at 88% 60%, rgba(230,200,120,.45), transparent),
            radial-gradient(1px 1px at 30% 90%, rgba(240,230,210,.4), transparent);
          background-size: 500px 500px, 600px 600px, 450px 450px, 550px 550px, 500px 500px;
          animation: drift 20s ease-in-out infinite alternate;
        }
        @keyframes drift { from { transform: translateY(0); } to { transform: translateY(-18px); } }
        .menuitem { transition: color .18s, transform .18s; position: relative; }
        .menuitem:hover { color: ${C.goldLight} !important; transform: translateX(2px); }
        .menuitem:hover .cursor { opacity: 1; transform: translateX(0); }
        .cursor { opacity: 0; transform: translateX(-6px); transition: opacity .18s, transform .18s; color: ${C.goldLight}; }
        .qcard { transition: transform .3s cubic-bezier(.2,.7,.2,1), box-shadow .3s; }
        .qcard:hover { transform: translateY(-5px); }
        .btnff { transition: transform .18s, background .2s, color .2s, box-shadow .25s; }
        .btnff:hover { transform: translateY(-2px); background: ${C.gold} !important; color: ${C.bg} !important; box-shadow: 0 0 18px rgba(201,164,76,.4); }
        .tagff { transition: border-color .2s, color .2s, background .2s; }
        .tagff:hover { border-color: ${C.goldLight} !important; color: ${C.goldLight} !important; background: rgba(201,164,76,.08) !important; }
        .blink { animation: blink 1.2s steps(2) infinite; }
        @keyframes blink { 50% { opacity: .3; } }
        .barfill { animation: fill 1.2s cubic-bezier(.2,.7,.2,1) forwards; }
        @keyframes fill { from { width: 0; } }
        .langff { transition: background .2s, color .2s; }
        .divider { display:flex; align-items:center; justify-content:center; gap:10px; }
        @media (max-width: 720px){ .aboutgrid { grid-template-columns: 1fr !important; } }
      `}</style>

      <div className="vignette" />
      <div className="motes" />

      <div style={{ position: "relative", zIndex: 3 }}>
        {/* NAV */}
        <nav style={{ position: "sticky", top: 0, zIndex: 40, backdropFilter: "blur(8px)", background: "rgba(14,11,24,.85)", borderBottom: `1px solid ${C.goldDim}` }}>
          <div style={{ maxWidth: 1060, margin: "0 auto", padding: "16px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <a href="#top" style={{ fontFamily: heading, fontSize: 19, color: C.goldLight, letterSpacing: ".06em", fontWeight: 700 }}>
              Elías Valenzuela
            </a>
            <div style={{ display: "flex", gap: 22, alignItems: "center", flexWrap: "wrap" }}>
              {["about", "projects", "experience", "skills", "contact"].map((k) => (
                <a key={k} href={`#${k}`} className="menuitem" style={{ fontFamily: heading, fontSize: 13, color: C.dim, letterSpacing: ".08em", fontWeight: 600, textTransform: "uppercase" }}>
                  <span className="cursor" style={{ marginRight: 5 }}>◆</span>{t.menu[k]}
                </a>
              ))}
              <div style={{ display: "flex", border: `1px solid ${C.goldDim}`, borderRadius: 4, overflow: "hidden" }}>
                {["es", "en"].map((l) => (
                  <button key={l} onClick={() => setLang(l)} className="langff" style={{
                    cursor: "pointer", border: "none", padding: "5px 10px", fontFamily: heading, fontSize: 11, fontWeight: 700,
                    background: lang === l ? C.gold : "transparent", color: lang === l ? C.bg : C.dim,
                  }}>{l.toUpperCase()}</button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <header id="top" style={{ padding: "0 26px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto", padding: "88px 0 72px" }}>
            <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(18px)", transition: "opacity .9s ease, transform .9s ease" }}>
              <p className="blink" style={{ fontFamily: pixel, fontSize: 9, color: C.goldLight, marginBottom: 28, letterSpacing: ".05em" }}>{t.pressStart}</p>
              <p style={{ fontFamily: heading, fontSize: 14, color: C.gold, marginBottom: 20, letterSpacing: ".18em", textTransform: "uppercase" }}>{t.role}</p>
              <h1 style={{ fontFamily: heading, fontSize: "clamp(30px,4.8vw,56px)", lineHeight: 1.22, fontWeight: 700, letterSpacing: ".01em", maxWidth: 840, color: C.text, textShadow: "0 2px 12px rgba(0,0,0,.5)" }}>
                {t.heroTitle}
              </h1>
              <p style={{ color: C.dim, fontSize: "clamp(16px,2vw,19px)", lineHeight: 1.75, maxWidth: 620, marginTop: 24, fontStyle: "italic" }}>{t.heroSub}</p>
              <div style={{ display: "flex", gap: 14, marginTop: 38, flexWrap: "wrap" }}>
                <a href="#projects" className="btnff" style={{ fontFamily: heading, fontSize: 13, fontWeight: 700, letterSpacing: ".06em", background: "transparent", color: C.goldLight, border: `2px solid ${C.gold}`, padding: "13px 26px", borderRadius: 6, textTransform: "uppercase" }}>{t.cta1}</a>
                <a href="#contact" className="btnff" style={{ fontFamily: heading, fontSize: 13, fontWeight: 700, letterSpacing: ".06em", background: "transparent", color: C.dim, border: `2px solid ${C.goldDim}`, padding: "13px 26px", borderRadius: 6, textTransform: "uppercase" }}>{t.cta2}</a>
              </div>
            </div>
          </div>
        </header>

        {/* ABOUT + STATS */}
        <section id="about" style={{ padding: "56px 26px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>
            <Reveal>
              <SectionTitle heading={heading} C={C} text={t.aboutTitle} />
              <div className="aboutgrid" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 26, marginTop: 32, alignItems: "start" }}>
                <FFWindow glow style={{ padding: "30px 28px" }}>
                  {t.aboutBody.map((p, i) => (
                    <p key={i} style={{ color: C.text, fontSize: 17, lineHeight: 1.8, marginBottom: i === 0 ? 16 : 0 }}>{p}</p>
                  ))}
                </FFWindow>
                <FFWindow style={{ padding: "26px 24px" }}>
                  <p style={{ fontFamily: heading, fontSize: 13, color: C.goldLight, marginBottom: 22, letterSpacing: ".1em", textTransform: "uppercase", fontWeight: 700 }}>{t.statsLabel}</p>
                  {t.stats.map((s, i) => (
                    <div key={s.k} style={{ marginBottom: i === t.stats.length - 1 ? 0 : 17 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 15, color: C.text, fontWeight: 600 }}>{s.k}</span>
                        <span style={{ fontFamily: pixel, fontSize: 9, color: C.gold }}>{s.v}</span>
                      </div>
                      <div style={{ height: 9, background: "rgba(0,0,0,.35)", borderRadius: 4, overflow: "hidden", border: `1px solid ${C.goldDim}` }}>
                        <div className="barfill" style={{ height: "100%", width: `${s.v}%`, background: `linear-gradient(90deg, ${C.garnet}, ${C.gold}, ${C.goldLight})`, borderRadius: 4 }} />
                      </div>
                    </div>
                  ))}
                </FFWindow>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: "56px 26px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>
            <Reveal>
              <SectionTitle heading={heading} C={C} text={t.projectsTitle} />
              <p style={{ color: C.dim, fontSize: 16, marginTop: 12, marginBottom: 36, fontStyle: "italic" }}>{t.projectsSub}</p>
            </Reveal>
            <div style={{ display: "grid", gap: 26 }}>
              {PROJECTS.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.1}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    <FFWindow className="qcard" style={{ padding: "32px 30px", cursor: "pointer" }}>
                      {p.img && (
                        <div style={{ marginBottom: 24, borderRadius: 6, overflow: "hidden", border: `1px solid ${C.goldDim}`, boxShadow: "0 6px 20px rgba(0,0,0,.35)" }}>
                          <img src={p.img} alt={`Captura de ${p.name}`} loading="lazy"
                            style={{ display: "block", width: "100%", height: "auto", objectFit: "cover" }} />
                        </div>
                      )}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                        <div>
                          <span style={{ fontFamily: heading, fontSize: 11, color: C.garnet, letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 700 }}>{t[p.roleKey]}</span>
                          <h3 style={{ fontFamily: heading, fontSize: 28, fontWeight: 700, marginTop: 10, letterSpacing: ".02em", color: C.goldLight }}>{p.name}</h3>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 9 }}>
                          <span style={{ fontFamily: pixel, fontSize: 7, color: C.gold, border: `1px solid ${C.goldDim}`, padding: "6px 9px", borderRadius: 3, background: "rgba(201,164,76,.06)" }}>✦ {t.statusDone}</span>
                          <span style={{ fontFamily: heading, fontSize: 11, color: C.dim, letterSpacing: ".06em" }}>{t.live} ↗</span>
                        </div>
                      </div>
                      <p style={{ color: C.text, fontSize: 16, lineHeight: 1.75, marginTop: 18, maxWidth: 720 }}>{p.desc[lang]}</p>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 22 }}>
                        {p.tags.map((tag) => (
                          <span key={tag} className="tagff" style={{ fontFamily: body, fontSize: 13, color: C.dim, border: `1px solid ${C.goldDim}`, padding: "5px 11px", borderRadius: 3, fontWeight: 500 }}>{tag}</span>
                        ))}
                      </div>
                    </FFWindow>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE / TIMELINE */}
        <section id="experience" style={{ padding: "56px 26px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>
            <Reveal>
              <SectionTitle heading={heading} C={C} text={t.experienceTitle} />
              <p style={{ color: C.dim, fontSize: 16, marginTop: 12, marginBottom: 40, fontStyle: "italic" }}>{t.experienceSub}</p>
            </Reveal>
            <div style={{ position: "relative", paddingLeft: 34 }}>
              {/* línea vertical de la bitácora */}
              <span style={{ position: "absolute", left: 7, top: 6, bottom: 6, width: 2, background: `linear-gradient(${C.gold}, ${C.goldDim}, transparent)` }} />
              {t.timeline.map((e, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div style={{ position: "relative", marginBottom: i === t.timeline.length - 1 ? 0 : 24 }}>
                    {/* nodo gema */}
                    <span style={{
                      position: "absolute", left: -34, top: 24, width: 12, height: 12,
                      background: C.garnet, border: `2px solid ${C.goldLight}`, transform: "rotate(45deg)",
                      boxShadow: `0 0 10px ${C.garnet}`,
                    }} />
                    <FFWindow style={{ padding: "24px 26px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                        <div>
                          <span style={{ fontFamily: pixel, fontSize: 7, color: C.gold }}>{e.period}</span>
                          <h3 style={{ fontFamily: heading, fontSize: 21, fontWeight: 700, marginTop: 10, color: C.goldLight, letterSpacing: ".02em" }}>{e.title}</h3>
                          <p style={{ fontFamily: heading, fontSize: 14, color: C.garnet, marginTop: 4, letterSpacing: ".04em", fontWeight: 600 }}>{e.org}</p>
                        </div>
                        <span style={{ fontFamily: heading, fontSize: 10, color: C.dim, border: `1px solid ${C.goldDim}`, padding: "5px 10px", borderRadius: 3, letterSpacing: ".06em", textTransform: "uppercase", background: "rgba(201,164,76,.05)", whiteSpace: "nowrap" }}>{e.tag}</span>
                      </div>
                      <p style={{ color: C.text, fontSize: 15.5, lineHeight: 1.7, marginTop: 14 }}>{e.body}</p>
                    </FFWindow>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ padding: "56px 26px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>
            <Reveal><SectionTitle heading={heading} C={C} text={t.skillsTitle} /></Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(228px,1fr))", gap: 20, marginTop: 34 }}>
              {SKILLS.map((s, i) => (
                <Reveal key={s.group} delay={i * 0.08}>
                  <FFWindow style={{ padding: "24px 22px", height: "100%" }}>
                    <h4 style={{ fontFamily: heading, fontSize: 14, color: C.goldLight, marginBottom: 18, letterSpacing: ".06em", fontWeight: 700 }}>{s.group}</h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {s.items.map((it) => (
                        <span key={it} style={{ fontSize: 14, color: C.text, background: "rgba(201,164,76,.07)", border: `1px solid ${C.goldDim}`, padding: "6px 11px", borderRadius: 3 }}>{it}</span>
                      ))}
                    </div>
                  </FFWindow>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "56px 26px 80px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>
            <Reveal>
              <SectionTitle heading={heading} C={C} text={t.contactTitle} />
              <p style={{ color: C.dim, fontSize: 18, lineHeight: 1.65, marginTop: 18, marginBottom: 32, maxWidth: 540, fontStyle: "italic" }}>{t.contactSub}</p>
              <FFWindow glow style={{ padding: "28px 26px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 13 }}>
                  {[
                    { label: "Email", href: `mailto:${CONTACT.email}` },
                    { label: "LinkedIn", href: CONTACT.linkedin },
                    { label: "WhatsApp", href: CONTACT.whatsapp },
                  ].map((c) => (
                    <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="menuitem"
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "15px 18px", border: `1px solid ${C.goldDim}`, borderRadius: 5, fontFamily: heading, fontSize: 13, fontWeight: 600, letterSpacing: ".04em", color: C.text, background: "rgba(0,0,0,.2)" }}>
                      <span className="cursor" style={{ opacity: 1, transform: "none" }}>◆</span>{c.label}
                    </a>
                  ))}
                </div>
              </FFWindow>
            </Reveal>
          </div>
        </section>

        <footer style={{ borderTop: `1px solid ${C.goldDim}`, padding: "26px", textAlign: "center" }}>
          <p style={{ fontFamily: heading, fontSize: 12, color: C.dim, lineHeight: 1.8, letterSpacing: ".06em" }}>© {new Date().getFullYear()} ELÍAS VALENZUELA · {t.role}</p>
        </footer>
      </div>
    </div>
  );
}

function SectionTitle({ heading, C, text }) {
  return (
    <div className="divider" style={{ justifyContent: "flex-start" }}>
      <span style={{ color: C.garnet, fontSize: 13 }}>◆</span>
      <span style={{ width: 26, height: 1, background: C.goldDim }} />
      <h2 style={{ fontFamily: heading, fontSize: "clamp(22px,3vw,32px)", color: C.goldLight, letterSpacing: ".06em", fontWeight: 700, textTransform: "uppercase", textShadow: "0 2px 8px rgba(0,0,0,.4)" }}>{text}</h2>
      <span style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${C.goldDim}, transparent)` }} />
    </div>
  );
}
