import { useState, useEffect, useRef } from "react";

const ACCENT = "#00D4FF";

const NAV = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];

const SKILLS = [
  {
    cat: "Languages",
    icon: "{ }",
    color: "#00D4FF",
    items: ["C++", "C#", "JavaScript", "Python", "SQL"],
  },
  {
    cat: "Frontend",
    icon: "◈",
    color: "#A78BFA",
    items: ["React", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    cat: "Backend",
    icon: "⚙",
    color: "#34D399",
    items: ["ASP.NET Core", "Web API", "REST APIs", "JWT Auth"],
  },
  {
    cat: "Database",
    icon: "◉",
    color: "#F472B6",
    items: ["SQL Server", "MySQL"],
  },
  {
    cat: "AI & LLMs",
    icon: "✦",
    color: "#FBBF24",
    items: ["LLM Integration", "OpenAI API", "Prompt Engineering", "AI Workflows"],
  },
  {
    cat: "Tools & Concepts",
    icon: "◆",
    color: "#FB923C",
    items: ["Git", "System Design", "Console Apps", "JWT"],
  },
];

const PROJECTS = [
  {
    title: "Predictive Maintenance Lite",
    subtitle: "Full Stack — ASP.NET Core + React",
    desc: "A full-stack system for monitoring industrial equipment using simulated sensor data. Features real-time dashboards, anomaly alerts, and backend APIs for data processing.",
    tech: ["ASP.NET Core", "ReactJS", "SQL Server", "Console App"],
    color: "#00D4FF",
    icon: "⚙",
    highlights: [
      "Console app simulating real-time sensor streams",
      "Backend APIs for processing & storage",
      "React dashboards with anomaly detection alerts",
    ],
  },
  {
    title: "AI Customer Support Ticketing",
    subtitle: "Full Stack — AI Powered",
    desc: "Intelligent ticketing system with LLM-powered automation. AI classifies, prioritizes, and generates responses for support tickets — slashing manual triage time.",
    tech: ["ASP.NET Core", "ReactJS", "SQL Server", "OpenAI API"],
    color: "#A78BFA",
    icon: "✦",
    highlights: [
      "LLM integration for ticket classification & auto-response",
      "Scalable REST APIs for full ticket lifecycle",
      "Real-time monitoring dashboards",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "DOT NET Full Stack Developer — Intern",
    company: "Cognizant Technology Solutions",
    period: "Feb 2026 – May 2026",
    type: "Internship",
    color: "#00D4FF",
    points: [
      "Developed a full-stack app using ASP.NET Core & React for real-time data monitoring",
      "Engineered a console application to simulate structured data for testing system workflows",
      "Designed & implemented REST APIs for efficient data processing and storage",
      "Optimized data handling using SQL Server for reliable storage and retrieval",
      "Built interactive React dashboards for visualization and user interaction",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.E. — Electronics & Telecommunication Engineering",
    institution: "Dr. D. Y. Patil Institute of Technology, Pune",
    year: "2026",
    score: "CGPA: 7.78 / 10",
    color: "#00D4FF",
  },
  {
    degree: "12th — HSC (MSBSHSE)",
    institution: "Shri Chhtrapati Shivaji Vidyalaya & Jr. College, Akolner",
    year: "2022",
    score: "82.83%",
    color: "#34D399",
  },
  {
    degree: "10th — SSC (MSBSHSE)",
    institution: "Shri Chhtrapati Shivaji Vidyalaya & Jr. College, Akolner",
    year: "2020",
    score: "88.80%",
    color: "#A78BFA",
  },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(28px)",
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Tag({ text, color }) {
  return (
    <span
      style={{
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontSize: "0.72rem",
        padding: "3px 10px",
        borderRadius: "3px",
        background: `${color}18`,
        color: color,
        border: `1px solid ${color}35`,
        letterSpacing: "0.04em",
      }}
    >
      {text}
    </span>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("About");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [typedText, setTypedText] = useState("");
  const roles = ["Full Stack Developer", "ASP.NET Core Engineer", "React Developer", "AI Integrations Dev"];
  const roleIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);

  // Typewriter
  useEffect(() => {
    const tick = () => {
      const current = roles[roleIndex.current];
      if (!deleting.current) {
        setTypedText(current.slice(0, charIndex.current + 1));
        charIndex.current++;
        if (charIndex.current === current.length) {
          deleting.current = true;
          return setTimeout(tick, 1800);
        }
      } else {
        setTypedText(current.slice(0, charIndex.current - 1));
        charIndex.current--;
        if (charIndex.current === 0) {
          deleting.current = false;
          roleIndex.current = (roleIndex.current + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting.current ? 55 : 90);
    };
    const t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, []);

  // Scroll spy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      NAV.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const { top } = el.getBoundingClientRect();
          if (top <= 100) setActiveNav(id);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
  };

  // Inject Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const S = {
    page: {
      background: "#080B10",
      color: "#E2E8F0",
      fontFamily: "'DM Sans', sans-serif",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    // NAV
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 clamp(1.25rem, 6vw, 5rem)",
      background: scrolled ? "rgba(8,11,16,0.88)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,212,255,0.08)" : "none",
      transition: "all 0.4s",
    },
    logo: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "1.3rem",
      color: ACCENT,
      letterSpacing: "-0.02em",
      cursor: "pointer",
      userSelect: "none",
    },
    navList: {
      display: "flex",
      gap: "clamp(1.2rem, 2.5vw, 2rem)",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: (active) => ({
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.78rem",
      letterSpacing: "0.08em",
      color: active ? ACCENT : "rgba(226,232,240,0.55)",
      cursor: "pointer",
      transition: "color 0.2s",
      textTransform: "lowercase",
      borderBottom: active ? `1px solid ${ACCENT}` : "1px solid transparent",
      paddingBottom: 2,
    }),
    burger: {
      display: "none",
      background: "none",
      border: `1px solid rgba(0,212,255,0.25)`,
      borderRadius: 6,
      padding: "6px 10px",
      cursor: "pointer",
      color: ACCENT,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "1rem",
    },
    mobileMenu: {
      display: menuOpen ? "flex" : "none",
      flexDirection: "column",
      position: "fixed",
      top: 64,
      left: 0,
      right: 0,
      background: "#0D1117",
      borderBottom: "1px solid rgba(0,212,255,0.1)",
      padding: "1.5rem 2rem",
      gap: "1rem",
      zIndex: 999,
    },
    // HERO
    hero: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "0 clamp(1.25rem, 8vw, 8rem)",
      paddingTop: 80,
      position: "relative",
      overflow: "hidden",
    },
    heroBadge: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.72rem",
      letterSpacing: "0.25em",
      color: ACCENT,
      textTransform: "uppercase",
      marginBottom: "1.25rem",
      display: "flex",
      alignItems: "center",
      gap: 10,
    },
    heroBadgeDot: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: ACCENT,
      boxShadow: `0 0 10px ${ACCENT}`,
      animation: "pulse 2s infinite",
    },
    heroName: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "clamp(2.8rem, 8.5vw, 7.5rem)",
      lineHeight: 0.93,
      letterSpacing: "-0.035em",
      margin: 0,
      marginBottom: "0.5rem",
      color: "#F1F5F9",
    },
    heroRole: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "clamp(1.4rem, 4vw, 3rem)",
      color: ACCENT,
      letterSpacing: "-0.02em",
      minHeight: "1.2em",
      marginBottom: "2rem",
    },
    heroCursor: {
      display: "inline-block",
      width: 3,
      height: "0.9em",
      background: ACCENT,
      marginLeft: 4,
      verticalAlign: "middle",
      animation: "blink 1s step-end infinite",
    },
    heroBio: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 300,
      fontSize: "clamp(0.95rem, 1.8vw, 1.15rem)",
      color: "rgba(226,232,240,0.55)",
      maxWidth: 520,
      lineHeight: 1.75,
      marginBottom: "2.75rem",
    },
    ctaRow: {
      display: "flex",
      gap: "1rem",
      flexWrap: "wrap",
      alignItems: "center",
    },
    btnPrimary: {
      background: ACCENT,
      color: "#080B10",
      border: "none",
      padding: "0.85rem 2.25rem",
      fontFamily: "'JetBrains Mono', monospace",
      fontWeight: 500,
      fontSize: "0.82rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      cursor: "pointer",
      borderRadius: 4,
      transition: "all 0.25s",
      boxShadow: `0 0 28px ${ACCENT}40`,
    },
    btnGhost: {
      background: "transparent",
      color: "rgba(226,232,240,0.75)",
      border: "1px solid rgba(226,232,240,0.2)",
      padding: "0.85rem 2.25rem",
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.82rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      cursor: "pointer",
      borderRadius: 4,
      transition: "all 0.25s",
    },
    heroBgText: {
      position: "absolute",
      right: "clamp(0rem, 3vw, 4rem)",
      top: "50%",
      transform: "translateY(-50%)",
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "clamp(6rem, 20vw, 20rem)",
      color: "rgba(0,212,255,0.03)",
      lineHeight: 1,
      userSelect: "none",
      pointerEvents: "none",
      letterSpacing: "-0.05em",
    },
    heroGrid: {
      display: "grid",
      gridTemplateColumns: "1fr auto",
      gap: "3rem",
      alignItems: "center",
    },
    heroRight: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "2rem",
    },
    photoWrapper: {
      position: "relative",
      width: 200,
      height: 200,
      flexShrink: 0,
    },
    photoRing: {
      position: "absolute",
      inset: -4,
      borderRadius: "50%",
      background: `conic-gradient(${ACCENT}, #A78BFA, #34D399, ${ACCENT})`,
      animation: "spin 6s linear infinite",
    },
    photoInner: {
      position: "absolute",
      inset: 3,
      borderRadius: "50%",
      background: "#080B10",
      overflow: "hidden",
    },
    photo: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "50%",
      display: "block",
    },
    heroStats: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5rem",
      padding: "2rem",
      border: "1px solid rgba(0,212,255,0.12)",
      borderRadius: 8,
      background: "rgba(0,212,255,0.03)",
      minWidth: 160,
    },
    statItem: {
      textAlign: "center",
    },
    statNum: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "2rem",
      color: ACCENT,
      lineHeight: 1,
    },
    statLabel: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.65rem",
      color: "rgba(226,232,240,0.4)",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      marginTop: 4,
    },
    // SECTIONS
    section: {
      padding: "6rem clamp(1.25rem, 8vw, 8rem)",
    },
    sectionMeta: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.7rem",
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: ACCENT,
      marginBottom: "0.75rem",
    },
    sectionTitle: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "clamp(1.8rem, 4.5vw, 3rem)",
      letterSpacing: "-0.03em",
      lineHeight: 1.05,
      margin: 0,
      marginBottom: "3.5rem",
      color: "#F1F5F9",
    },
    divider: {
      height: 1,
      background: "linear-gradient(90deg, rgba(0,212,255,0.3) 0%, rgba(0,212,255,0.05) 60%, transparent)",
      margin: "0 0 3.5rem",
    },
    // SKILLS GRID
    skillsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "1.25rem",
    },
    skillCard: (color) => ({
      background: "#0D1117",
      border: `1px solid ${color}22`,
      borderTop: `2px solid ${color}`,
      borderRadius: 8,
      padding: "1.5rem",
      transition: "transform 0.25s, box-shadow 0.25s",
    }),
    skillIcon: (color) => ({
      fontFamily: "'Syne', sans-serif",
      fontSize: "1.4rem",
      color: color,
      marginBottom: "0.5rem",
      display: "block",
    }),
    skillCat: (color) => ({
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.72rem",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      color: color,
      marginBottom: "1rem",
    }),
    skillTags: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.45rem",
    },
    // PROJECT CARDS
    projectCard: (color, hovered) => ({
      background: hovered ? "#0F151E" : "#0A0E16",
      border: `1px solid ${hovered ? color + "44" : "rgba(226,232,240,0.07)"}`,
      borderRadius: 10,
      padding: "2rem",
      cursor: "default",
      transition: "all 0.3s",
      boxShadow: hovered ? `0 8px 40px ${color}18` : "none",
      position: "relative",
      overflow: "hidden",
    }),
    projectGlow: (color) => ({
      position: "absolute",
      top: -40,
      right: -40,
      width: 180,
      height: 180,
      borderRadius: "50%",
      background: `${color}0A`,
      pointerEvents: "none",
    }),
    projectsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "1.5rem",
    },
    projectIcon: (color) => ({
      width: 44,
      height: 44,
      borderRadius: 8,
      background: `${color}18`,
      border: `1px solid ${color}33`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.3rem",
      color: color,
      marginBottom: "1.25rem",
    }),
    projectTitle: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "1.35rem",
      letterSpacing: "-0.02em",
      color: "#F1F5F9",
      marginBottom: "0.3rem",
    },
    projectSub: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.7rem",
      letterSpacing: "0.1em",
      color: "rgba(226,232,240,0.35)",
      marginBottom: "1rem",
    },
    projectDesc: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.9rem",
      color: "rgba(226,232,240,0.6)",
      lineHeight: 1.7,
      marginBottom: "1.25rem",
    },
    highlight: (color) => ({
      display: "flex",
      alignItems: "flex-start",
      gap: 8,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.83rem",
      color: "rgba(226,232,240,0.5)",
      lineHeight: 1.6,
    }),
    dot: (color) => ({
      width: 5,
      height: 5,
      borderRadius: "50%",
      background: color,
      marginTop: 7,
      flexShrink: 0,
    }),
    // EXPERIENCE
    expItem: {
      background: "#0D1117",
      border: "1px solid rgba(0,212,255,0.1)",
      borderLeft: `3px solid ${ACCENT}`,
      borderRadius: 8,
      padding: "2rem",
      marginBottom: "1.5rem",
    },
    expHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      flexWrap: "wrap",
      gap: "0.75rem",
      marginBottom: "0.75rem",
    },
    expRole: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "1.2rem",
      color: "#F1F5F9",
      letterSpacing: "-0.02em",
    },
    expCompany: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.9rem",
      color: ACCENT,
      fontWeight: 500,
      marginBottom: "0.25rem",
    },
    expPeriod: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.72rem",
      color: "rgba(226,232,240,0.35)",
      letterSpacing: "0.06em",
      whiteSpace: "nowrap",
    },
    expBadge: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.65rem",
      padding: "3px 10px",
      borderRadius: 3,
      background: `${ACCENT}18`,
      color: ACCENT,
      border: `1px solid ${ACCENT}30`,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
    bulletList: {
      listStyle: "none",
      padding: 0,
      margin: "1rem 0 0",
      display: "flex",
      flexDirection: "column",
      gap: "0.5rem",
    },
    bulletItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: 10,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.875rem",
      color: "rgba(226,232,240,0.6)",
      lineHeight: 1.65,
    },
    bulletDot: {
      color: ACCENT,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.8rem",
      marginTop: 3,
      flexShrink: 0,
    },
    // EDUCATION
    eduGrid: {
      display: "flex",
      flexDirection: "column",
      gap: "1.25rem",
    },
    eduCard: (color) => ({
      display: "grid",
      gridTemplateColumns: "auto 1fr auto",
      gap: "1.5rem",
      alignItems: "center",
      background: "#0D1117",
      border: "1px solid rgba(226,232,240,0.07)",
      borderRadius: 8,
      padding: "1.5rem 2rem",
    }),
    eduDot: (color) => ({
      width: 12,
      height: 12,
      borderRadius: "50%",
      background: color,
      boxShadow: `0 0 12px ${color}`,
      flexShrink: 0,
    }),
    eduDeg: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 700,
      fontSize: "1rem",
      color: "#F1F5F9",
      marginBottom: "0.25rem",
      letterSpacing: "-0.01em",
    },
    eduInst: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.85rem",
      color: "rgba(226,232,240,0.45)",
    },
    eduYear: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.75rem",
      color: "rgba(226,232,240,0.35)",
      textAlign: "right",
    },
    eduScore: (color) => ({
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.8rem",
      color: color,
      textAlign: "right",
      marginTop: 3,
    }),
    // CONTACT
    contactGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1.6fr",
      gap: "4rem",
      alignItems: "start",
    },
    contactLabel: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.72rem",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      color: "rgba(226,232,240,0.35)",
      marginBottom: "0.4rem",
    },
    contactVal: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "1rem",
      color: ACCENT,
      marginBottom: "1.5rem",
      wordBreak: "break-all",
    },
    input: {
      width: "100%",
      background: "#0D1117",
      border: "1px solid rgba(0,212,255,0.15)",
      borderRadius: 6,
      padding: "0.85rem 1rem",
      color: "#E2E8F0",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.9rem",
      outline: "none",
      boxSizing: "border-box",
      transition: "border 0.2s",
      marginBottom: "1rem",
    },
    textarea: {
      width: "100%",
      background: "#0D1117",
      border: "1px solid rgba(0,212,255,0.15)",
      borderRadius: 6,
      padding: "0.85rem 1rem",
      color: "#E2E8F0",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.9rem",
      outline: "none",
      boxSizing: "border-box",
      resize: "vertical",
      minHeight: 130,
      transition: "border 0.2s",
      marginBottom: "1rem",
    },
    footer: {
      borderTop: "1px solid rgba(0,212,255,0.08)",
      padding: "2rem clamp(1.25rem, 8vw, 8rem)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1rem",
    },
  };

  return (
    <div style={S.page}>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(0.9)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #080B10; }
        ::-webkit-scrollbar-thumb { background: #00D4FF33; border-radius: 4px; }
        a { color: inherit; text-decoration: none; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-burger { display: block !important; }
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-stats { display: none !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .edu-card { grid-template-columns: auto 1fr !important; }
          .edu-meta { display: none; }
          .exp-header { flex-direction: column !important; }
        }
        @media (max-width: 768px) {
          .hero-stats { display: flex !important; flex-direction: row !important; justify-content: center; }
        }
      `}</style>

      {/* NAV */}
      <nav style={S.nav}>
        <div style={S.logo} onClick={() => scrollTo("About")}>ML.</div>
        <ul className="nav-desktop" style={S.navList}>
          {NAV.map((n) => (
            <li key={n} onClick={() => scrollTo(n)} style={S.navLink(activeNav === n)}>{n}</li>
          ))}
        </ul>
        <button className="nav-burger" style={S.burger} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div style={S.mobileMenu}>
        {NAV.map((n) => (
          <div key={n} onClick={() => scrollTo(n)} style={{
            ...S.navLink(activeNav === n),
            fontSize: "1rem",
            padding: "0.5rem 0",
          }}>{n}</div>
        ))}
      </div>

      {/* HERO */}
      <section id="About" style={S.hero}>
        <div style={S.heroBgText}>ML</div>
        <div className="hero-grid" style={S.heroGrid}>
          <div>
            <div style={S.heroBadge}>
              <span style={S.heroBadgeDot} />
              Available for Opportunities
            </div>
            <h1 style={S.heroName}>
              Mayur<br />Lomate
            </h1>
            <div style={S.heroRole}>
              {typedText}<span style={S.heroCursor} />
            </div>
            <p style={S.heroBio}>
              B.E. Engineering student & Full Stack Developer from Pune, India.
              Specializing in ASP.NET Core, React, and AI integrations — building
              scalable systems that solve real problems.
            </p>
            <div style={S.ctaRow}>
              <button
                style={S.btnPrimary}
                onClick={() => scrollTo("Projects")}
                onMouseEnter={e => { e.target.style.boxShadow = `0 0 40px ${ACCENT}70`; e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.target.style.boxShadow = `0 0 28px ${ACCENT}40`; e.target.style.transform = "translateY(0)"; }}
              >
                View Projects →
              </button>
              <a href="https://github.com/MayurLomate2005" target="_blank" rel="noopener noreferrer">
                <button
                  style={S.btnGhost}
                  onMouseEnter={e => { e.target.style.borderColor = `${ACCENT}55`; e.target.style.color = ACCENT; }}
                  onMouseLeave={e => { e.target.style.borderColor = "rgba(226,232,240,0.2)"; e.target.style.color = "rgba(226,232,240,0.75)"; }}
                >
                  GitHub ↗
                </button>
              </a>
              <button
                style={S.btnGhost}
                onClick={() => scrollTo("Contact")}
                onMouseEnter={e => { e.target.style.borderColor = `${ACCENT}55`; e.target.style.color = ACCENT; }}
                onMouseLeave={e => { e.target.style.borderColor = "rgba(226,232,240,0.2)"; e.target.style.color = "rgba(226,232,240,0.75)"; }}
              >
                Contact Me
              </button>
              <a href="/MayurLomate_Resume.pdf" download="MayurLomate_Resume.pdf">
                <button
                  style={S.btnGhost}
                  onMouseEnter={e => { e.target.style.borderColor = `${ACCENT}55`; e.target.style.color = ACCENT; }}
                  onMouseLeave={e => { e.target.style.borderColor = "rgba(226,232,240,0.2)"; e.target.style.color = "rgba(226,232,240,0.75)"; }}
                >
                  ↓ Resume
                </button>
              </a>
            </div>
          </div>
          <div className="hero-stats" style={S.heroRight}>
            {/* Photo */}
            <div style={S.photoWrapper}>
              <div style={S.photoRing} />
              <div style={S.photoInner}>
                <img src="/mayur.jpg" alt="Mayur Lomate" style={S.photo} />
              </div>
            </div>
            {/* Stats */}
            <div style={S.heroStats}>
              {[
                { num: "2+", label: "Projects Built" },
                { num: "7.78", label: "CGPA" },
                { num: "3", label: "Tech Stacks" },
                { num: "1", label: "Internship" },
              ].map(({ num, label }) => (
                <div key={label} style={S.statItem}>
                  <div style={S.statNum}>{num}</div>
                  <div style={S.statLabel}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Scroll hint */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, animation: "float 2.5s ease-in-out infinite" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.2em", color: "rgba(226,232,240,0.25)", textTransform: "uppercase" }}>scroll</div>
          <div style={{ width: 1, height: 36, background: `linear-gradient(to bottom, ${ACCENT}60, transparent)` }} />
        </div>
      </section>

      {/* SKILLS */}
      <section id="Skills" style={S.section}>
        <FadeIn>
          <div style={S.sectionMeta}>Key Expertise</div>
          <h2 style={S.sectionTitle}>Skills & Technologies</h2>
          <div style={S.divider} />
        </FadeIn>
        <div style={S.skillsGrid}>
          {SKILLS.map((s, i) => (
            <FadeIn key={s.cat} delay={i * 0.07}>
              <div
                style={S.skillCard(s.color)}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${s.color}18`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <span style={S.skillIcon(s.color)}>{s.icon}</span>
                <div style={S.skillCat(s.color)}>{s.cat}</div>
                <div style={S.skillTags}>
                  {s.items.map(item => <Tag key={item} text={item} color={s.color} />)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="Projects" style={{ ...S.section, background: "#0A0E16" }}>
        <FadeIn>
          <div style={S.sectionMeta}>Work</div>
          <h2 style={S.sectionTitle}>Featured Projects</h2>
          <div style={S.divider} />
        </FadeIn>
        <div style={S.projectsGrid}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div
                style={S.projectCard(p.color, hoveredProject === i)}
                onMouseEnter={() => setHoveredProject(i)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div style={S.projectGlow(p.color)} />
                <div style={S.projectIcon(p.color)}>{p.icon}</div>
                <div style={S.projectTitle}>{p.title}</div>
                <div style={S.projectSub}>{p.subtitle}</div>
                <div style={S.projectDesc}>{p.desc}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1.5rem" }}>
                  {p.highlights.map((h) => (
                    <div key={h} style={S.highlight(p.color)}>
                      <span style={S.dot(p.color)} />
                      {h}
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {p.tech.map(t => <Tag key={t} text={t} color={p.color} />)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="Experience" style={S.section}>
        <FadeIn>
          <div style={S.sectionMeta}>Experience</div>
          <h2 style={S.sectionTitle}>Work Experience</h2>
          <div style={S.divider} />
        </FadeIn>
        {EXPERIENCE.map((exp, i) => (
          <FadeIn key={exp.company} delay={i * 0.1}>
            <div style={S.expItem}>
              <div className="exp-header" style={S.expHeader}>
                <div>
                  <div style={S.expRole}>{exp.role}</div>
                  <div style={S.expCompany}>{exp.company}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <span style={S.expBadge}>{exp.type}</span>
                  <span style={S.expPeriod}>{exp.period}</span>
                </div>
              </div>
              <ul style={S.bulletList}>
                {exp.points.map((pt) => (
                  <li key={pt} style={S.bulletItem}>
                    <span style={S.bulletDot}>▸</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </section>

      {/* EDUCATION */}
      <section id="Education" style={{ ...S.section, background: "#0A0E16" }}>
        <FadeIn>
          <div style={S.sectionMeta}>Education</div>
          <h2 style={S.sectionTitle}>Academic Background</h2>
          <div style={S.divider} />
        </FadeIn>
        <div style={S.eduGrid}>
          {EDUCATION.map((e, i) => (
            <FadeIn key={e.degree} delay={i * 0.1}>
              <div
                className="edu-card"
                style={S.eduCard(e.color)}
                onMouseEnter={el => el.currentTarget.style.borderColor = `${e.color}35`}
                onMouseLeave={el => el.currentTarget.style.borderColor = "rgba(226,232,240,0.07)"}
              >
                <div style={S.eduDot(e.color)} />
                <div>
                  <div style={S.eduDeg}>{e.degree}</div>
                  <div style={S.eduInst}>{e.institution}</div>
                </div>
                <div className="edu-meta">
                  <div style={S.eduYear}>{e.year}</div>
                  <div style={S.eduScore(e.color)}>{e.score}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        {/* Extra Curricular */}
        <FadeIn delay={0.3}>
          <div style={{ marginTop: "3rem", padding: "1.75rem 2rem", background: "#0D1117", border: "1px solid rgba(250,191,36,0.15)", borderLeft: "3px solid #FBBF24", borderRadius: 8 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#FBBF24", marginBottom: "0.75rem" }}>Extracurricular</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#F1F5F9", marginBottom: "0.3rem" }}>Co-ordinator — Gandhaar Club</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "rgba(226,232,240,0.45)" }}>Interests: Playing Guitar · Singing · Open Source · AI & Emerging Tech</div>
          </div>
        </FadeIn>
      </section>

      {/* CONTACT */}
      <section id="Contact" style={S.section}>
        <FadeIn>
          <div style={S.sectionMeta}>Get in Touch</div>
          <h2 style={S.sectionTitle}>Let's Connect</h2>
          <div style={S.divider} />
        </FadeIn>
        <div className="contact-grid" style={S.contactGrid}>
          <FadeIn delay={0.05}>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "rgba(226,232,240,0.55)", lineHeight: 1.75, marginBottom: "2.5rem" }}>
                I'm actively looking for internships and full-time opportunities. Whether it's a project, collaboration, or just a conversation about tech — my inbox is always open.
              </p>
              <div>
                <div style={S.contactLabel}>Email</div>
                <a href="mailto:mayurlomate2005@gmail.com" style={S.contactVal}>mayurlomate2005@gmail.com</a>
                <div style={S.contactLabel}>Phone</div>
                <div style={S.contactVal}>+91-7385655258</div>
                <div style={S.contactLabel}>Location</div>
                <div style={{ ...S.contactVal, color: "rgba(226,232,240,0.6)" }}>Pune, Maharashtra, India</div>
                <div style={S.contactLabel}>GitHub</div>
                <a href="https://github.com/MayurLomate2005" target="_blank" rel="noopener noreferrer" style={S.contactVal}>github.com/MayurLomate2005</a>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            {sent ? (
              <div style={{ padding: "3rem 2rem", background: `${ACCENT}0A`, border: `1px solid ${ACCENT}30`, borderRadius: 10, textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✓</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: ACCENT, marginBottom: "0.5rem" }}>Message sent!</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(226,232,240,0.5)" }}>I'll get back to you soon.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(226,232,240,0.3)", marginBottom: "0.4rem" }}>Your Name</div>
                <input
                  required
                  style={S.input}
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  onFocus={e => e.target.style.borderColor = `${ACCENT}55`}
                  onBlur={e => e.target.style.borderColor = "rgba(0,212,255,0.15)"}
                />
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(226,232,240,0.3)", marginBottom: "0.4rem" }}>Email Address</div>
                <input
                  required
                  type="email"
                  style={S.input}
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  onFocus={e => e.target.style.borderColor = `${ACCENT}55`}
                  onBlur={e => e.target.style.borderColor = "rgba(0,212,255,0.15)"}
                />
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(226,232,240,0.3)", marginBottom: "0.4rem" }}>Message</div>
                <textarea
                  required
                  style={S.textarea}
                  placeholder="Hi Mayur, I'd love to connect about..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  onFocus={e => e.target.style.borderColor = `${ACCENT}55`}
                  onBlur={e => e.target.style.borderColor = "rgba(0,212,255,0.15)"}
                />
                <button
                  type="submit"
                  style={{ ...S.btnPrimary, width: "100%", fontSize: "0.85rem" }}
                  onMouseEnter={e => { e.target.style.boxShadow = `0 0 40px ${ACCENT}70`; e.target.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.target.style.boxShadow = `0 0 28px ${ACCENT}40`; e.target.style.transform = "translateY(0)"; }}
                >
                  Send Message →
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={S.footer}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "rgba(226,232,240,0.25)", letterSpacing: "0.08em" }}>
          © 2024 <span style={{ color: ACCENT }}>Mayur Lomate</span> · Pune, India
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(226,232,240,0.2)", letterSpacing: "0.06em" }}>
          Built with React · Full Stack Developer
        </div>
      </footer>
    </div>
  );
}