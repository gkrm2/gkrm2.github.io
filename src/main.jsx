import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
    Github,
    Linkedin,
    Mail,
    ArrowUpRight,
    ArrowDown,
    Menu,
    X,
    Download,
    ExternalLink,
    BrainCircuit,
    Database,
    Cloud,
    Code2,
    ShieldCheck,
    GraduationCap,
    BookOpen,
    ArrowRight,
    Sparkles,
    Workflow,
    Search,
    Layers,
    Zap,
    Brain,
    Flame,
    Server,
    Globe,
    Bot,
    Binary,
    Cpu,
    Settings2,
    TrendingUp,
    Container,
    Boxes,
    GitBranch,
    Activity,
    Code,
    FileCode2,
    Sigma,
    Network,
    Sun,
    Moon,
} from "lucide-react";
import "./styles.css";

const links = {
    github: "https://github.com/gkrm2",
    linkedin: "https://www.linkedin.com/in/mgkreddy/",
    email: "mailto:m.gopalkrishnareddy2@gmail.com",
};
const metrics = [
    { number: "9M+",    num: 9,     suffix: "M+", label: "Records processed" },
    { number: "18%",    num: 18,    suffix: "%",  label: "Q1 sales uplift*" },
    { number: "99.99%", num: 99.99, suffix: "%",  decimals: 2, label: "Measured data availability" },
    { number: "85%",    num: 85,    suffix: "%",  label: "Retrieval accuracy" },
];
const projects = [
    {
        id: "agents",
        type: "Enterprise",
        category: "Agentic AI",
        eyebrow: "01 / AGENTIC AI",
        title: "Enterprise Multi-Agent AI Platform",
        summary:
            "LangGraph-powered orchestration combining hybrid SQL/RAG, Microsoft Graph integrations, tool calling and governance controls.",
        tags: ["LangGraph", "RAG", "MCP", "AWS Bedrock"],
        impact: "85% retrieval accuracy · ~5s latency",
        icon: BrainCircuit,
        detail: "Designed backend orchestration, observability, governance guardrails and supervised fine-tuning workflows for enterprise AI use cases. Architecture and implementation details are intentionally high-level.",
    },
    {
        id: "commerce",
        type: "Enterprise",
        category: "Machine Learning",
        eyebrow: "02 / APPLIED ML",
        title: "Forecasting & Recommendation Services",
        summary:
            "Production ML services connecting large-scale product data, recommendation logic and cloud-native APIs.",
        tags: ["Python", "FastAPI", "SageMaker", "OpenSearch"],
        impact: "9M+ records · 8K+ products · 18% Q1 sales uplift*",
        icon: Sparkles,
        detail: "Developed forecasting and recommendation services and deployed cloud backend infrastructure. Improved product discovery clicks and user activity time by 60% each.",
    },
    {
        id: "data",
        type: "Enterprise",
        category: "Data Engineering",
        eyebrow: "03 / DATA PLATFORM",
        title: "Databricks Data Pipelines",
        summary:
            "Reliable FULL/DELTA ingestion, Delta Lake transformations, scheduled processing and automated alerting.",
        tags: ["Databricks", "PySpark", "Delta Lake", "ETL"],
        impact: "655K+ records · 99.99% measured availability",
        icon: Database,
        detail: "Built scheduled data pipelines with automated alerts and 30-day historical retention for enterprise operational reporting.",
    },
    {
        id: "health",
        type: "Enterprise",
        category: "Backend",
        eyebrow: "04 / ENTERPRISE SYSTEMS",
        title: "Healthcare Regulatory Automation",
        summary:
            "Backend integrations for medical device publishing, artifact generation and quality reporting workflows.",
        tags: ["Node.js", "AWS Athena", "Veeva APIs", "RDS"],
        impact: "22K+ products · 100+ markets",
        icon: ShieldCheck,
        detail: "Enhanced FULL/DELTA synchronization, checkpoint recovery, metadata validation and downstream integrations. Related quality-reporting workflows covered 270+ sites and delivered ~1,500 business-reported annual hours saved.",
    },
    {
        id: "readiness",
        type: "Enterprise",
        category: "Agentic AI",
        eyebrow: "05 / AI READINESS",
        title: "AI Data-Readiness Assessment",
        summary:
            "Automated data profiling, quality checks, readiness scoring and human-in-the-loop validation.",
        tags: ["Azure Databricks", "AWS RDS", "AI Agents"],
        impact: "~90 days → under 1 week",
        icon: BrainCircuit,
        detail: "Generated readiness scores, gap analyses and prioritized remediation recommendations using Gartner-informed evaluation criteria.",
    },
    {
        id: "sdlc",
        type: "Personal",
        category: "Agentic AI",
        eyebrow: "06 / PERSONAL PROJECT",
        title: "Agentic SDLC & Compliance",
        summary:
            "Multimodal agents for requirements, Jira stories, designs, test cases and review workflows.",
        tags: ["Python", "FastAPI", "Azure AI Foundry"],
        impact: "~40% less SME review effort in pilot",
        icon: Code2,
        detail: "Integrated compliance validation, human approvals and autonomous browser testing. Pilot evaluations also showed ~30% lower documentation and coordination effort.",
    },
    {
        id: "tagging",
        type: "Personal",
        category: "Machine Learning",
        eyebrow: "07 / PERSONAL PROJECT",
        title: "Assessment Question Auto-Tagging",
        summary:
            "NLP pipeline for difficulty, Bloom’s Taxonomy and topic classification across assessment questions.",
        tags: ["NLP", "scikit-learn", "Fine-tuning"],
        impact: "~3K questions · ~91% accuracy per task",
        icon: BrainCircuit,
        detail: "Combined fine-tuned GPT models and One-vs-Rest classifiers to reduce manual question categorization.",
    },
    {
        id: "sap",
        type: "Personal",
        category: "Agentic AI",
        eyebrow: "08 / PERSONAL PROJECT",
        title: "SAP Assist",
        summary:
            "Multimodal RAG support assistant with screenshot analysis, enterprise knowledge and ServiceNow integration.",
        tags: ["RAG", "ServiceNow", "REST APIs"],
        impact: "Troubleshooting → ticket routing",
        icon: Cloud,
        detail: "Automated support guidance, incident classification, ticket creation and support-team routing.",
    },
    {
        id: "trading",
        type: "Personal",
        category: "Machine Learning",
        eyebrow: "09 / APPLIED ML",
        title: "Quantitative Trading & Forecasting",
        summary:
            "Market pipelines, TimeLLM forecasting, sentiment analysis and broker integrations.",
        tags: ["Python", "TimeLLM", "PostgreSQL", "MongoDB"],
        impact: "68% forecasting accuracy · 35% execution efficiency",
        icon: Database,
        detail: "Built quantitative analytics and trading workflows; reported 7% ROI over 18 months. Public code is not currently linked.",
    },
];
const BACHELOR_COURSES = [
    {
        name: "Linear Algebra, Multivariable Calculus, Statistical Methods & Applications",
        icon: Sigma,
        color: "#60a5fa",
    },
    {
        name: "Differential Equations & Integral Transforms",
        icon: Activity,
        color: "#38bdf8",
    },
    {
        name: "Data Structures, Design & Analysis of Algorithms",
        icon: Network,
        color: "#4ade80",
    },
    {
        name: "Database Management & Operating Systems",
        icon: Database,
        color: "#fb923c",
    },
    {
        name: "Accelerated Artificial Intelligence & Reinforced Learning",
        icon: Zap,
        color: "#f59e0b",
    },
    {
        name: "ML/DL/NLU for AI Systems",
        icon: Brain,
        color: "#ec4899",
    },
    {
        name: "Modality, Multimodal Learning/Alignment & Representation",
        icon: Layers,
        color: "#a78bfa",
    },
    {
        name: "Knowledge Mining",
        icon: Search,
        color: "#34d399",
    },
];

