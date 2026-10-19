"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  ExternalLink,
  Menu,
  Trophy,
  Briefcase,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  QrCode,
  ShoppingBag,
  BookOpen,
  Compass,
  ListChecks,
  Code2,
  Server,
  Smartphone,
  Database,
  Wrench,
  Brain,
  ArrowUp,
  ArrowUpRight,
  Cpu,
  Radio,
  Layers,
  Search,
  BarChart3,
  Wallet,
  Copy,
  Check,
  Orbit,
  Sparkles,
  Users,
  MapPin,
  Calendar,
  Award,
  Zap,
  Play,
  Pause,
} from "lucide-react";
import TiltCard3D from "./components/TiltCard3D";

// Dynamically load Full-Screen 3D Universe & Frameless Hero 3D Planetarium
const SciFiStarfield3D = dynamic(
  () => import("./components/SciFiStarfield3D"),
  { ssr: false }
);
const HoloCore3D = dynamic(() => import("./components/HoloCore3D"), {
  ssr: false,
  loading: () => (
    <div className="h-[430px] flex flex-col items-center justify-center gap-3 text-xs text-zinc-400">
      <Orbit className="animate-spin text-indigo-400" size={30} />
      <span>Loading 3D Planetarium...</span>
    </div>
  ),
});

// Clean, High-Contrast Section Header Designed for Effortless Reading & Scanning
function SectionHeader({ index, badge, title, highlight, subtitle }) {
  return (
    <div className="flex flex-col items-start md:items-center md:text-center mb-12">
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-zinc-300 mb-3.5 backdrop-blur-md">
        {index && (
          <span className="text-amber-300 font-semibold">{index}</span>
        )}
        <span className="w-1 h-1 rounded-full bg-white/30" />
        <span>{badge}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3">
        {title}{" "}
        <span className="bg-gradient-to-r from-white via-indigo-200 to-amber-200 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>
      {subtitle && (
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// 3D Scroll-Reveal Component with perspective rotation & blur-to-clear timing
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
        visible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-5 scale-[0.98]"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const skillIcons = {
  "Frontend Development": Code2,
  "Backend & APIs": Server,
  "Mobile Engineering": Smartphone,
  "Database & Cloud": Database,
  "Desktop & Infrastructure": Wrench,
  "AI, ML & Industrial IoT": Brain,
};

const ROLES = [
  "Full-Stack Web Engineering",
  "Industrial IoT & Telemetry",
  "Cross-Platform Mobile & Desktop",
  "AI & Data Analytics Systems",
];

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [warpActive, setWarpActive] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  // Interactive Experience state
  const [activeExpIndex, setActiveExpIndex] = useState(0);

  // Dedicated Project Carousel state (True Screen Slide Track)
  const [projectCategory, setProjectCategory] = useState("ALL");
  const [activeSlide, setActiveSlide] = useState(0);
  const [trackIndex, setTrackIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const isAnimatingRef = useRef(false);
  const [slidePreviewImg, setSlidePreviewImg] = useState(0);
  const [autoPlayCarousel, setAutoPlayCarousel] = useState(true);
  const [isHoveringCarousel, setIsHoveringCarousel] = useState(false);
  const touchStartX = useRef(null);

  const [copiedEmail, setCopiedEmail] = useState(false);

  const progressBarRef = useRef(null);
  const warpTimeoutRef = useRef(null);

  // Animated role cycling in Hero section
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const openProject = (project) => {
    setSelectedProject(project);
    setGalleryIndex(0);
  };

  const triggerWarpFlight = (duration = 950) => {
    setWarpActive(true);
    if (warpTimeoutRef.current) clearTimeout(warpTimeoutRef.current);
    warpTimeoutRef.current = setTimeout(() => {
      setWarpActive(false);
    }, duration);
  };

  const scrollToSection = (sectionId) => {
    triggerWarpFlight(950);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    setIsTransitioning(false);
    setActiveSlide(0);
    setTrackIndex(1);
    setSlidePreviewImg(0);
    const t = setTimeout(() => setIsTransitioning(true), 60);
    return () => clearTimeout(t);
  }, [projectCategory]);

  useEffect(() => {
    setSlidePreviewImg(0);
  }, [activeSlide]);

  // Keyboard navigation for Project Modal
  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (
        e.key === "ArrowRight" &&
        selectedProject.images &&
        selectedProject.images.length > 1
      ) {
        setGalleryIndex((i) => (i + 1) % selectedProject.images.length);
      } else if (
        e.key === "ArrowLeft" &&
        selectedProject.images &&
        selectedProject.images.length > 1
      ) {
        setGalleryIndex(
          (i) =>
            (i - 1 + selectedProject.images.length) %
            selectedProject.images.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("dwicahyomn@upi.edu");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Lightweight scroll progress & active section tracker
  useEffect(() => {
    let ticking = false;
    const sections = [
      "home",
      "about",
      "experience",
      "projects",
      "skills",
      "contact",
    ];

    const updateScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }

      const shouldShowTop = scrollY > 600;
      setShowBackToTop((prev) =>
        prev !== shouldShowTop ? shouldShowTop : prev
      );

      const scrollPosition = scrollY + 220;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection((prev) => (prev !== section ? section : prev));
            break;
          }
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Concise, Focused Experience Data
  const experiences = [
    {
      planetName: "Kepler-452b",
      planetColor: "from-sky-300 via-blue-600 to-zinc-950",
      ringColor: "border-sky-300/60",
      role: "ICT Officer Intern",
      company: "PT Stargate Pasific Resources",
      type: "Internship · On-site",
      period: "May 2026 – Present",
      location: "Konawe Utara, Sulawesi Tenggara",
      active: true,
      highlights: [
        "Deploy and maintain industrial & laboratory IoT monitoring systems for site operations.",
        "Support hardware, computers, and network infrastructure for 80+ on-site staff.",
        "Manage ICT asset lifecycles, software licensing, and inventory documentation.",
      ],
      skills: [
        "Industrial IoT",
        "Network Infrastructure",
        "IT Support",
        "Asset Management",
      ],
    },
    {
      planetName: "Nova-Prime",
      planetColor: "from-amber-200 via-orange-500 to-zinc-950",
      ringColor: "border-amber-300/60",
      role: "Fullstack Web Developer",
      company: "Coding Camp powered by DBS Foundation",
      type: "Intensive Bootcamp · Remote",
      period: "Feb 2026 – Jul 2026",
      location: "Bandung · Remote",
      active: false,
      badge: "Graduated with Certificate",
      highlights: [
        "Built full-stack web applications using React.js and Express.js.",
        "Designed RESTful APIs and integrated end-to-end client-server data flows.",
        "Collaborated in a 6-person Agile engineering team using Git workflows.",
      ],
      skills: ["React.js", "Express.js", "REST API", "Agile & Git"],
    },
    {
      planetName: "Vega-III",
      planetColor: "from-violet-300 via-indigo-600 to-zinc-950",
      ringColor: "border-violet-300/60",
      role: "Web Developer Intern",
      company: "Four Vision Media",
      type: "Internship",
      period: "May 2023 – Jun 2023",
      location: "Bandung, Jawa Barat",
      active: false,
      highlights: [
        "Developed responsive client web applications using Laravel and Vue.js.",
        "Collaborated with UI/UX and backend teams to deliver client projects on schedule.",
      ],
      skills: ["Laravel", "Vue.js", "PHP", "MySQL"],
    },
  ];

  // All 17 Projects Preserved
  const projects = [
    {
      title: "Arta",
      category: "AI & Data",
      planetGradient: "from-amber-200 via-orange-500 to-zinc-950",
      summary:
        "AI financial platform for MSMEs with 7-day LSTM cash flow forecasting.",
      description:
        "AI-driven financial platform for Indonesian MSMEs featuring digital cash books, real-time dashboards, LSTM-based 7-day cash flow forecasting, and XGBoost + Gemini AI business feasibility scoring across a 4-service microservice ecosystem.",
      tech: ["React", "Node.js", "Supabase", "FastAPI", "LSTM", "XGBoost"],
      images: [
        "/projects/arta/1.png",
        "/projects/arta/2.jpg",
        "/projects/arta/3.jpg",
      ],
      features: [
        "Digital cash book with invoice proof attachments",
        "Real-time financial health dashboard",
        "AI cash flow forecasting (LSTM per business sector) for the next 7 days",
        "Business feasibility scoring via XGBoost + SHAP + Gemini AI narrative",
        "PDF/Excel financial report generation",
        "Multi-tenant team management (Owner/Admin/Staff roles)",
        "Bilingual UI (Indonesian & English)",
        "Secure auth: Email OTP + Google OAuth via Supabase",
      ],
      github: "https://github.com/Cahyyoo/Arta",
      demo: "https://arta-frontend-eight.vercel.app/",
      featured: true,
    },
    {
      title: "SIGMA Analytics",
      category: "Desktop",
      planetGradient: "from-indigo-300 via-indigo-600 to-zinc-950",
      summary:
        "Rust & Tauri 2 self-service BI platform turning Excel into 18+ live widgets.",
      description:
        "Stargate Integrated Dashboard & Management Analytics — self-service BI desktop & web platform powered by a Rust (Axum) backend and Tauri 2 that turns Excel workbooks into 18+ interactive drag-and-drop dashboard widgets without writing SQL.",
      tech: ["Rust", "Tauri 2", "React", "TypeScript", "PostgreSQL"],
      icon: BarChart3,
      features: [
        "Automated Excel (.xlsx) workbook ingestion into typed PostgreSQL tables with live 5-second file-watcher sync",
        "18 interactive widget types including KPI cards, gauges, charts, site maps, and weekly PICA boards",
        "Drag-and-drop grid canvas with smart widget suggestions, one-click auto-layout, and multi-step undo",
        "Calculated formula columns, dynamic slicers/filters, dual-axis scales, and custom series formatting",
        "Department-scoped role-based access control (Superadmin, Department Admin, Viewer)",
        "Native Windows (.exe) desktop build via Tauri 2 with automatic self-updater",
      ],
      github: null,
      demo: "#",
      featured: true,
    },
    {
      title: "Atara Super App",
      category: "Web & Enterprise",
      planetGradient: "from-sky-300 via-blue-600 to-zinc-950",
      summary:
        "Modular enterprise Super App for Lab SLA tracking, 34k+ drilling rows & Face 2FA.",
      description:
        "Enterprise multi-department Super App (Odoo-style module launcher) integrating Laboratory Sample Monitoring, Exploration Drilling Data (34k+ rows), offline-capable Flutter mobile scanning, and 2FA Face Recognition (Python dlib) + TOTP security.",
      tech: [
        "Next.js 16",
        "TypeScript",
        "Prisma",
        "Flutter",
        "Python (dlib)",
        "MySQL",
      ],
      icon: Layers,
      features: [
        "Odoo-style modular Super App launcher with strict department isolation (LAB, EKSPLORASI, SUPER_ADMIN)",
        "Lab Module: bulk QR/barcode generation, multi-stage SLA tracking, and live TV monitoring mode",
        "Exploration Module: high-speed drilling hole management supporting 34,000+ row Excel/CSV imports",
        "Companion Flutter mobile app for field preparators with offline queue synchronization",
        "Multi-factor authentication combining JWT sessions with 128-D Python dlib facial recognition and TOTP",
      ],
      github: null,
      demo: "#",
      featured: true,
    },
    {
      title: "Revela IoT Telemetry",
      category: "IoT & Mobile",
      planetGradient: "from-emerald-300 via-teal-600 to-zinc-950",
      summary:
        "Real-time IoT sensor streaming with ECharts gauges and OLS regression calibration.",
      description:
        "Real-time IoT device monitoring platform where edge firmware streams sensor readings directly into Supabase PostgreSQL, featuring live ECharts telemetry gauges, database-trigger threshold alerts, and on-device OLS linear regression calibration.",
      tech: [
        "Next.js 16",
        "TypeScript",
        "Supabase Postgres",
        "ECharts",
        "Auth.js v5",
        "IoT",
      ],
      icon: Radio,
      features: [
        "Direct firmware-to-Supabase REST ingestion guarded by fine-grained PostgreSQL Row-Level Security (RLS)",
        "Live ECharts telemetry gauges and time-series visualization",
        "Automated threshold alerting fired directly from PostgreSQL database triggers",
        "On-device Ordinary Least Squares (OLS) linear regression calibration inspector",
        "Superadmin access control with per-user device assignment and real-time alert acknowledgment",
      ],
      github: null,
      demo: "#",
      featured: true,
    },
    {
      title: "SITAMS",
      category: "Web & Enterprise",
      planetGradient: "from-violet-300 via-purple-600 to-zinc-950",
      summary:
        "IT asset lifecycle, license tracking, and mobile QR barcode registration.",
      description:
        "End-to-end IT asset lifecycle management platform — hardware/software inventory, license tracking, maintenance scheduling, and QR/barcode field registration via a companion Flutter app.",
      tech: ["Next.js", "TypeScript", "Prisma", "Flutter", "MySQL"],
      images: [
        "/projects/sitams/3.png",
        "/projects/sitams/2.png",
        "/projects/sitams/1.png",
      ],
      features: [
        "Full hardware & software asset lifecycle tracking with auto-generated QR codes",
        "Per-seat software license tracking with expiry monitoring",
        "Asset assignment, return workflow, and maintenance scheduling",
        "Document attachments per asset (upload/preview/download)",
        "Printable Code128 barcode labels bound via companion Flutter mobile app",
      ],
      github: "https://github.com/Cahyyoo/sitams",
      demo: "#",
    },
    {
      title: "CashNode",
      category: "Web & Enterprise",
      planetGradient: "from-amber-200 via-amber-600 to-zinc-950",
      summary:
        "Enterprise project budget control, vendor tracking, and burn-rate analytics.",
      description:
        "Enterprise project cost management system with role-based access control, vendor management, audit trails, and burn-rate forecasting analytics.",
      tech: ["Next.js", "TypeScript", "Prisma", "MySQL", "NextAuth"],
      images: [
        "/projects/cashnode/1.png",
        "/projects/cashnode/2.png",
        "/projects/cashnode/3.png",
      ],
      features: [
        "Role-based access control & department data isolation",
        "Budget revision tracking via addendums instead of overwriting",
        "Mandatory vendor + receipt attachment on every expense with audit log",
        "CSV and PDF report exports per project",
        "Analytics dashboard with threshold alerts (60/85/100%) and daily burn-rate forecasting",
      ],
      github: "https://github.com/Cahyyoo/CashNode",
      demo: "#",
    },
    {
      title: "PICA Dashboard",
      category: "Desktop",
      planetGradient: "from-sky-300 via-indigo-600 to-zinc-950",
      summary:
        "Cross-platform Electron app for production issue tracking and MOM archives.",
      description:
        "Cross-platform Electron desktop app for tracking production issues, PIC assignments, and meeting-minutes archives, backed by a NestJS REST API.",
      tech: ["Electron", "NestJS", "Prisma", "TypeScript"],
      images: [
        "/projects/pica/1.png",
        "/projects/pica/2.png",
        "/projects/pica/3.png",
      ],
      features: [
        "Cross-platform Electron desktop app with auto-update support",
        "Issue tracking with PIC (person-in-charge) & department assignment",
        "Minutes-of-Meeting (MOM) archive module",
        "Bulk import of issues from Excel with configurable batch metadata",
        "NestJS + Prisma REST API backend with JWT auth",
      ],
      github: "https://github.com/Cahyyoo/pica-dashboard",
      demo: "#",
    },
    {
      title: "Stargate Web CMS",
      category: "Web & Enterprise",
      planetGradient: "from-cyan-300 via-blue-700 to-zinc-950",
      summary:
        "Corporate mining portal and custom admin CMS with signed cookie security.",
      description:
        "Custom-built corporate portal and admin CMS for a mining company — manages articles, organizational structure, products, and galleries.",
      tech: ["Next.js", "TypeScript", "Prisma", "MySQL"],
      images: [
        "/projects/stargate/1.png",
        "/projects/stargate/2.png",
        "/projects/stargate/3.png",
      ],
      features: [
        "Public company portal with dynamic pages (PPM, CSR, product catalog, org structure)",
        "Full custom admin CMS for articles, products, and gallery management",
        "Signed HttpOnly cookie session auth (HMAC via Web Crypto API)",
        "Foreign-key-safe deletion guards and route-protecting middleware",
      ],
      github: "https://github.com/Cahyyoo/cms-web-cdre",
      demo: "#",
    },
    {
      title: "Nickel Sample Tracking",
      category: "IoT & Mobile",
      planetGradient: "from-teal-300 via-emerald-600 to-zinc-950",
      summary:
        "Real-time laboratory sample workflow tracker with QR labels and Flutter scanner.",
      description:
        "End-to-end lab sample tracking system — generates printable QR/barcode labels on the web admin, then a Flutter app lets operators scan and update sample stages in real time.",
      tech: ["Next.js", "Flutter", "Prisma", "MySQL"],
      images: [
        "/projects/nikel/2.png",
        "/projects/nikel/3.png",
        "/projects/nikel/1.png",
      ],
      features: [
        "Auto-generated unique sample codes (NKL-YYYY-NNNNN) with printable QR labels",
        "Multi-stage lab workflow (Preparation → Drying → Weighing → XRF/ICP Analysis → Done)",
        "Flutter mobile app for field operators to scan and update stages in real time",
        "Full audit history per sample with timestamps and operator notes",
      ],
      github: null,
      demo: "#",
    },
    {
      title: "Hoax Dataset Pipeline",
      category: "AI & Data",
      planetGradient: "from-rose-300 via-purple-600 to-zinc-950",
      summary:
        "Resilient Python crawler building labeled Indonesian hoax datasets for NLP.",
      description:
        "Automated scraper collecting and structuring thousands of fact-checked articles from Turnbackhoax.id into a labeled dataset for hoax-classification NLP research.",
      tech: ["Python", "BeautifulSoup", "Pandas"],
      images: ["/projects/hoax/1.png", "/projects/hoax/2.png"],
      features: [
        "Automatic pagination crawler across Turnbackhoax.id categories",
        "Checkpoint/resume support to survive connection drops across thousands of articles",
        "Cross-category URL deduplication and purposive sampling filters",
        "Structured dataset separating narrative from fact-check conclusion",
      ],
      github: null,
      demo: "#",
    },
    {
      title: "Personal Finance Tracker",
      category: "IoT & Mobile",
      planetGradient: "from-amber-200 via-orange-600 to-zinc-950",
      summary:
        "Multi-wallet Flutter finance app with automated PostgreSQL trigger balances.",
      description:
        "Cross-platform mobile personal finance & multi-wallet tracker replacing manual spreadsheets with real-time cash flow analytics and automated balance calculation via Supabase PostgreSQL triggers.",
      tech: ["Flutter", "Dart", "Supabase", "Riverpod", "PostgreSQL"],
      icon: Wallet,
      features: [
        "Multi-wallet balance tracking (Cash, SeaBank, DANA) with consolidated net worth view",
        "Automated wallet balance recalculation via PostgreSQL Functions & Triggers",
        "Fast daily transaction logging with monthly and per-wallet filtering",
        "Dark-mode mobile UI with Riverpod state management and Row-Level Security",
      ],
      github: null,
      demo: "#",
    },
    {
      title: "Rasi",
      category: "Web & Enterprise",
      planetGradient: "from-indigo-300 via-blue-600 to-zinc-950",
      summary:
        "Multi-role School Information System for admins, teachers, and students.",
      description:
        "Comprehensive School Information System connecting administrators, teachers, and students for academic records, schedules, and attendance.",
      tech: ["Laravel", "Vue.js", "MySQL"],
      icon: GraduationCap,
      features: [
        "Multi-role portal (admin, teacher, student)",
        "Academic records & grade management",
        "Announcement & scheduling system",
        "Attendance tracking",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Quebyx",
      category: "Web & Enterprise",
      planetGradient: "from-violet-300 via-indigo-700 to-zinc-950",
      summary:
        "Timed online assessment & quiz platform with instant analytics.",
      description:
        "Interactive quiz platform with Multi-Role Access Control for administrators and participants, featuring timed sessions and automated scoring.",
      tech: ["Laravel", "Vue.js", "MySQL"],
      icon: ListChecks,
      features: [
        "Multi-role quiz platform (admin & participant)",
        "Timed quiz sessions with auto-scoring",
        "Result analytics dashboard",
        "Role-based access control",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Sirena",
      category: "AI & Data",
      planetGradient: "from-sky-300 via-cyan-600 to-zinc-950",
      summary:
        "ML-powered academic specialization recommender for engineering students.",
      description:
        "Academic specialization recommendation system for Computer Engineering students powered by machine learning scoring.",
      tech: ["Laravel", "Machine Learning"],
      icon: Compass,
      features: [
        "Specialization recommendation assessment",
        "ML-based recommendation scoring",
        "Student academic history analysis",
        "Result history tracking",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Qreserve",
      category: "Web & Enterprise",
      planetGradient: "from-emerald-300 via-teal-700 to-zinc-950",
      summary:
        "QR code table reservation platform integrated with Midtrans payments.",
      description:
        "Smart Table Reservation System with QR Code check-in and Midtrans Payment Gateway integration.",
      tech: ["Laravel", "MySQL", "QR Code", "Midtrans"],
      icon: QrCode,
      features: [
        "QR code table reservation & check-in",
        "Real-time table availability status",
        "Midtrans payment gateway integration",
        "Admin reservation management dashboard",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Catshop",
      category: "AI & Data",
      planetGradient: "from-amber-200 via-rose-600 to-zinc-950",
      summary:
        "E-commerce storefront featuring an AI customer support chatbot.",
      description:
        "E-Commerce platform with an integrated AI-powered Chatbot assistant for instant customer support and Midtrans checkout.",
      tech: ["PHP", "AI Chatbot", "Midtrans"],
      icon: ShoppingBag,
      features: [
        "AI chatbot for customer support & product inquiries",
        "Product catalog & shopping cart",
        "Midtrans payment integration",
        "Order tracking",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Dyslensia",
      category: "IoT & Mobile",
      planetGradient: "from-purple-300 via-indigo-600 to-zinc-950",
      summary:
        "Accessibility-first Flutter app assisting readers with dyslexia.",
      description:
        "Assistive mobile application designed to improve literacy accessibility for individuals with dyslexia through custom typography and text-to-speech.",
      tech: ["Flutter", "Dart", "Accessibility"],
      icon: BookOpen,
      features: [
        "Text-to-speech reading assistance",
        "Dyslexia-friendly font & layout adjustments",
        "Reading progress tracking",
        "Accessibility-first mobile UI",
      ],
      github: "#",
      demo: "#",
    },
  ];

  const categories = [
    { id: "ALL", label: "All Projects", count: projects.length },
    {
      id: "Web & Enterprise",
      label: "Web & Enterprise",
      count: projects.filter((p) => p.category === "Web & Enterprise").length,
    },
    {
      id: "IoT & Mobile",
      label: "IoT & Mobile",
      count: projects.filter((p) => p.category === "IoT & Mobile").length,
    },
    {
      id: "AI & Data",
      label: "AI & Data",
      count: projects.filter((p) => p.category === "AI & Data").length,
    },
    {
      id: "Desktop",
      label: "Desktop",
      count: projects.filter((p) => p.category === "Desktop").length,
    },
  ];

  const filteredProjects = useMemo(() => {
    if (projectCategory === "ALL") return projects;
    return projects.filter((project) => project.category === projectCategory);
  }, [projectCategory]);

  const totalSlides = filteredProjects.length;
  const safeSlideIndex = totalSlides > 0 ? activeSlide % totalSlides : 0;
  const currentProject = filteredProjects[safeSlideIndex] || projects[0];
  const prevProject =
    filteredProjects[(safeSlideIndex - 1 + totalSlides) % totalSlides];
  const nextProject =
    filteredProjects[(safeSlideIndex + 1) % totalSlides];

  // Infinite sliding screen track: [Clone Last, ...Projects, Clone First]
  const trackProjects = useMemo(() => {
    if (totalSlides <= 1) return filteredProjects;
    return [
      filteredProjects[totalSlides - 1],
      ...filteredProjects,
      filteredProjects[0],
    ];
  }, [filteredProjects, totalSlides]);

  const goNextSlide = () => {
    if (totalSlides <= 1 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setTrackIndex((prev) => {
      const next = prev + 1;
      const targetActive = (next - 1 + totalSlides) % totalSlides;
      setActiveSlide(targetActive);
      return next;
    });
    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 580);
  };

  const goPrevSlide = () => {
    if (totalSlides <= 1 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setTrackIndex((prev) => {
      const next = prev - 1;
      const targetActive = (next - 1 + totalSlides) % totalSlides;
      setActiveSlide(targetActive);
      return next;
    });
    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 580);
  };

  const goToSlide = (idx) => {
    if (totalSlides <= 1 || isAnimatingRef.current) return;
    const target = (idx + totalSlides) % totalSlides;
    if (target === activeSlide) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setActiveSlide(target);
    setTrackIndex(target + 1);
    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 580);
  };

  const handleTrackTransitionEnd = () => {
    isAnimatingRef.current = false;
    if (totalSlides <= 1) return;

    if (trackIndex >= totalSlides + 1) {
      setIsTransitioning(false);
      setTrackIndex(1);
      setTimeout(() => setIsTransitioning(true), 25);
    } else if (trackIndex <= 0) {
      setIsTransitioning(false);
      setTrackIndex(totalSlides);
      setTimeout(() => setIsTransitioning(true), 25);
    }
  };

  // Auto-play is driven by the progress bar's animationend, so it pauses
  // exactly where it stopped while hovering / reading the modal.
  const showAutoProgress = autoPlayCarousel && totalSlides > 1;
  const isProgressPaused = isHoveringCarousel || !!selectedProject;

  // Keyboard arrows navigate the carousel while the Projects section is in view
  useEffect(() => {
    if (activeSection !== "projects" || selectedProject) return;
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") goNextSlide();
      else if (e.key === "ArrowLeft") goPrevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSection, selectedProject, safeSlideIndex, totalSlides]);

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta < -50) goNextSlide();
    else if (delta > 50) goPrevSlide();
    touchStartX.current = null;
  };

  // Side preview cards rendered with a 3D coverflow tilt
  const renderPeekCard = (project, side) => {
    if (!project) return null;
    const PeekIcon = project.icon || Cpu;
    const isLeft = side === "prev";
    return (
      <button
        type="button"
        onClick={isLeft ? goPrevSlide : goNextSlide}
        aria-label={`${isLeft ? "Previous" : "Next"} project: ${project.title}`}
        className={`group hidden xl:block w-60 h-[400px] shrink-0 z-0 rounded-3xl surface-card border border-white/10 hover:border-white/25 overflow-hidden text-left opacity-40 hover:opacity-90 transition-all duration-500 ${
          isLeft ? "-mr-10" : "-ml-10"
        }`}
        style={{
          transform: `perspective(1400px) rotateY(${isLeft ? 24 : -24}deg) scale(0.88)`,
          transformOrigin: isLeft ? "right center" : "left center",
        }}
      >
        <div
          key={`${side}-${projectCategory}-${project.title}`}
          className="flex flex-col h-full transition-opacity duration-300"
        >
          <div className="relative h-40 bg-black overflow-hidden shrink-0">
            {project.images ? (
              <Image
                src={project.images[0]}
                alt=""
                fill
                sizes="240px"
                className="object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${project.planetGradient} shadow-[inset_-8px_-6px_16px_rgba(0,0,0,0.9)] flex items-center justify-center`}
                >
                  <PeekIcon size={22} className="text-white/90" />
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
          </div>
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div>
              <span className="text-[11px] text-amber-200 block mb-1">
                {project.category}
              </span>
              <h4 className="text-base font-bold text-white line-clamp-1">
                {project.title}
              </h4>
              <p className="text-xs text-zinc-400 line-clamp-3 mt-1.5 leading-relaxed">
                {project.summary}
              </p>
            </div>
            <div
              className={`flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 group-hover:text-white transition-colors ${
                isLeft ? "" : "justify-end"
              }`}
            >
              {isLeft && <ChevronLeft size={14} />}
              <span>{isLeft ? "Previous" : "Next"}</span>
              {!isLeft && <ChevronRight size={14} />}
            </div>
          </div>
        </div>
      </button>
    );
  };

  // Render an individual project slide within the true sliding track
  const renderProjectSlide = (project, isCurrent, isTransitioning) => {
    if (!project) return null;
    const SlideIcon = project.icon || Cpu;
    const previewImg = isCurrent ? slidePreviewImg : 0;
    const realIndex =
      filteredProjects.findIndex((p) => p.title === project.title) + 1 || 1;

    const transitionClass = isTransitioning
      ? "transition-all duration-500 [transition-timing-function:cubic-bezier(0.25,1,0.5,1)]"
      : "transition-none";

    return (
      <div
        className={`w-full shrink-0 grid lg:grid-cols-12 min-h-[460px] ${transitionClass} ${
          isCurrent
            ? "scale-100 opacity-100"
            : "scale-[0.91] opacity-35"
        }`}
        style={{ transformOrigin: "center center" }}
      >
        {/* Visual Column */}
        <div className="lg:col-span-6 relative bg-black border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col overflow-hidden">
          {project.images ? (
            <>
              <button
                type="button"
                onClick={() => openProject(project)}
                className="relative flex-1 w-full min-h-[260px] sm:min-h-[320px] cursor-zoom-in group overflow-hidden text-left"
                aria-label={`Open ${project.title} gallery`}
              >
                <div
                  className={`absolute inset-0 ${
                    isTransitioning
                      ? "transition-transform duration-700 [transition-timing-function:cubic-bezier(0.25,1,0.5,1)]"
                      : "transition-none"
                  } ${isCurrent ? "scale-100" : "scale-110"}`}
                >
                  <div className="absolute inset-0 animate-ken-burns">
                    <Image
                      src={
                        project.images[previewImg % project.images.length]
                      }
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/40" />

                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                  {project.category}
                </span>

                {project.images.length > 1 && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-zinc-300 tabular-nums">
                    {previewImg + 1} / {project.images.length}
                  </span>
                )}

                <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-xs text-zinc-200 font-medium flex items-center gap-1.5 translate-y-1 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-white group-hover:text-zinc-950 transition-all duration-300">
                  <span>View Gallery</span>
                  <ArrowUpRight size={13} />
                </span>
              </button>

              {/* Real Thumbnail Strip */}
              {project.images.length > 1 && (
                <div className="flex items-center gap-2 p-3 bg-zinc-950 border-t border-white/10">
                  {project.images.map((img, imgIdx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSlidePreviewImg(imgIdx);
                      }}
                      aria-label={`Show screenshot ${imgIdx + 1}`}
                      aria-current={imgIdx === previewImg}
                      className={`relative w-16 h-10 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        imgIdx === previewImg
                          ? "border-amber-300 opacity-100 scale-105"
                          : "border-transparent opacity-45 hover:opacity-90"
                      }`}
                    >
                      <Image
                        src={img}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={() => openProject(project)}
              className="relative flex-1 min-h-[260px] sm:min-h-[320px] flex flex-col items-center justify-center p-8 cursor-pointer group perspective-1000"
              aria-label={`Open ${project.title} details`}
            >
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-zinc-200">
                {project.category}
              </span>

              {/* Floating 3D planet with orbiting moon */}
              <div
                className={`relative flex items-center justify-center ${
                  isTransitioning
                    ? "transition-all duration-700 [transition-timing-function:cubic-bezier(0.25,1,0.5,1)]"
                    : "transition-none"
                } ${
                  isCurrent
                    ? "scale-100 opacity-100 animate-float-slow"
                    : "scale-75 opacity-50"
                }`}
              >
                <div className="pointer-events-none absolute w-44 h-44 rounded-full border border-white/10 animate-orbit-3d flex items-center justify-start">
                  <span className="w-2.5 h-2.5 -ml-1 rounded-full bg-amber-200 shadow-[0_0_12px_#fde68a]" />
                </div>
                <div className="pointer-events-none absolute w-56 h-56 rounded-full border border-dashed border-white/[0.07] animate-orbit-3d-reverse" />
                <div
                  className={`w-24 h-24 rounded-full bg-gradient-to-br ${
                    project.planetGradient ||
                    "from-indigo-300 via-indigo-600 to-zinc-950"
                  } shadow-[inset_-12px_-10px_24px_rgba(0,0,0,0.92)] flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}
                >
                  <SlideIcon
                    size={32}
                    strokeWidth={1.6}
                    className="text-white drop-shadow"
                  />
                </div>
              </div>

              <span className="absolute bottom-5 text-xs text-zinc-400 group-hover:text-white transition-colors flex items-center gap-1">
                <span>Internal system · view architecture</span>
                <ArrowUpRight size={13} />
              </span>
            </button>
          )}
        </div>

        {/* Details Column */}
        <div
          className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between ${transitionClass} ${
            isCurrent
              ? "translate-y-0 opacity-100 scale-100"
              : "translate-y-2 opacity-40 scale-[0.98]"
          }`}
          style={{ transformOrigin: "left center" }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 text-xs mb-3">
              <span className="font-semibold text-amber-200 tabular-nums">
                Project {String(realIndex).padStart(2, "0")}
              </span>
              {project.featured && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-300/30 text-amber-200 text-[11px] font-medium">
                  Featured
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight">
              {project.title}
            </h3>

            <p className="text-zinc-300 text-sm leading-relaxed mb-6">
              {project.summary}
            </p>

            {project.features && (
              <ul className="space-y-2.5 mb-6">
                {project.features.slice(0, 3).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-amber-200 mt-0.5 shrink-0"
                    />
                    <span className="line-clamp-2">{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <div className="flex flex-wrap gap-1.5 pb-5 mb-5 border-b border-white/10">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openProject(project)}
                className="group px-4 py-2.5 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <span>Case Details</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>

              {project.github && project.github !== "#" && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white transition-all flex items-center gap-1.5"
                >
                  <Github size={14} />
                  <span>Source</span>
                </a>
              )}

              {project.demo && project.demo !== "#" && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-xl bg-amber-300/15 hover:bg-amber-300/25 border border-amber-300/30 text-xs font-medium text-amber-200 transition-all flex items-center gap-1.5"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const skills = [
    {
      category: "Frontend Development",
      planetColor: "from-sky-300 to-indigo-700",
      items: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Vue.js",
        "ECharts",
      ],
    },
    {
      category: "Backend & APIs",
      planetColor: "from-amber-200 to-orange-600",
      items: [
        "Node.js",
        "Express.js",
        "NestJS",
        "Rust (Axum)",
        "FastAPI",
        "Laravel",
      ],
    },
    {
      category: "Mobile Engineering",
      planetColor: "from-emerald-300 to-teal-700",
      items: ["Flutter", "Dart", "Riverpod", "Offline-First Sync"],
    },
    {
      category: "Database & Cloud",
      planetColor: "from-violet-300 to-purple-700",
      items: [
        "PostgreSQL",
        "MySQL",
        "Prisma ORM",
        "Supabase",
        "Firebase",
        "Row-Level Security",
      ],
    },
    {
      category: "Desktop & Infrastructure",
      planetColor: "from-indigo-300 to-blue-800",
      items: [
        "Tauri 2",
        "Electron",
        "Git & GitHub",
        "Postman",
        "IT & Network Infra",
      ],
    },
    {
      category: "AI, ML & Industrial IoT",
      planetColor: "from-amber-300 to-rose-700",
      items: [
        "Industrial IoT",
        "LSTM Forecasting",
        "XGBoost",
        "Gemini AI",
        "Python (dlib)",
      ],
    },
  ];

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  const activeExp = experiences[activeExpIndex] || experiences[0];
  const ActiveProjectIcon = currentProject?.icon || Cpu;

  return (
    <div className="relative min-h-screen bg-black text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-100">
      {/* Full-Viewport Scroll-Reactive 3D Three.js Universe */}
      <SciFiStarfield3D enabled={true} warpActive={warpActive} />

      {/* Top Subtle Scroll Progress Line */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[70] bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-indigo-400 via-amber-200 to-sky-300 shadow-[0_0_12px_rgba(255,255,255,0.6)]"
          style={{ width: "0%" }}
        />
      </div>

      {/* Floating Warp Boost Pill (Bottom Left) */}
      <div className="hidden lg:flex fixed bottom-6 left-6 z-40">
        <button
          type="button"
          onClick={() => triggerWarpFlight(1600)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border backdrop-blur-xl text-xs font-medium transition-all duration-300 ${
            warpActive
              ? "bg-white text-zinc-950 border-white shadow-[0_0_30px_rgba(255,255,255,0.5)] scale-105"
              : "bg-zinc-950/90 border-white/10 text-zinc-300 hover:text-white hover:border-white/25"
          }`}
        >
          <Zap
            size={14}
            className={warpActive ? "text-amber-500" : "text-amber-300"}
          />
          <span>{warpActive ? "Flying Through Space..." : "Warp Flight 3D"}</span>
        </button>
      </div>

      {/* Clean, Aligned Navigation Bar (Unified max-w-6xl container) */}
      <header className="fixed top-4 inset-x-0 z-50 px-6">
        <nav className="max-w-6xl mx-auto rounded-2xl bg-zinc-950/85 backdrop-blur-2xl border border-white/10 px-5 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.95)]">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white text-zinc-950 font-bold text-xs shadow-sm group-hover:scale-105 transition-transform duration-300">
                DC
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-tight text-white leading-none">
                  Dwi Cahyo Mulyo Nugroho
                </span>
                <span className="text-[11px] text-zinc-400 mt-1 leading-none">
                  Software &amp; IoT Engineer
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-white text-zinc-950 shadow-sm"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Right Action */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollToSection("contact")}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-all duration-300"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={13} />
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-zinc-300 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10"
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown */}
          {isMenuOpen && (
            <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1 animate-fade-in">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left text-xs font-medium px-3.5 py-2.5 rounded-xl flex items-center justify-between transition-colors ${
                    activeSection === item.id
                      ? "bg-white text-zinc-950 font-semibold"
                      : "text-zinc-300 hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} />
                </button>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* =====================================================================
          SECTION 01 // HERO — CLEAR VALUE PROPOSITION + 3D PLANETARIUM
      ===================================================================== */}
      <section
        id="home"
        className="relative z-10 min-h-screen flex items-center px-6 pt-28 pb-16"
      >
        <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left (7 cols): Reader-Focused Introduction & Clear Hierarchy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Current Status Badge */}
            <div className="mb-6 animate-fade-in inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-950/90 border border-white/15 text-zinc-200 text-xs backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>ICT Officer Intern · PT Stargate Pasific Resources</span>
            </div>

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-amber-200/90 mb-3 animate-slide-up">
              Dwi Cahyo Mulyo Nugroho
            </p>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white mb-5 leading-[1.1] animate-slide-up">
              Full-Stack, Mobile &amp;{" "}
              <span className="block bg-gradient-to-r from-white via-indigo-200 to-amber-200 bg-clip-text text-transparent">
                Industrial IoT Engineer.
              </span>
            </h1>

            {/* Animated Specialization Line */}
            <div className="min-h-[2rem] mb-5 flex flex-wrap items-center justify-center lg:justify-start gap-2 animate-slide-up-delay-1">
              <span className="text-sm sm:text-base text-zinc-400">
                Focused on
              </span>
              <span
                key={roleIndex}
                className="animate-role-morph inline-flex items-center px-3 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-sm sm:text-base font-semibold text-amber-200"
              >
                {ROLES[roleIndex]}
              </span>
            </div>

            <p className="text-zinc-300 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed text-sm sm:text-base animate-slide-up-delay-2">
              Computer Engineering student at{" "}
              <span className="text-white font-medium">
                Universitas Pendidikan Indonesia (GPA 3.87/4.00)
              </span>{" "}
              building reliable enterprise web platforms, cross-platform Flutter
              &amp; Rust/Tauri apps, and real-time sensor telemetry systems.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 justify-center lg:justify-start mb-8 animate-slide-up-delay-3">
              <button
                onClick={() => scrollToSection("projects")}
                className="group px-6 py-3.5 rounded-2xl bg-white text-zinc-950 font-semibold text-sm transition-all duration-300 hover:bg-zinc-200 flex items-center gap-2"
              >
                <span>Browse Project Carousel ({projects.length})</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
              <button
                onClick={() => scrollToSection("experience")}
                className="px-6 py-3.5 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-white/15 text-white font-medium text-sm transition-all duration-300 flex items-center gap-2"
              >
                <Briefcase size={15} className="text-amber-200" />
                <span>View Experience</span>
              </button>
            </div>

            {/* Quick Social & Contact Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-6 border-t border-white/10 text-xs text-zinc-400 animate-slide-up-delay-3">
              <a
                href="https://github.com/Cahyyoo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Github size={15} className="text-zinc-300" />
                <span>github.com/Cahyyoo</span>
              </a>
              <a
                href="https://linkedin.com/in/dwicahyomn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Linkedin size={15} className="text-zinc-300" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail size={15} className="text-amber-200" />
                <span>dwicahyomn@upi.edu</span>
                {copiedEmail && (
                  <span className="text-emerald-400 font-semibold">
                    (Copied!)
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Right (5 cols): Interactive 3D Planetarium */}
          <div className="lg:col-span-5 animate-slide-up-delay-2">
            <HoloCore3D />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 // ABOUT, EDUCATION & HONORS — STRUCTURED BENTO GRID
      ===================================================================== */}
      <section
        id="about"
        className="relative z-10 py-24 px-6 border-t border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeader
              index="01"
              badge="About & Credentials"
              title="Engineering Background &"
              highlight="Academic Honors"
              subtitle="A concise overview of my education, industry focus, and national engineering awards."
            />
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left (7 cols): Bio & Key Numbers */}
            <Reveal delay={60} className="lg:col-span-7">
              <TiltCard3D maxTilt={5} className="h-full">
                <div className="h-full rounded-3xl border border-white/10 bg-zinc-950/90 backdrop-blur-2xl p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-200 mb-3">
                      Profile Summary
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-snug">
                      Bridging field hardware, enterprise databases, and modern
                      user interfaces.
                    </h3>
                    <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
                      <p>
                        I am a{" "}
                        <span className="text-white font-medium">
                          Computer Engineering student at Universitas Pendidikan
                          Indonesia (UPI)
                        </span>{" "}
                        focused on designing end-to-end software—from embedded
                        IoT telemetry and Rust/Tauri desktop engines to
                        cloud-native Next.js and Flutter applications.
                      </p>
                      <p>
                        Currently serving on-site as an{" "}
                        <span className="text-white font-medium">
                          ICT Officer Intern at PT Stargate Pasific Resources
                        </span>{" "}
                        and graduated as a{" "}
                        <span className="text-indigo-200 font-medium">
                          Fullstack Web Developer from Coding Camp powered by
                          DBS Foundation
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  {/* Clean 4-Metric Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-7 mt-7 border-t border-white/10">
                    {[
                      { value: "3.87", label: "GPA / 4.00" },
                      { value: `${projects.length}`, label: "Projects Built" },
                      { value: "3", label: "Industry Roles" },
                      { value: "2×", label: "National Awards" },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <div className="text-2xl sm:text-3xl font-bold text-white">
                          {stat.value}
                        </div>
                        <div className="text-xs text-zinc-400 mt-1">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard3D>
            </Reveal>

            {/* Right (5 cols): Education + National Awards Stacked */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal delay={120} className="flex-1">
                <TiltCard3D maxTilt={6} className="h-full">
                  <div className="h-full rounded-3xl border border-white/10 bg-zinc-950/90 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-amber-400/10 border border-amber-300/25 flex items-center justify-center text-amber-200 shrink-0">
                        <GraduationCap size={20} />
                      </div>
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300">
                        2023 – Present
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        Universitas Pendidikan Indonesia
                      </h3>
                      <p className="text-sm text-indigo-200 font-medium mt-0.5">
                        B.Eng. in Computer Engineering · GPA 3.87 / 4.00
                      </p>
                      <p className="text-xs text-zinc-400 mt-3 pt-3 border-t border-white/10 flex items-center gap-2">
                        <Users size={14} className="text-amber-200 shrink-0" />
                        <span>
                          Head of Community Service — BEM UPI Cibiru (2025–2026)
                        </span>
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </Reveal>

              <Reveal delay={180} className="flex-1">
                <TiltCard3D maxTilt={6} className="h-full">
                  <div className="h-full rounded-3xl border border-white/10 bg-zinc-950/90 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-indigo-400/10 border border-indigo-300/25 flex items-center justify-center text-indigo-200 shrink-0">
                        <Trophy size={20} />
                      </div>
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-amber-400/10 border border-amber-300/25 text-amber-200">
                        2025 National Honors
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm font-semibold text-white">
                          2nd Place — National IoT Competition
                        </div>
                        <div className="text-xs text-zinc-400">
                          ITECHNO CUP 2025 · Politeknik Negeri Jakarta
                        </div>
                      </div>
                      <div className="pt-2.5 border-t border-white/10">
                        <div className="text-sm font-semibold text-white">
                          2nd Place — Smart Device Innovation
                        </div>
                        <div className="text-xs text-zinc-400">
                          Karya Inovasi Mekatronika Nasional 2025
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 // EXPERIENCE — CLEAN MASTER-DETAIL TIMELINE
      ===================================================================== */}
      <section
        id="experience"
        className="relative z-10 py-24 px-6 border-t border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeader
              index="02"
              badge="Career Journey"
              title="Professional"
              highlight="Experience"
              subtitle="Select a role on the left to inspect responsibilities, impact, and technologies used."
            />
          </Reveal>

          <Reveal delay={80}>
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left (5 cols): Clean Role Switcher List */}
              <div className="lg:col-span-5 flex flex-col gap-3.5">
                {experiences.map((exp, idx) => {
                  const isSelected = idx === activeExpIndex;
                  return (
                    <button
                      key={exp.company}
                      type="button"
                      onClick={() => setActiveExpIndex(idx)}
                      className={`w-full text-left p-5 rounded-3xl border transition-all duration-300 flex items-start gap-4 ${
                        isSelected
                          ? "bg-zinc-900/95 border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
                          : "bg-zinc-950/80 border-white/10 hover:border-white/20 opacity-75 hover:opacity-100"
                      }`}
                    >
                      {/* Planet Indicator */}
                      <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/10 shrink-0 mt-0.5">
                        <span
                          className={`w-5 h-5 rounded-full bg-gradient-to-br ${exp.planetColor}`}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-medium text-amber-200">
                            {exp.period}
                          </span>
                          {exp.active && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-medium">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-white truncate">
                          {exp.role}
                        </h3>
                        <p className="text-xs text-zinc-400 truncate mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                    </button>
                  );
                })}

                <div className="p-4 rounded-2xl bg-zinc-950/60 border border-white/10 backdrop-blur-xl flex items-center gap-3 text-xs text-zinc-400">
                  <div className="w-8 h-8 rounded-xl bg-amber-300/10 border border-amber-300/20 flex items-center justify-center text-amber-200 shrink-0">
                    <Sparkles size={14} />
                  </div>
                  <span>
                    3 engineering roles across Enterprise ICT, Full-Stack &amp; Web.
                  </span>
                </div>
              </div>

              {/* Right (7 cols): Detailed Experience Panel */}
              <div className="lg:col-span-7">
                <TiltCard3D maxTilt={5}>
                  <div
                    key={activeExpIndex}
                    className="animate-content-switch rounded-3xl border border-white/10 bg-zinc-950/90 backdrop-blur-2xl p-7 sm:p-9 flex flex-col"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        {activeExp.active && (
                          <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-medium">
                            ● Active Role
                          </span>
                        )}
                        {activeExp.badge && (
                          <span className="text-xs px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200 flex items-center gap-1.5">
                            <Award size={12} /> {activeExp.badge}
                          </span>
                        )}
                        <span className="text-xs px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300">
                          {activeExp.type}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                        {activeExp.role}
                      </h3>
                      <p className="text-indigo-200 font-medium text-base mb-5">
                        {activeExp.company}
                      </p>

                      <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400 pb-5 mb-6 border-b border-white/10">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-amber-200" />
                          {activeExp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-amber-200" />
                          {activeExp.location}
                        </span>
                      </div>

                      {/* Key Responsibilities & Impact */}
                      <ul className="space-y-3.5 mb-7">
                        {activeExp.highlights.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm sm:text-base text-zinc-200 leading-relaxed"
                          >
                            <CheckCircle2
                              size={17}
                              className="text-amber-200 mt-1 shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills Used */}
                    <div className="pt-5 border-t border-white/10">
                      <div className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2.5">
                        Core Technologies &amp; Scope
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeExp.skills.map((sk, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-xs px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-zinc-200"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 // PROJECTS — ANIMATED 3D COVERFLOW CAROUSEL
      ===================================================================== */}
      <section
        id="projects"
        className="relative z-10 py-24 px-6 border-t border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeader
              index="03"
              badge={`${projects.length} Featured Systems`}
              title="Selected"
              highlight="Projects"
              subtitle="One project at a time, so you can actually read it. Swipe, use ← → keys, or click the side previews."
            />
          </Reveal>

          {/* Toolbar: Category Tabs + Playback & Navigation */}
          <Reveal delay={60}>
            <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="w-full md:w-auto overflow-x-auto">
                <div
                  className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-zinc-950/90 border border-white/10"
                  role="tablist"
                  aria-label="Filter projects by category"
                >
                  {categories.map((cat) => {
                    const active = projectCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setProjectCategory(cat.id)}
                        className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                          active
                            ? "bg-white text-zinc-950 font-semibold shadow-sm"
                            : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        <span>{cat.label}</span>
                        <span
                          className={`px-1.5 rounded-full text-[10px] tabular-nums ${
                            active
                              ? "bg-zinc-950/15 text-zinc-950"
                              : "bg-white/10 text-zinc-400"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setAutoPlayCarousel((v) => !v)}
                  aria-pressed={autoPlayCarousel}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all duration-300 ${
                    autoPlayCarousel
                      ? "bg-amber-300/15 border-amber-300/40 text-amber-200"
                      : "bg-zinc-950 border-white/10 text-zinc-400 hover:text-white"
                  }`}
                >
                  {autoPlayCarousel ? <Pause size={13} /> : <Play size={13} />}
                  <span>{autoPlayCarousel ? "Autoplay" : "Play"}</span>
                </button>

                <div className="flex items-center gap-1 bg-zinc-950 border border-white/10 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={goPrevSlide}
                    className="group p-2 rounded-lg hover:bg-white hover:text-zinc-950 text-zinc-200 transition-colors"
                    aria-label="Previous project"
                  >
                    <ChevronLeft
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-x-0.5"
                    />
                  </button>
                  <span className="text-xs font-semibold text-white px-2 tabular-nums min-w-[4.5rem] text-center">
                    <span key={safeSlideIndex} className="inline-block animate-role-morph">
                      {String(safeSlideIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="text-zinc-500">
                      {" "}
                      / {String(totalSlides).padStart(2, "0")}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={goNextSlide}
                    className="group p-2 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 transition-colors"
                    aria-label="Next project"
                  >
                    <ChevronRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3D COVERFLOW STAGE */}
          {currentProject && (
            <div
              className="relative flex items-center justify-center perspective-2000"
              onMouseEnter={() => setIsHoveringCarousel(true)}
              onMouseLeave={() => setIsHoveringCarousel(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              role="region"
              aria-roledescription="carousel"
              aria-label="Project carousel"
            >
              {totalSlides > 1 && renderPeekCard(prevProject, "prev")}

              {/* ACTIVE SLIDE CONTAINER */}
              <div className="relative z-10 w-full max-w-4xl">
                {/* Persistent Floating Navigation Arrows (Desktop & Touch) */}
                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrevSlide}
                      aria-label="Previous project"
                      className="absolute -left-3 sm:-left-5 lg:-left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-950/90 hover:bg-white text-zinc-300 hover:text-zinc-950 border border-white/20 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex items-center justify-center transition-all duration-300 active:scale-90 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                      <ChevronLeft
                        size={20}
                        className="transition-transform duration-200 group-hover:-translate-x-0.5"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={goNextSlide}
                      aria-label="Next project"
                      className="absolute -right-3 sm:-right-5 lg:-right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-950/90 hover:bg-white text-zinc-300 hover:text-zinc-950 border border-white/20 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex items-center justify-center transition-all duration-300 active:scale-90 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                      <ChevronRight
                        size={20}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </button>
                  </>
                )}

                {/* True Sliding Screen Viewport ("Geser Layar") */}
                <div className="w-full rounded-3xl surface-card border border-white/15 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)]">
                  <div
                    className="flex will-change-transform"
                    style={{
                      transform: `translateX(-${totalSlides > 1 ? trackIndex * 100 : 0}%)`,
                      transition: isTransitioning
                        ? "transform 0.52s cubic-bezier(0.25, 1, 0.5, 1)"
                        : "none",
                    }}
                    onTransitionEnd={handleTrackTransitionEnd}
                  >
                    {trackProjects.map((project, itemIdx) => {
                      const isCurrent =
                        (totalSlides > 1 ? trackIndex : 0) === itemIdx;
                      return (
                        <div
                          key={`${project.title}-${itemIdx}`}
                          className="w-full shrink-0"
                          style={{ width: "100%" }}
                        >
                          {renderProjectSlide(project, isCurrent, isTransitioning)}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

            {totalSlides > 1 && renderPeekCard(nextProject, "next")}
            </div>
          )}

          {/* Timeline: Autoplay Progress + Dots */}
          <div className="mt-10 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
              <span className="text-xs tabular-nums font-semibold text-white w-6">
                {String(safeSlideIndex + 1).padStart(2, "0")}
              </span>
              <div className="relative flex-1 h-[3px] rounded-full bg-white/10 overflow-hidden">
                {showAutoProgress ? (
                  <div
                    key={`progress-${projectCategory}-${safeSlideIndex}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-200 to-white animate-carousel-progress"
                    style={{
                      animationPlayState: isProgressPaused ? "paused" : "running",
                    }}
                    onAnimationEnd={goNextSlide}
                  />
                ) : (
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-white/60 transition-[width] duration-500 ease-out"
                    style={{
                      width: `${((safeSlideIndex + 1) / Math.max(totalSlides, 1)) * 100}%`,
                    }}
                  />
                )}
              </div>
              <span className="text-xs tabular-nums text-zinc-500 w-6 text-right">
                {String(totalSlides).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {filteredProjects.map((proj, idx) => {
                const isActive = idx === safeSlideIndex;
                return (
                  <button
                    key={proj.title}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    title={proj.title}
                    aria-label={`Go to project ${idx + 1}: ${proj.title}`}
                    aria-current={isActive}
                    className={`h-2 rounded-full transition-all duration-500 ease-out ${
                      isActive
                        ? "w-8 bg-white"
                        : "w-2 bg-white/20 hover:bg-white/50 hover:scale-125"
                    }`}
                  />
                );
              })}
            </div>

            <p className="mt-4 text-center text-[11px] text-zinc-500">
              {showAutoProgress && isProgressPaused
                ? "Paused while you read · move the cursor away to resume"
                : "Hover to pause · ← → keys · swipe on mobile"}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PROJECT DETAIL MODAL (3D PERSPECTIVE ENTRANCE)
      ===================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="animate-modal-in w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-zinc-950 border border-white/15 rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-30 bg-zinc-950/95 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-full bg-gradient-to-br ${
                    selectedProject.planetGradient ||
                    "from-indigo-300 to-zinc-900"
                  }`}
                />
                <div>
                  <span className="text-xs text-amber-200 font-medium block">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {selectedProject.images && (
              <div>
                <div className="relative h-64 sm:h-72 bg-black">
                  <Image
                    src={selectedProject.images[galleryIndex]}
                    alt={`${selectedProject.title} preview ${galleryIndex + 1}`}
                    fill
                    className="object-contain"
                  />
                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setGalleryIndex(
                            (i) =>
                              (i - 1 + selectedProject.images.length) %
                              selectedProject.images.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/70 hover:bg-white hover:text-zinc-950 rounded-full text-white transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        onClick={() =>
                          setGalleryIndex(
                            (i) => (i + 1) % selectedProject.images.length
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/70 hover:bg-white hover:text-zinc-950 rounded-full text-white transition-colors"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </div>
                {selectedProject.images.length > 1 && (
                  <div className="flex gap-2 px-6 py-3 bg-black border-b border-white/10 overflow-x-auto">
                    {selectedProject.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryIndex(i)}
                        className={`relative w-16 h-10 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                          i === galleryIndex
                            ? "border-amber-300 scale-105"
                            : "border-transparent opacity-50 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${selectedProject.title} thumb ${i + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Overview
                </h4>
                <p className="text-zinc-200 leading-relaxed text-sm sm:text-base">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.features?.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-amber-200 mt-0.5 flex-shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1.5 bg-white/[0.05] border border-white/10 text-zinc-200 rounded-xl"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {selectedProject.github && selectedProject.github !== "#" && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 rounded-xl text-xs font-medium text-white transition-all"
                  >
                    <Github size={15} /> Source Code
                  </a>
                )}
                {selectedProject.demo && selectedProject.demo !== "#" && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-zinc-200 rounded-xl text-xs font-semibold text-zinc-950 transition-all"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          SECTION 05 // SKILLS — CLEAN 3-COLUMN TECHNICAL GRID
      ===================================================================== */}
      <section
        id="skills"
        className="relative z-10 py-24 px-6 border-t border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeader
              index="04"
              badge="Technical Stack"
              title="Skills &"
              highlight="Technologies"
              subtitle="Languages, frameworks, databases, and tools I use to deliver production software."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((skillGroup, index) => {
              const Icon = skillIcons[skillGroup.category] || Code2;
              return (
                <Reveal key={skillGroup.category} delay={index * 70}>
                  <TiltCard3D className="h-full" maxTilt={6}>
                    <div className="h-full bg-zinc-950/90 hover:bg-zinc-900/90 p-6 sm:p-7 rounded-3xl border border-white/10 backdrop-blur-2xl flex flex-col transition-all duration-300">
                      <div className="flex items-center gap-3.5 mb-5">
                        <span
                          className={`flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br ${skillGroup.planetColor} text-white shadow-sm`}
                        >
                          <Icon size={18} />
                        </span>
                        <h3 className="text-base sm:text-lg text-white font-bold">
                          {skillGroup.category}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-auto">
                        {skillGroup.items.map((skill, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 bg-white/[0.04] hover:bg-white hover:text-zinc-950 border border-white/[0.08] text-zinc-200 text-xs font-medium rounded-xl transition-all duration-200 cursor-default"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 // CONTACT — CLEAN SPLIT CALL-TO-ACTION
      ===================================================================== */}
      <section
        id="contact"
        className="relative z-10 py-24 px-6 border-t border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-zinc-950/90 backdrop-blur-2xl p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
              {/* Left (7 cols) */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-amber-200 mb-4">
                  <Sparkles size={12} />
                  <span>05 · Get In Touch</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                  Let&apos;s Build Something Together.
                </h2>
                <p className="text-zinc-400 text-sm sm:text-base mb-6 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Open for full-stack software engineering, mobile app
                  development, industrial IoT, and AI/data collaborations.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <a
                    href="mailto:dwicahyomn@upi.edu"
                    className="px-6 py-3 rounded-2xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-xs sm:text-sm transition-all flex items-center gap-2"
                  >
                    <Mail size={15} />
                    <span>Send an Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs sm:text-sm text-zinc-200 transition-all"
                  >
                    <span>dwicahyomn@upi.edu</span>
                    {copiedEmail ? (
                      <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                        <Check size={14} /> Copied
                      </span>
                    ) : (
                      <Copy size={14} className="text-zinc-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Right (5 cols): Direct Contact Channels */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {[
                  {
                    href: "mailto:dwicahyomn@upi.edu",
                    icon: Mail,
                    label: "Email",
                    sub: "dwicahyomn@upi.edu",
                  },
                  {
                    href: "https://github.com/Cahyyoo",
                    icon: Github,
                    label: "GitHub",
                    sub: "github.com/Cahyyoo",
                  },
                  {
                    href: "https://linkedin.com/in/dwi-cahyo-mulyo-nugroho/",
                    icon: Linkedin,
                    label: "LinkedIn",
                    sub: "Dwi Cahyo Mulyo Nugroho",
                  },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 bg-black/60 hover:bg-white/[0.06] border border-white/10 rounded-2xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-xl bg-white/[0.06] text-amber-200 group-hover:bg-white group-hover:text-zinc-950 transition-colors">
                        <c.icon size={18} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {c.label}
                        </div>
                        <div className="text-xs text-zinc-400">{c.sub}</div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clean Pitch-Black Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-white/[0.08] bg-black/95 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-400 text-xs">
          <p>© 2026 Dwi Cahyo Mulyo Nugroho. All rights reserved.</p>
          <button
            onClick={() => scrollToSection("home")}
            className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <button
        onClick={() => scrollToSection("home")}
        className={`fixed bottom-6 right-6 z-40 p-3 rounded-2xl bg-white text-zinc-950 shadow-lg transition-all duration-300 hover:scale-110 ${
          showBackToTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