const groups = [
    {
        name: "AI & Agents",
        items: [
            "LLMs",
            "RAG",
            "LangGraph",
            "MCP",
            "PEFT / LoRA",
            "PyTorch",
            "NLP",
            "Time-Series ML",
        ],
    },
    {
        name: "Cloud & MLOps",
        items: [
            "AWS",
            "Azure",
            "SageMaker",
            "Bedrock",
            "MLflow",
            "Docker",
            "Kubernetes",
            "CI/CD",
        ],
    },
    {
        name: "Data Platforms",
        items: [
            "Databricks",
            "PySpark",
            "Delta Lake",
            "PostgreSQL",
            "MongoDB",
            "OpenSearch",
            "ETL / ELT",
        ],
    },
    {
        name: "Backend",
        items: [
            "Python",
            "FastAPI",
            "Node.js",
            "Java",
            "JavaScript",
            "REST APIs",
            "Microservices",
            "Git",
        ],
    },
];
const categories = [
    "All",
    "Agentic AI",
    "Machine Learning",
    "Data Engineering",
    "Backend",
];

// ── Smart Skill / Tag Icon Mapper ─────────────────────────────────
function getSkillIcon(name) {
    const k = (name || "").toLowerCase().trim();
    if (k.includes("langgraph")) return Workflow;
    if (k.includes("rag")) return Search;
    if (k.includes("mcp")) return Layers;
    if (k.includes("bedrock")) return Cloud;
    if (k.includes("python")) return Code2;
    if (k.includes("fastapi")) return Zap;
    if (k.includes("sagemaker")) return Brain;
    if (k.includes("opensearch") || k.includes("search")) return Search;
    if (k.includes("databricks") || k.includes("spark")) return Flame;
    if (k.includes("delta lake") || k.includes("etl")) return Database;
    if (k.includes("postgres") || k.includes("mongo") || k.includes("rds") || k.includes("athena")) return Database;
    if (k.includes("node")) return Server;
    if (k.includes("aws") || k.includes("azure") || k.includes("cloud")) return Cloud;
    if (k.includes("veeva") || k.includes("api")) return Globe;
    if (k.includes("agent") || k.includes("bot") || k.includes("llm")) return Bot;
    if (k.includes("nlp") || k.includes("tagging")) return Binary;
    if (k.includes("scikit") || k.includes("learn")) return Cpu;
    if (k.includes("peft") || k.includes("lora") || k.includes("fine-tuning")) return Settings2;
    if (k.includes("pytorch")) return Flame;
    if (k.includes("servicenow")) return ShieldCheck;
    if (k.includes("time") || k.includes("series") || k.includes("trading") || k.includes("forecast")) return TrendingUp;
    if (k.includes("docker") || k.includes("container")) return Container;
    if (k.includes("k8s") || k.includes("kubernetes") || k.includes("microservices") || k.includes("dxp")) return Boxes;
    if (k.includes("ci/cd") || k.includes("git")) return GitBranch;
    if (k.includes("mlflow") || k.includes("activity")) return Activity;
    if (k.includes("javascript")) return FileCode2;
    if (k.includes("java") || k.includes("code")) return Code;
    if (k.includes("shield") || k.includes("compliance") || k.includes("security")) return ShieldCheck;
    return Sparkles;
}

function TagBadge({ label }) {
    const Icon = getSkillIcon(label);
    return (
        <span className="tag-badge">
            <Icon size={12} className="tag-icon" aria-hidden="true" />
            <span>{label}</span>
        </span>
    );
}

// ── Neural Network Canvas ─────────────────────────────────────────
function NeuralCanvas() {
    const ref = useRef(null);
    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let raf;
        const setSize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        setSize();
        const ro = new ResizeObserver(setSize);
        ro.observe(canvas);
        const N = 65;
        const nodes = Array.from({ length: N }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 1.6 + 0.5,
            phase: Math.random() * Math.PI * 2,
        }));
        const tick = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const t = Date.now() / 1000;
            for (let i = 0; i < N; i++) {
                const a = nodes[i];
                a.x += a.vx;
                a.y += a.vy;
                if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
                if (a.y < 0 || a.y > canvas.height) a.vy *= -1;
                for (let j = i + 1; j < N; j++) {
                    const b = nodes[j];
                    const dx = b.x - a.x, dy = b.y - a.y;
                    const d = Math.sqrt(dx * dx + dy * dy);
                    if (d < 150) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = `rgba(85,199,255,${(1 - d / 150) * 0.18})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
                const alpha = 0.4 + Math.sin(t * 1.4 + a.phase) * 0.3;
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(85,199,255,${alpha})`;
                ctx.fill();
            }
            raf = requestAnimationFrame(tick);
        };
        tick();
        return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    }, []);
    return <canvas ref={ref} className="neural-canvas" aria-hidden="true" />;
}

// ── Floating Data Stream ──────────────────────────────────────────
const DATA_TOKENS = [
    "0.9471", "tensor[768]", "epoch 24/50", "loss: 0.021",
    "acc: 94.3%", "{'label': 1}", "RMSE: 0.14", "node_42",
    "embed_dim", "query_vec", "0xAF91B", "λ=0.001",
    "batch_32", "softmax", "∇W·δ", "P(y|x)=0.97",
    "RAG", "LangGraph", "0.8821", "Δt=2.4ms",
    "SQL+RAG", "Bedrock", "PySpark", "Δloss↓",
];
function DataStream() {
    return (
        <div className="data-stream" aria-hidden="true">
            {DATA_TOKENS.map((tok, i) => (
                <span
                    key={i}
                    className="ds-token"
                    style={{
                        left: `${(i / DATA_TOKENS.length) * 100}%`,
                        animationDelay: `${(i * 1.37) % 14}s`,
                        animationDuration: `${11 + ((i * 2.6) % 9)}s`,
                        fontSize: `${9 + (i % 3) * 2}px`,
                    }}
                >
                    {tok}
                </span>
            ))}
        </div>
    );
}

// ── Typewriter Hero Heading ───────────
const HERO_ROLES = [
    { text: "AI & Data Engineer ", em: false },
    { text: "- building solutions that deliver in scale.", em: true },
];
const HERO_ROLE_TOTAL = HERO_ROLES.reduce((s, p) => s + p.text.length, 0);

function HeroRoleTypewriter() {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setCount(0);
                }
            },
            { threshold: 0.3 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    useEffect(() => {
        if (count >= HERO_ROLE_TOTAL) return;
        const id = setTimeout(() => setCount((c) => c + 1), 34 + Math.random() * 16);
        return () => clearTimeout(id);
    }, [count]);

    let rem = count;
    const parts = HERO_ROLES.map((part, i) => {
        const slice = part.text.slice(0, Math.max(0, rem));
        rem = Math.max(0, rem - part.text.length);
        if (!slice) return null;
        return part.em ? (
            <em key={i} className="hero-role-em">{slice}</em>
        ) : (
            <span key={i} className="hero-role-main">{slice}</span>
        );
    });

    return (
        <div className="hero-role-subtitle" ref={ref}>
            <span className="hero-role-prefix">// </span>
            {parts}
            {count < HERO_ROLE_TOTAL && <span className="type-cursor" aria-hidden="true" />}
        </div>
    );
}

function HeroHeading() {
    return (
        <div className="hero-heading-block">
            <h1 className="hero-name-title">
                <span className="hero-greeting">Hi, I'm </span>
                <span className="hero-name-highlight">Gopalakrishna Reddy</span>
                <span className="hero-name-last"> Manukonda</span>
            </h1>
            <HeroRoleTypewriter />
        </div>
    );
}

// ── Animated Counter ─────────────────
function Counter({ num, suffix, decimals = 0 }) {
    const [val, setVal] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let rafId;

        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const start = performance.now();
                    const dur = 1400;
                    const tick = (now) => {
                        const p = Math.min((now - start) / dur, 1);
                        const ease = 1 - Math.pow(1 - p, 3);
                        setVal(parseFloat((ease * num).toFixed(decimals)));
                        if (p < 1) rafId = requestAnimationFrame(tick);
                        else setVal(num);
                    };
                    rafId = requestAnimationFrame(tick);
                } else {
                    if (rafId) cancelAnimationFrame(rafId);
                    setVal(0);
                }
            },
            { threshold: 0.25 }
        );

        obs.observe(el);
        return () => {
            obs.disconnect();
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [num, decimals]);

    return (
        <strong ref={ref}>
            {decimals > 0 ? val.toFixed(decimals) : Math.floor(val)}{suffix}
        </strong>
    );
}

// ── Scroll Reveal Hook ─────────
function useScrollReveal(deps = []) {
    useEffect(() => {
        const els = document.querySelectorAll("[data-reveal]");
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("revealed");
                    } else {
                        e.target.classList.remove("revealed");
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
        );
        els.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, deps);
}

// ── Logo Mark ─────────────────────────────────────────────────────
function LogoMark() {
    const [burst, setBurst] = useState(false);
    const [scrolling, setScrolling] = useState(false);
    const [scrollAngle, setScrollAngle] = useState(0);
    const scrollTimer = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const rot = (window.scrollY * 0.5) % 360;
            setScrollAngle(rot);
            setScrolling(true);
            if (scrollTimer.current) clearTimeout(scrollTimer.current);
            scrollTimer.current = setTimeout(() => setScrolling(false), 240);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (scrollTimer.current) clearTimeout(scrollTimer.current);
        };
    }, []);

    const fire = (e) => {
        setBurst(true);
        setTimeout(() => setBurst(false), 700);
    };

    return (
        <span
            className={`lm-wrap${burst ? " lm-bursting" : ""}${scrolling ? " lm-scrolling" : ""}`}
            style={{ "--scroll-rot": `${scrollAngle}deg` }}
            onClick={fire}
            role="button"
            tabIndex={0}
            title="Click for quantum pulse"
            aria-label="GKRM quantum AI nexus"
        >
            <svg viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg" overflow="visible">
                <defs>
                    <linearGradient id="mlg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#55c7ff"/>
                        <stop offset="100%" stopColor="#49e0c5"/>
                    </linearGradient>
                    <radialGradient id="mrg" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#153654"/>
                        <stop offset="100%" stopColor="#07101e"/>
                    </radialGradient>
                    <filter id="mglow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="b"/>
                        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                    <filter id="mshock" x="-100%" y="-100%" width="300%" height="300%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b"/>
                        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>

                {/* Outer gyroscopic orbital ring – reacts to scroll & spins */}
                <circle className="lm-ring-a" cx="34" cy="34" r="30" stroke="#55c7ff" strokeWidth="1" strokeDasharray="5 7" opacity="0.45"/>

                {/* Mid counter-rotating orbital ring */}
                <circle className="lm-ring-b" cx="34" cy="34" r="22" stroke="#49e0c5" strokeWidth="0.75" strokeDasharray="3 7" opacity="0.35"/>

                {/* Quantum neural triangle frame */}
                <polygon points="34,11 57,51 11,51" stroke="url(#mlg)" strokeWidth="1.8" strokeLinejoin="round"/>

                {/* Internal circuit traces from center core */}
                <line className="lm-spoke" x1="34" y1="22" x2="34" y2="15" stroke="#55c7ff" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.55"/>
                <line className="lm-spoke" style={{animationDelay:"0.6s"}} x1="44" y1="42" x2="53" y2="48" stroke="#55c7ff" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.55"/>
                <line className="lm-spoke" style={{animationDelay:"1.2s"}} x1="24" y1="42" x2="15" y2="48" stroke="#55c7ff" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.55"/>

                {/* Neural vertex nodes – pulsing quantum sync */}
                <circle className="lm-node" cx="34" cy="11" r="3.6" fill="url(#mlg)" filter="url(#mglow)"/>
                <circle className="lm-node" style={{animationDelay:"0.85s"}} cx="57" cy="51" r="3.6" fill="url(#mlg)" filter="url(#mglow)"/>
                <circle className="lm-node" style={{animationDelay:"1.7s"}} cx="11" cy="51" r="3.6" fill="url(#mlg)" filter="url(#mglow)"/>

                {/* High-speed photon particle racing around the neural loop */}
                <path id="lm-tri-path" d="M34,11 L57,51 L11,51 Z"/>
                <circle r="2.6" fill="#49e0c5" opacity="0.95" filter="url(#mglow)">
                    <animateMotion dur="2.8s" repeatCount="indefinite">
                        <mpath href="#lm-tri-path"/>
                    </animateMotion>
                </circle>

                {/* Interactive Click Shockwave Rings */}
                <circle className="lm-burst-ring" cx="34" cy="35" r="28" stroke="#55c7ff" strokeWidth="2.5" filter="url(#mshock)"/>
                <circle className="lm-burst-ring lm-burst-ring-2" cx="34" cy="35" r="20" stroke="#49e0c5" strokeWidth="1.5"/>

                {/* Horizontal GKRM Wordmark stretching across the logo from outer circle left to right */}
                <g className="lm-horizontal-wrap">
                    <rect x="4" y="24" width="60" height="21" rx="10.5" className="lm-horizontal-plate" />
                    <text
                        x="34"
                        y="35"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontFamily="'Space Grotesk', -apple-system, sans-serif"
                        fontWeight="900"
                        fontSize="14"
                        textLength="50"
                        lengthAdjust="spacingAndGlyphs"
                        fill="url(#mlg)"
                        className="lm-horizontal-text"
                    >
                        GKRM
                    </text>
                </g>
            </svg>
        </span>
    );
}

const ROLES = [
    "AI & Data Engineer",
    "Agentic AI Specialist",
    "Machine Learning Engineer",
    "Databricks & Cloud Platform",
    "Distributed Backend Engineer",
];

// ── Smooth Section Scroll Helper ─
function scrollToSection(id) {
    if (!id) return;
    if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    }
    if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
}

function BrandRoleHover() {
    const [hovered, setHovered] = useState(false);
    const [roleIdx, setRoleIdx] = useState(0);
    const [animating, setAnimating] = useState(false);

    useEffect(() => {
        if (!hovered) return;
        const interval = setInterval(() => {
            setAnimating(true);
            setTimeout(() => {
                setRoleIdx((prev) => (prev + 1) % ROLES.length);
                setAnimating(false);
            }, 220);
        }, 1900);
        return () => clearInterval(interval);
    }, [hovered]);

    return (
        <a
            role="button"
            tabIndex={0}
            className={`brand brand-minimal${hovered ? " brand-hovered" : ""}`}
            onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
            }}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollToSection("home");
                }
            }}
            style={{ cursor: "pointer" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            aria-label="GKRM Portfolio - Home"
        >
            <LogoMark />
            <div className="brand-header-text">
                <span className="brand-portfolio-pill">PORTFOLIO</span>
                <span className="brand-name-sub">Gopalakrishna Reddy Manukonda</span>
            </div>
            <div className={`brand-role-tray${hovered ? " open" : ""}`}>
                <span className="role-prompt">//</span>
                <span className={`role-name${animating ? " role-fade-out" : " role-fade-in"}`}>
                    {ROLES[roleIdx]}
                </span>
            </div>
        </a>
    );
}

// ── Scroll Progress & Active Section Tracker ──────────────────────
function useScrollProgress() {
    const [progress, setProgress] = useState(0);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const update = () => {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            const p = total > 0 ? (window.scrollY / total) * 100 : 0;
            setProgress(Math.min(100, Math.max(0, p)));

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90) {
                setActiveSection("contact");
                return;
            }

            const sections = ["contact", "research", "skills", "experience", "work", "about"];
            let current = "home";
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= window.innerHeight * 0.45) {
                        current = id;
                        break;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener("scroll", update, { passive: true });
        update();
        return () => window.removeEventListener("scroll", update);
    }, []);

    return { progress, activeSection };
}

function HeaderScrollProgress({ progress }) {
    return (
        <div
            className="header-scroll-tracker"
            aria-label="Scroll progress"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin="0"
            aria-valuemax="100"
        >
            <div
                className="header-scroll-bar"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}

// ── Profile Orbit Badges (Roles & Passions that roam around the avatar) ───
const PROFILE_BADGES = [
    // Agentic AI & Systems Architecture
    { text: "Agentic AI Architect", icon: BrainCircuit, color: "#55c7ff" },
    { text: "LangGraph Multi-Agent", icon: Workflow, color: "#49e0c5" },
    { text: "MCP Tool Calling", icon: Layers, color: "#38bdf8" },
    { text: "Autonomous Workflows", icon: Bot, color: "#22d3ee" },
    { text: "Hybrid SQL + RAG", icon: Database, color: "#60a5fa" },
    { text: "Production Guardrails", icon: ShieldCheck, color: "#f472b6" },
    { text: "AWS Bedrock AgentCore", icon: Cloud, color: "#34d399" },
    { text: "Multimodal AI Systems", icon: Sparkles, color: "#c084fc" },
    { text: "Supervised Fine-Tuning", icon: Settings2, color: "#a78bfa" },
    { text: "PEFT & LoRA Adapters", icon: Binary, color: "#818cf8" },
    { text: "Agentic SDLC & CI/CD", icon: Code2, color: "#38bdf8" },

    // Big Data & Lakehouse Platforms
    { text: "PySpark & Databricks", icon: Flame, color: "#fb923c" },
    { text: "Delta Lake Streaming", icon: Database, color: "#38bdf8" },
    { text: "655K+ Records / ETL", icon: Activity, color: "#4ade80" },
    { text: "99.99% Availability SLA", icon: Zap, color: "#2dd4bf" },
    { text: "Azure AI Lakehouse", icon: Cloud, color: "#60a5fa" },
    { text: "Distributed Systems", icon: Server, color: "#06b6d4" },
    { text: "Batch QC & Sync", icon: ShieldCheck, color: "#10b981" },

    // Applied ML & Research
    { text: "Time-Series ML Expert", icon: TrendingUp, color: "#a78bfa" },
    { text: "TimeLLM Forecasting", icon: Cpu, color: "#f43f5e" },
    { text: "SageMaker ML Pipelines", icon: Brain, color: "#ec4899" },
    { text: "OpenSearch Vector RAG", icon: Search, color: "#0ea5e9" },
    { text: "IEEE & IJRAR Author 📚", icon: BookOpen, color: "#e879f9" },
    { text: "Reinforced Learning", icon: Zap, color: "#f97316" },
    { text: "NLU & Transformers", icon: Binary, color: "#14b8a6" },
    { text: "Knowledge Mining", icon: Sparkles, color: "#fbbf24" },

    // Education, Career & Passion
    { text: "UF AI Systems '25 🎓", icon: GraduationCap, color: "#818cf8" },
    { text: "GVPCE Grade 9.19/10 🏅", icon: GraduationCap, color: "#fbbf24" },
    { text: "Johnson & Johnson - Contract 🩺", icon: ShieldCheck, color: "#0284c7" },
    { text: "9M+ Records Scaled ⚡", icon: Zap, color: "#34d399" },
    { text: "Espresso & Clean Code ☕", icon: Sparkles, color: "#f59e0b" },
];

// 12 non-overlapping randomized Cartesian roaming sectors.
// Guaranteed strictly zero collision with profile photo:
// - Left sectors: X <= -158px (desktop) with tx: -100%. Right edge of badge is strictly <= -158px, giving >= 28px gap from the 130px radius portrait circle!
// - Right sectors: X >= +158px (desktop) with tx: 0%. Left edge of badge is strictly >= +158px, giving >= 28px gap!
// - Top sectors: Y <= -158px with ty: -100%. Bottom edge of badge is strictly <= -158px, giving >= 28px gap!
// - Bottom sectors: Y >= +158px with ty: 0%. Top edge of badge is strictly >= +158px, giving >= 28px gap!
const CARTESIAN_SECTORS = [
    { id: "left-tier-1",  side: "left",   yRange: [-90, -55] },
    { id: "left-tier-2",  side: "left",   yRange: [-50, -18] },
    { id: "left-tier-3",  side: "left",   yRange: [-12, 25] },
    { id: "left-tier-4",  side: "left",   yRange: [32, 75] },
    { id: "right-tier-1", side: "right",  yRange: [-90, -55] },
    { id: "right-tier-2", side: "right",  yRange: [-50, -18] },
    { id: "right-tier-3", side: "right",  yRange: [-12, 25] },
    { id: "right-tier-4", side: "right",  yRange: [32, 75] },
    { id: "top-left",     side: "top",    xRange: [-70, -20] },
    { id: "top-right",    side: "top",    xRange: [20, 70] },
    { id: "bottom-left",  side: "bottom", xRange: [-70, -20] },
    { id: "bottom-right", side: "bottom", xRange: [20, 70] },
];

function useRoamingBadges(badgesList = PROFILE_BADGES, maxCount = 4, intervalMs = 1100) {
    const [activeBadges, setActiveBadges] = useState([]);
    const lastSectorIdRef = useRef(null);
    const recentItemIdxsRef = useRef([]);
    const counterRef = useRef(0);

    useEffect(() => {
        const spawn = () => {
            let itemIdx;
            let attempts = 0;
            do {
                itemIdx = Math.floor(Math.random() * badgesList.length);
                attempts++;
            } while (recentItemIdxsRef.current.includes(itemIdx) && attempts < 15);

            recentItemIdxsRef.current = [...recentItemIdxsRef.current.slice(-6), itemIdx];
            const item = badgesList[itemIdx];

            setActiveBadges((prev) => {
                const occupied = new Set(prev.map((b) => b.sectorId));
                occupied.add(lastSectorIdRef.current);
                let candidates = CARTESIAN_SECTORS.filter((s) => !occupied.has(s.id));
                if (candidates.length === 0) {
                    candidates = CARTESIAN_SECTORS.filter((s) => s.id !== lastSectorIdRef.current);
                }
                const pool = candidates.length > 0 ? candidates : CARTESIAN_SECTORS;
                const sector = pool[Math.floor(Math.random() * pool.length)];
                lastSectorIdRef.current = sector.id;

                const isMobile = typeof window !== "undefined" && window.innerWidth <= 640;
                const D = isMobile ? 124 : 158;
                const dir = Math.random() > 0.5 ? 1 : -1;
                let tx = "0%";
                let ty = "0%";
                let pts = [];

                if (sector.side === "left") {
                    tx = "-100%";
                    ty = "-50%";
                    const [yA, yB] = sector.yRange;
                    const yStart = dir === 1 ? yA : yB;
                    const yEnd = dir === 1 ? yB : yA;
                    pts = [0, 0.25, 0.5, 0.75, 1].map((p) => {
                        const y = Math.round(yStart + (yEnd - yStart) * p);
                        const arc = Math.round(Math.sin(p * Math.PI) * 4);
                        return { x: -D - arc, y };
                    });
                } else if (sector.side === "right") {
                    tx = "0%";
                    ty = "-50%";
                    const [yA, yB] = sector.yRange;
                    const yStart = dir === 1 ? yA : yB;
                    const yEnd = dir === 1 ? yB : yA;
                    pts = [0, 0.25, 0.5, 0.75, 1].map((p) => {
                        const y = Math.round(yStart + (yEnd - yStart) * p);
                        const arc = Math.round(Math.sin(p * Math.PI) * 4);
                        return { x: D + arc, y };
                    });
                } else if (sector.side === "top") {
                    tx = "-50%";
                    ty = "-100%";
                    const [xA, xB] = sector.xRange;
                    const xStart = dir === 1 ? xA : xB;
                    const xEnd = dir === 1 ? xB : xA;
                    pts = [0, 0.25, 0.5, 0.75, 1].map((p) => {
                        const x = Math.round(xStart + (xEnd - xStart) * p);
                        const arc = Math.round(Math.sin(p * Math.PI) * 4);
                        return { x, y: -D - arc };
                    });
                } else {
                    tx = "-50%";
                    ty = "0%";
                    const [xA, xB] = sector.xRange;
                    const xStart = dir === 1 ? xA : xB;
                    const xEnd = dir === 1 ? xB : xA;
                    pts = [0, 0.25, 0.5, 0.75, 1].map((p) => {
                        const x = Math.round(xStart + (xEnd - xStart) * p);
                        const arc = Math.round(Math.sin(p * Math.PI) * 4);
                        return { x, y: D + arc };
                    });
                }

                const id = ++counterRef.current;
                const newBadge = { id, sectorId: sector.id, item, pts, tx, ty };

                setTimeout(() => {
                    setActiveBadges((current) => current.filter((b) => b.id !== id));
                }, 3400);

                return [...prev.slice(-(maxCount - 1)), newBadge];
            });
        };

        spawn();
        const interval = setInterval(spawn, intervalMs);
        return () => clearInterval(interval);
    }, [badgesList, maxCount, intervalMs]);

    return activeBadges;
}

function RoamingBadgesOverlay({ badges }) {
    if (!badges || badges.length === 0) return null;
    return (
        <div className="roaming-badges-layer" aria-hidden="true">
            {badges.map((b) => {
                const Icon = b.item.icon;
                return (
                    <div
                        key={b.id}
                        className="roaming-badge"
                        style={{
                            "--tx": b.tx,
                            "--ty": b.ty,
                            "--x0": `${b.pts[0].x}px`,
                            "--y0": `${b.pts[0].y}px`,
                            "--x1": `${b.pts[1].x}px`,
                            "--y1": `${b.pts[1].y}px`,
                            "--x2": `${b.pts[2].x}px`,
                            "--y2": `${b.pts[2].y}px`,
                            "--x3": `${b.pts[3].x}px`,
                            "--y3": `${b.pts[3].y}px`,
                            "--x4": `${b.pts[4].x}px`,
                            "--y4": `${b.pts[4].y}px`,
                            "--badge-color": b.item.color,
                        }}
                    >
                        <Icon size={13} className="roaming-badge-icon" style={{ color: b.item.color }} />
                        <span>{b.item.text}</span>
                    </div>
                );
            })}
        </div>
    );
}

function ProfileOrbitStage({ photoFailed, setPhotoFailed }) {
    const badges = useRoamingBadges(PROFILE_BADGES, 4, 1100);

    return (
        <div className="portrait-orbit-stage">
            <div className="portrait-circle-wrap">
                {/* ── High-Tech Orbital Patterns & Cyber Gyroscope ── */}
                <div className="orbit-patterns" aria-hidden="true">
                    {/* Rotating Radar Scanner Sweep */}
                    <div className="pattern-radar-sweep" />

                    {/* Concentric Gyroscopic Orbital Rings */}
                    <div className="pattern-ring pattern-ring-outer" />
                    <div className="pattern-ring pattern-ring-compass" />
                    <div className="pattern-ring pattern-ring-hex" />
                    <div className="pattern-ring pattern-ring-dash" />
                    <div className="pattern-ring pattern-ring-inner" />

                    {/* Orbiting Quantum Photons */}
                    <div className="orbit-photon photon-a" />
                    <div className="orbit-photon photon-b" />
                    <div className="orbit-photon photon-c" />
                    <div className="orbit-photon photon-d" />

                    {/* Cybernetic Reticle Markers & Coordinates */}
                    <span className="reticle-marker reticle-n" />
                    <span className="reticle-marker reticle-s" />
                    <span className="reticle-marker reticle-e" />
                    <span className="reticle-marker reticle-w" />
                    <span className="reticle-coord reticle-coord-top">AI_ORCHESTRATOR // 42°N</span>
                    <span className="reticle-coord reticle-coord-bottom">SYSTEM_SLA // 99.99%</span>
                </div>

                <div className="portrait" onContextMenu={(e) => e.preventDefault()}>
                    {!photoFailed ? (
                        <img
                            src="/profile.jpg"
                            alt="Portrait of Gopalakrishna Reddy"
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                            onError={() => setPhotoFailed(true)}
                        />
                    ) : (
                        <div className="portrait-placeholder">
                            <span>GKR.M</span>
                            <small>ENGINEER • BUILDER • RESEARCHER</small>
                        </div>
                    )}
                </div>

                <RoamingBadgesOverlay badges={badges} />
            </div>
        </div>
    );
}

// ── Hero Telemetry Console (Interactive Agentic AI & Data Platform HUD) ────
const TELEMETRY_STREAMS = [
    {
        id: "agents",
        title: "Agentic AI",
        tag: "LangGraph · Bedrock · MCP",
        icon: Workflow,
        color: "#55c7ff",
        status: "ORCHESTRATING",
        metricName: "RAG Accuracy",
        metricValue: "85%",
        latency: "4.8ms",
        throughput: "Multi-Agent Hub",
        logs: [
            { ts: "12:04.12", badge: "COMPILE", text: "LangGraph.compile(multi_agent_rag_graph)", color: "#55c7ff" },
            { ts: "12:04.19", badge: "DISPATCH", text: "AgentRouter -> AgentNode[role='EnterpriseAssistant']", color: "#49e0c5" },
            { ts: "12:04.25", badge: "BEDROCK", text: "aws_bedrock.invoke('claude-3-sonnet', temp=0.2)", color: "#a78bfa" },
            { ts: "12:04.31", badge: "MCP_TOOL", text: "mcp.execute('query_catalog_schema') -> 200 OK", color: "#38bdf8" },
            { ts: "12:04.38", badge: "GUARDRAIL", text: "safety_eval() = PASSED [toxicity: 0.0, hallu: 0.01]", color: "#34d399" },
        ],
        pipeline: ["User Intent", "Agent Router", "MCP / Tools", "Bedrock RAG"],
    },
    {
        id: "data",
        title: "Data Platform",
        tag: "Databricks · PySpark · Delta",
        icon: Flame,
        color: "#fb923c",
        status: "STREAMING",
        metricName: "SLA Availability",
        metricValue: "99.99%",
        latency: "1.2s batch",
        throughput: "655K+ rec/s",
        logs: [
            { ts: "12:04.12", badge: "SPARK", text: "SparkSession.builder.appName('DeltaSync-Production')", color: "#fb923c" },
            { ts: "12:04.20", badge: "DELTA_IO", text: "DeltaTable.forPath('s3://lakehouse/enterprise_events')", color: "#55c7ff" },
            { ts: "12:04.28", badge: "TRANSFORM", text: "df.filter(col('status') == 'ACTIVE').groupBy('site_id')", color: "#49e0c5" },
            { ts: "12:04.34", badge: "CHECKPOINT", text: "sync_v4.writeStream.checkpoint('s3://chk_270sites') -> OK", color: "#38bdf8" },
            { ts: "12:04.41", badge: "INGEST_RATE", text: "Throughput: 655,360 records ingested | 0 loss", color: "#34d399" },
        ],
        pipeline: ["Ingest Stream", "PySpark ETL", "Delta Lake", "Quality Reports"],
    },
    {
        id: "ml",
        title: "Production ML",
        tag: "TimeLLM · SageMaker · RAG",
        icon: TrendingUp,
        color: "#a78bfa",
        status: "INFERRING",
        metricName: "Q1 Sales Uplift",
        metricValue: "+18%*",
        latency: "5.1ms",
        throughput: "9M+ Records",
        logs: [
            { ts: "12:04.12", badge: "TIME_LLM", text: "TimeLLM.predict(horizon='30d', ticker='PROD_Q1')", color: "#a78bfa" },
            { ts: "12:04.18", badge: "SAGEMAKER", text: "sagemaker.endpoint.invoke('recs-v3') -> 200 OK", color: "#55c7ff" },
            { ts: "12:04.25", badge: "HYBRID_VEC", text: "opensearch.hybrid_search(k=10, cosine_sim + bm25)", color: "#49e0c5" },
            { ts: "12:04.33", badge: "INFERENCE", text: "9M+ records inferred in 5.1ms | +18% uplift", color: "#fb923c" },
            { ts: "12:04.40", badge: "DRIFT_EVAL", text: "DriftDetector.eval(PSI=0.012) -> STABLE", color: "#34d399" },
        ],
        pipeline: ["Feature Store", "TimeLLM Model", "SageMaker ML", "Real-Time APIs"],
    },
];

function HeroTelemetryConsole() {
    const [activeIdx, setActiveIdx] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [pulseKey, setPulseKey] = useState(0);

    // Auto-advance tabs every 5.2s if user is not hovering
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % TELEMETRY_STREAMS.length);
            setPulseKey((k) => k + 1);
        }, 5200);
        return () => clearInterval(timer);
    }, [isPaused]);

    const activeStream = TELEMETRY_STREAMS[activeIdx];

    return (
        <aside
            className="telemetry-console"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-label="Real-time AI & Data Engineering Telemetry Console"
        >
            {/* Console Header Bar */}
            <div className="tc-header">
                <div className="tc-traffic-lights" aria-hidden="true">
                    <span className="tc-dot tc-dot-red" />
                    <span className="tc-dot tc-dot-amber" />
                    <span className="tc-dot tc-dot-green" />
                </div>
                <div className="tc-title">
                    <span className="tc-prompt">gkrm@portfolio:</span>
                    <span className="tc-path">~/orchestrator</span>
                </div>
                <div className="tc-live-status">
                    <span className="tc-live-pulse" />
                    <span className="tc-live-text">{activeStream.status}</span>
                </div>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="tc-tabs" role="tablist" aria-label="Engineering system modes">
                {TELEMETRY_STREAMS.map((s, i) => {
                    const Icon = s.icon;
                    const isActive = i === activeIdx;
                    return (
                        <button
                            key={s.id}
                            role="tab"
                            aria-selected={isActive}
                            className={`tc-tab${isActive ? " active" : ""}`}
                            onClick={() => {
                                setActiveIdx(i);
                                setPulseKey((k) => k + 1);
                            }}
                            style={{ "--tab-color": s.color }}
                        >
                            <Icon size={13} className="tc-tab-icon" />
                            <span className="tc-tab-label">{s.title}</span>
                        </button>
                    );
                })}
            </div>

            {/* Terminal Log Screen */}
            <div className="tc-screen" key={pulseKey}>
                <div className="tc-stream-tag">
                    <span className="tc-tag-indicator" style={{ background: activeStream.color }} />
                    <span className="tc-tag-text">{activeStream.tag}</span>
                </div>
                <div className="tc-logs">
                    {activeStream.logs.map((log, idx) => (
                        <div
                            key={idx}
                            className="tc-log-line"
                            style={{ animationDelay: `${idx * 0.07}s` }}
                        >
                            <span className="tc-log-ts">{log.ts}</span>
                            <span
                                className="tc-log-badge"
                                style={{
                                    color: log.color,
                                    borderColor: `color-mix(in srgb, ${log.color} 40%, transparent)`,
                                    background: `color-mix(in srgb, ${log.color} 12%, transparent)`,
                                }}
                            >
                                {log.badge}
                            </span>
                            <span className="tc-log-code">{log.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Micro Architecture Pipeline Nodes */}
            <div className="tc-pipeline" aria-label="System architecture pipeline">
                {activeStream.pipeline.map((step, idx) => (
                    <React.Fragment key={step}>
                        <div className="tc-pipe-node">
                            <span className="tc-pipe-dot" style={{ background: activeStream.color }} />
                            <span className="tc-pipe-name">{step}</span>
                        </div>
                        {idx < activeStream.pipeline.length - 1 && (
                            <div className="tc-pipe-flow" aria-hidden="true">
                                <span className="tc-pipe-line" />
                                <span className="tc-pipe-packet" style={{ background: activeStream.color }} />
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Live Metrics Telemetry HUD */}
            <div className="tc-metrics-strip">
                <div className="tc-metric">
                    <span className="tc-metric-label">Latency</span>
                    <strong className="tc-metric-val">{activeStream.latency}</strong>
                </div>
                <div className="tc-metric">
                    <span className="tc-metric-label">{activeStream.metricName}</span>
                    <strong className="tc-metric-val" style={{ color: activeStream.color }}>
                        {activeStream.metricValue}
                    </strong>
                </div>
                <div className="tc-metric">
                    <span className="tc-metric-label">Throughput</span>
                    <strong className="tc-metric-val">{activeStream.throughput}</strong>
                </div>
                <div className="tc-metric">
                    <span className="tc-metric-label">Availability</span>
                    <strong className="tc-metric-val tc-highlight">99.99%</strong>
                </div>
            </div>
        </aside>
    );
}

function App() {
    const [theme, setTheme] = useState(() => {
        try {
            // Clear any stale test value from earlier so it strictly defaults to dark
            const legacy = localStorage.getItem("gkrm-theme");
            if (legacy === "light" && !localStorage.getItem("gkrm-theme-v2")) {
                localStorage.removeItem("gkrm-theme");
            }
            return localStorage.getItem("gkrm-theme-v2") || "dark";
        } catch {
            return "dark";
        }
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        try {
            localStorage.setItem("gkrm-theme-v2", theme);
        } catch {
            // ignore
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    // Shield all images across the portfolio from right-click context menu and drag saving
    useEffect(() => {
        const handleContextMenu = (e) => {
            if (e.target.tagName === "IMG" || e.target.closest(".portrait")) {
                e.preventDefault();
            }
        };
        const handleDragStart = (e) => {
            if (e.target.tagName === "IMG" || e.target.closest(".portrait")) {
                e.preventDefault();
            }
        };
        document.addEventListener("contextmenu", handleContextMenu);
        document.addEventListener("dragstart", handleDragStart);
        return () => {
            document.removeEventListener("contextmenu", handleContextMenu);
            document.removeEventListener("dragstart", handleDragStart);
        };
    }, []);

    const [filter, setFilter] = useState("All");
    const [kind, setKind] = useState("All work");
    const [active, setActive] = useState(null);
    const [menu, setMenu] = useState(false);
    const [photoFailed, setPhotoFailed] = useState(false);
    const { progress, activeSection } = useScrollProgress();

    useEffect(() => {
        if (window.location.hash) {
            const initialId = window.location.hash.replace(/^#/, "");
            scrollToSection(initialId);
            window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }

        const handleHashChange = () => {
            if (window.location.hash) {
                window.history.replaceState(null, "", window.location.pathname + window.location.search);
            }
        };
        window.addEventListener("hashchange", handleHashChange);

        const handleAnchorClick = (e) => {
            const anchor = e.target.closest("a");
            if (!anchor) return;
            const href = anchor.getAttribute("href");
            if (href && href.startsWith("#") && href.length > 1) {
                e.preventDefault();
                const targetId = href.slice(1);
                scrollToSection(targetId);
            }
        };

        document.addEventListener("click", handleAnchorClick, { capture: true });
        return () => {
            window.removeEventListener("hashchange", handleHashChange);
            document.removeEventListener("click", handleAnchorClick, { capture: true });
        };
    }, []);

    const visible = projects.filter(
        (p) =>
            (filter === "All" || p.category === filter) &&
            (kind === "All work" || p.type === kind),
    );
    useScrollReveal([filter, kind]);
    const selected = projects.find((p) => p.id === active);
    return (
        <>
            <div className="noise" aria-hidden="true" />
            <header className="topbar">
                <BrandRoleHover />
                <nav
                    className={menu ? "nav open" : "nav"}
                    aria-label="Primary navigation"
                >
                    {[
                        "About",
                        "Work",
                        "Experience",
                        "Skills",
                        "Research",
                        "Contact",
                    ].map((x) => {
                        const id = x.toLowerCase();
                        const isActive = activeSection === id;
                        return (
                            <a
                                key={x}
                                role="button"
                                tabIndex={0}
                                className={isActive ? "active" : ""}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setMenu(false);
                                    scrollToSection(id);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        setMenu(false);
                                        scrollToSection(id);
                                    }
                                }}
                                style={{ cursor: "pointer" }}
                            >
                                {x}
                            </a>
                        );
                    })}
                </nav>
                <div className="topbar-actions">
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                    </button>
                    <a className="nav-cta" href={links.email}>
                        Let's connect <ArrowUpRight size={15} />
                    </a>
                    <button
                        className="mobile-menu"
                        onClick={() => setMenu(!menu)}
                        aria-label="Toggle navigation"
                    >
                        {menu ? <X /> : <Menu />}
                    </button>
                </div>
                <HeaderScrollProgress progress={progress} />
            </header>
            <main>
                <section id="home" className="hero section">
                    <NeuralCanvas />
                    <DataStream />
                    <div className="hero-container">
                        <div className="hero-content">
                            <HeroHeading />
                            <p className="hero-intro">
                                Welcome to my portfolio! I build production-grade
                                AI, enterprise data lakehouses, and cloud-native ML systems
                                engineered for reliability, high throughput, and scale.
                            </p>
                            <div className="hero-actions">
                                <a
                                    role="button"
                                    tabIndex={0}
                                    className="button primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection("work");
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            scrollToSection("work");
                                        }
                                    }}
                                    style={{ cursor: "pointer" }}
                                >
                                    Explore Projects <ArrowUpRight size={17} />
                                </a>
                                <a
                                    className="button secondary"
                                    href="/Gopalakrishna_Reddy_Manukonda.pdf"
                                    download
                                >
                                    Download Resume / CV <Download size={17} />
                                </a>
                            </div>
                            <div className="hero-social">
                                <a
                                    href={links.github}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Github size={17} /> GitHub
                                </a>
                                <a
                                    href={links.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Linkedin size={17} /> LinkedIn
                                </a>
                                <a href={links.email}>
                                    <Mail size={17} /> Email
                                </a>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <ProfileOrbitStage photoFailed={photoFailed} setPhotoFailed={setPhotoFailed} />
                        </div>
                    </div>
                    <a
                        role="button"
                        tabIndex={0}
                        className="scroll-indicator"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection("about");
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                scrollToSection("about");
                            }
                        }}
                        style={{ cursor: "pointer" }}
                    >
                        <ArrowDown size={15} /> SCROLL TO EXPLORE
                    </a>
                </section>
                <section
                    className="impact-strip"
                    aria-label="Engineering impact"
                >
                    {metrics.map((m) => (
                        <div className="impact" key={m.label}>
                            <Counter num={m.num} suffix={m.suffix} decimals={m.decimals || 0} />
                            <span>{m.label}</span>
                        </div>
                    ))}
                </section>
                <section id="about" className="section content-section about">
                    <div className="about-outer">
                        <div className="about-left" data-reveal>
                            <div className="section-heading">
                                <span className="kicker">01 / INTRODUCTION</span>
                                <h2>
                                    Not just models.
                                    <br />
                                    <span>Systems that deliver.</span>
                                </h2>
                            </div>
                            <div className="about-copy">
                                <p>
                                    I specialize in taking ambitious AI ideas from
                                    experimentation to{" "}
                                    <strong>
                                        reliable, observable, production software
                                    </strong>
                                    . My work sits at the intersection of agentic
                                    systems, backend engineering, scalable data
                                    infrastructure and cloud platforms.
                                </p>
                                <p>
                                    I've contributed to enterprise solutions across
                                    healthcare, regulatory operations, e-commerce
                                    and analytics - from hybrid SQL/RAG agents to ML
                                    recommendation services and Databricks
                                    pipelines.
                                </p>
                                <p>
                                    I earned an{" "}
                                    <strong>
                                        M.S. in Artificial Intelligence Systems
                                    </strong>{" "}
                                    from the University of Florida - Gainesville, with a capstone
                                    on LLM reprogramming for time-series
                                    forecasting.
                                </p>
                                <a
                                    role="button"
                                    tabIndex={0}
                                    className="text-link"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection("experience");
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            scrollToSection("experience");
                                        }
                                    }}
                                    style={{ cursor: "pointer" }}
                                >
                                    My journey <ArrowRight size={17} />
                                </a>
                            </div>
                        </div>
                        <div className="about-stage-wrapper" data-reveal data-delay="2">
                            <HeroTelemetryConsole />
                        </div>
                    </div>
                </section>
                <section id="work" className="section content-section work">
                    <div className="section-heading" data-reveal>
                        <span className="kicker">02 / SELECTED WORK</span>
                        <div className="heading-row">
                            <h2>
                                Projects with <span>purpose.</span>
                            </h2>
                        </div>
                    </div>
                    <div className="filter-row">
                        <div
                            className="filters"
                            aria-label="Project category filters"
                        >
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    className={
                                        filter === c
                                            ? "filter active"
                                            : "filter"
                                    }
                                    onClick={() => setFilter(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        <select
                            value={kind}
                            onChange={(e) => setKind(e.target.value)}
                            aria-label="Project type"
                        >
                            <option>All work</option>
                            <option>Enterprise</option>
                            <option>Personal</option>
                        </select>
                    </div>

                    {visible.length === 0 ? (
                        <p className="empty">No projects in this category.</p>
                    ) : (
                        <div className="project-grid">
                            {visible.map((p, i) => {
                                const Icon = p.icon;
                                return (
                                    <button
                                        key={p.id}
                                        className="project-card"
                                        data-reveal
                                        data-delay={String((i % 3) + 1)}
                                        onClick={() => setActive(p.id)}
                                    >
                                        <div className="project-top">
                                            <span className="project-icon">
                                                <Icon size={25} />
                                            </span>
                                            <ArrowUpRight size={19} />
                                        </div>
                                        <span className="project-eyebrow">
                                            {p.eyebrow} · {p.type.toUpperCase()}
                                        </span>
                                        <h3>{p.title}</h3>
                                        <p>{p.summary}</p>
                                        <div className="tags">
                                            {p.tags.map((t) => (
                                                <TagBadge key={t} label={t} />
                                            ))}
                                        </div>
                                        <div className="project-impact">
                                            {p.impact}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </section>
                <section
                    id="experience"
                    className="section content-section experience"
                >
                    <div className="section-heading" data-reveal>
                        <span className="kicker">03 / EXPERIENCE</span>
                        <h2>
                            Building through <span>experience.</span>
                        </h2>
                    </div>
                    <div className="timeline">
                        <article className="timeline-item" data-reveal>
                            <span className="timeline-dot" />
                            <div className="timeline-date">
                                Jan 2026 - PRESENT
                            </div>
                            <div>
                                <h3>AI & Data Engineer</h3>
                                <p className="timeline-org">
                                    Johnson & Johnson · Contract
                                </p>
                                <p>
                                    Production agentic AI, ML services, cloud
                                    backend integrations, regulatory automation
                                    and Databricks data platforms.
                                </p>
                                <div className="tags">
                                    {["LangGraph", "Python", "AWS", "Databricks", "Neptune DXP Platform"].map((t) => (
                                        <TagBadge key={t} label={t} />
                                    ))}
                                </div>
                            </div>
                        </article>
                        <article className="timeline-item" data-reveal>
                            <span className="timeline-dot" />
                            <div className="timeline-date">
                                AUG 2024 - DEC 2025
                            </div>
                            <div>
                                <h3>M.S. in Artificial Intelligence Systems</h3>
                                <p className="timeline-org">
                                    University of Florida, Gainesville · GPA 3.9/4.0
                                </p>
                                <p>
                                    Advanced machine learning, deep learning,
                                    computer vision and LLM reprogramming for
                                    time-series forecasting.
                                </p>
                            </div>
                        </article>
                        <article className="timeline-item" data-reveal>
                            <span className="timeline-dot" />
                            <div className="timeline-date">
                                MAR 2023 - AUG 2024
                            </div>
                            <div>
                                <h3>Applied AI/ML Engineer</h3>
                                <p className="timeline-org">Sweet Design Hub</p>
                                <p>
                                    Quantitative forecasting, applied machine
                                    learning, trading analytics and intelligent
                                    enterprise workflows.
                                </p>
                                <div className="tags">
                                    {["Time-Series ML", "SageMaker", "PostgreSQL"].map((t) => (
                                        <TagBadge key={t} label={t} />
                                    ))}
                                </div>
                            </div>
                        </article>
                        <article className="timeline-item" data-reveal>
                            <span className="timeline-dot" />
                            <div className="timeline-date">
                                AUG 2020 - APR 2024
                            </div>
                            <div>
                                <h3>Bachelor of Technology, CSE - AI & ML</h3>
                                <p className="timeline-org">
                                    Gayatri Vidya Parishad College of Engineering (Autonomous) · Grade: 9.19/10
                                </p>
                                <p>
                                    Foundational and advanced computer science with specialized curriculum in artificial intelligence, mathematical algorithms, and machine learning systems.
                                </p>
                                <div className="timeline-subheading">Key Coursework</div>
                                <div className="coursework-grid">
                                    {BACHELOR_COURSES.map((course) => {
                                        const Icon = course.icon;
                                        return (
                                            <span
                                                className="course-chip"
                                                key={course.name}
                                                style={{ "--course-accent": course.color }}
                                            >
                                                <Icon size={12} className="course-chip-icon" style={{ color: course.color }} aria-hidden="true" />
                                                <span>{course.name}</span>
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        </article>
                    </div>
                </section>
                <section id="skills" className="section content-section skills">
                    <div className="section-heading" data-reveal>
                        <span className="kicker">04 / TOOLKIT</span>
                        <h2>
                            Tools of the <span>trade.</span>
                        </h2>
                    </div>
                    <div className="skill-grid">
                        {groups.map((g, i) => (
                            <div className="skill-card" key={g.name} data-reveal data-delay={String(i)}>
                                <span className="skill-index">0{i + 1}</span>
                                <h3>{g.name}</h3>
                                <div className="tags">
                                    {g.items.map((t) => (
                                        <TagBadge key={t} label={t} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                <section
                    id="research"
                    className="section content-section research"
                >
                    <div className="section-heading">
                        <span className="kicker">
                            05 / RESEARCH & EDUCATION
                        </span>
                        <h2>
                            Curiosity meets <span>engineering.</span>
                        </h2>
                    </div>
                    <div className="research-layout">
                        <div className="education-column">
                            <div className="research-feature" data-reveal>
                                <GraduationCap size={28} />
                                <span className="kicker">
                                    UNIVERSITY OF FLORIDA, GAINESVILLE
                                </span>
                                <h3>M.S. in Artificial Intelligence Systems</h3>
                                <p>GPA 3.9/4.0 · December 2025</p>
                                <div className="research-line" />
                                <span className="small-label">CAPSTONE</span>
                                <p>
                                    LLM Reprogramming for Generalizable Time Series
                                    Forecasting
                                </p>
                            </div>
                            <div className="research-feature" data-reveal data-delay="1">
                                <GraduationCap size={28} />
                                <span className="kicker">
                                    GAYATRI VIDYA PARISHAD COLLEGE OF ENGINEERING (AUTONOMOUS)
                                </span>
                                <h3>B.Tech, CSE - AI & ML</h3>
                                <p>Grade: 9.19/10 · Class of 2024</p>
                                <div className="research-line" />
                                <span className="small-label">SPECIALIZATION</span>
                                <p>
                                    Reinforced Learning, Multimodal Alignment, NLU & Knowledge Mining
                                </p>
                            </div>
                        </div>
                        <div className="publication-list" data-reveal data-delay="2">
                            <h3>
                                <BookOpen size={20} /> Publications
                            </h3>
                            <a
                                href="https://ieeexplore.ieee.org/document/10307046"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span>IEEE · 2023</span>
                                <strong>
                                    Fine-Tuned Transformer Models for Question
                                    Answering
                                </strong>
                                <ArrowUpRight size={18} />
                            </a>
                            <a
                                href="https://ijrar.org/viewfull.php?&p_id=IJRAR23C1403"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span>IJRAR · 2023</span>
                                <strong>
                                    Exploring the Best ML Algorithm for
                                    Predicting Employee Attrition
                                </strong>
                                <ArrowUpRight size={18} />
                            </a>
                        </div>
                    </div>
                </section>
                <section id="contact" className="section contact">
                    <div className="contact-glow" />
                    <div className="contact-inner" data-reveal>
                        <span className="kicker">06 / GET IN TOUCH</span>
                        <h2>
                            Let's build something
                            <br />
                            <em>meaningful.</em>
                        </h2>
                        <p>
                            Interested in AI/ML engineering, agentic systems,
                            scalable backend platforms or research collaboration?
                            I'd love to connect.
                        </p>
                        <a className="button primary" href={links.email}>
                            Get in touch <ArrowUpRight size={18} />
                        </a>
                        <div className="contact-links">
                            <a href={links.github} target="_blank" rel="noreferrer">
                                <Github size={20} /> GitHub
                            </a>
                            <a
                                href={links.linkedin}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Linkedin size={20} /> LinkedIn
                            </a>
                            <a href={links.email}>
                                <Mail size={20} /> Email
                            </a>
                        </div>
                    </div>
                </section>
            </main>
            <footer>
                <span>
                    © {new Date().getFullYear()} Gopalakrishna Reddy Manukonda
                </span>
                <a
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("home");
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            scrollToSection("home");
                        }
                    }}
                    style={{ cursor: "pointer" }}
                >
                    Back to top ↑
                </a>
            </footer>
            {selected && (
                <div
                    className="modal-backdrop"
                    role="presentation"
                    onMouseDown={() => setActive(null)}
                >
                    <div
                        className="modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label={selected.title}
                        onMouseDown={(e) => e.stopPropagation()}
                    >
                        <button
                            className="modal-close"
                            onClick={() => setActive(null)}
                            aria-label="Close project details"
                        >
                            <X size={20} />
                        </button>
                        <span className="kicker">
                            {selected.eyebrow} · {selected.type.toUpperCase()}
                        </span>
                        <h2>{selected.title}</h2>
                        <p>{selected.detail}</p>
                        <div className="tags">
                            {selected.tags.map((t) => (
                                <TagBadge key={t} label={t} />
                            ))}
                        </div>
                        <div className="modal-impact">{selected.impact}</div>
                    </div>
                </div>
            )}
        </>
    );
}
createRoot(document.getElementById("root")).render(<App />);
