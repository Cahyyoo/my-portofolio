"use client";

import { useState, useEffect } from "react";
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
} from "lucide-react";

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Smooth scroll handler
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      title: "Qreserve",
      description:
        "Smart Table Reservation System with QR Code scanning and Midtrans Payment Gateway integration",
      tech: ["Laravel", "MySQL", "QR Code", "Midtrans"],
      image: "/project-qreserve.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Catshop",
      description:
        "E-Commerce platform with AI-powered Chatbot assistant for customer support",
      tech: ["PHP", "AI Chatbot", "Midtrans"],
      image: "/project-catshop.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Dyslensia",
      description:
        "Assistive mobile app improving literacy accessibility for individuals with dyslexia",
      tech: ["Flutter", "Dart", "Accessibility"],
      image: "/project-dyslensia.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Rasi",
      description:
        "Comprehensive School Information System connecting administrators, teachers, and students",
      tech: ["Laravel", "Vue.js", "MySQL"],
      image: "/project-rasi.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Sirena",
      description:
        "Academic specialization recommendation system for Computer Engineering students",
      tech: ["Laravel", "Machine Learning"],
      image: "/project-sirena.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Quebyx",
      description:
        "Interactive quiz platform with Multi-Role Access Control for admins and participants",
      tech: ["Laravel", "Vue.js", "MySQL"],
      image: "/project-quebyx.jpg",
      github: "#",
      demo: "#",
    },
  ];

  const skills = [
    {
      category: "Frontend",
      items: ["Next.js", "Vue.js", "JavaScript", "Tailwind CSS", "Bootstrap"],
    },
    {
      category: "Backend",
      items: ["Laravel", "PHP", "Node.js", "RESTful API"],
    },
    { category: "Mobile", items: ["Flutter", "Dart"] },
    { category: "Database", items: ["MySQL", "Firebase"] },
    { category: "Tools", items: ["Git", "GitHub", "Postman"] },
    { category: "AI/ML", items: ["Machine Learning", "AI Integration"] },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-gray-950/95 backdrop-blur-sm border-b border-gray-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-xl font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              My Portofolio
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {["Home", "About", "Projects", "Skills", "Contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                      activeSection === item.toLowerCase()
                        ? "text-cyan-400"
                        : "text-gray-300"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-300 hover:text-cyan-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              {["Home", "About", "Projects", "Skills", "Contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-left text-sm font-medium transition-colors hover:text-cyan-400 ${
                      activeSection === item.toLowerCase()
                        ? "text-cyan-400"
                        : "text-gray-300"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 pt-20"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 animate-fade-in">
            <span className="text-cyan-400 text-lg font-medium">Hi, I'm</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            Dwi Cahyo Mulyo <span className="text-cyan-400">Nugroho</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-4 animate-slide-up-delay-1">
            Full-Stack Developer & IoT Enthusiast
          </p>
          <p className="text-gray-500 max-w-2xl mx-auto mb-8 animate-slide-up-delay-2">
            Computer Engineering student passionate about building innovative
            solutions with modern technologies. Specializing in IoT, AI, and
            full-stack development.
          </p>
          <div className="flex gap-4 justify-center animate-slide-up-delay-3">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-all transform hover:scale-105"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 rounded-lg font-medium transition-all"
            >
              Contact Me
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-400 leading-relaxed">
                I'm a 5th-semester Computer Engineering student at Universitas
                Pendidikan Indonesia (UPI) Cibiru Campus with a GPA of
                3.87/4.00. My passion lies in creating innovative technological
                solutions that bridge the gap between software and hardware.
              </p>
              <p className="text-gray-400 leading-relaxed">
                With hands-on experience as a Full-Stack Developer Intern at
                Four Vision Media and PT Mobilus Interactive Teknologi, I've
                developed comprehensive web and mobile applications using modern
                frameworks like Laravel, Vue.js, and Flutter.
              </p>
              <p className="text-gray-400 leading-relaxed">
                I'm particularly interested in Internet of Things (IoT),
                Artificial Intelligence, and building accessible technology that
                makes a positive impact. Currently serving as Head of Community
                Service Department at BEM UPI.
              </p>
              <div className="flex gap-4 pt-4">
                <a
                  href="https://github.com/Cahyyoo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 hover:bg-cyan-500/20 rounded-lg transition-all hover:scale-110"
                >
                  <Github className="text-cyan-400" size={24} />
                </a>
                <a
                  href="https://linkedin.com/in/dwicahyomn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 hover:bg-cyan-500/20 rounded-lg transition-all hover:scale-110"
                >
                  <Linkedin className="text-cyan-400" size={24} />
                </a>
              </div>
            </div>
            {/* GLASS CARDS */}
            <aside className="space-y-4">
              {[
                {
                  icon: GraduationCap,
                  title: "Education",
                  content: "Undergraduate Computer Engineering",
                  sub: "UPI Cibiru • GPA 3.87 / 4.00",
                },
                {
                  icon: Trophy,
                  title: "Achievements",
                  content:
                    "2nd Place – IoT Competition ITECHNO CUP 2025\n2nd Place – Best Project Mekatronika 2025",
                },
                {
                  icon: Briefcase,
                  title: "Experience",
                  content: "Web Developer Intern at Four Vision Media • May 2023 – June 2023\nWeb Developer Intern at PT Mobilus Interactive Teknologi • April 2022 – July 2022",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 shadow-lg"
                >
                  <h3 className="flex items-center gap-2 text-cyan-400 font-semibold mb-1">
                    <item.icon size={18} />
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm whitespace-pre-line">
                    {item.content}
                  </p>
                  {item.sub && (
                    <p className="text-gray-500 text-xs mt-1">{item.sub}</p>
                  )}
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all hover:transform hover:scale-105 group"
              >
                <div className="h-48 bg-gradient-to-br from-cyan-500/20 to-gray-800 flex items-center justify-center">
                  <span className="text-6xl opacity-20">ðŸ’»</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      className="flex items-center gap-1 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      <Github size={16} /> Code
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center gap-1 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      <ExternalLink size={16} /> Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className="bg-gray-800/50 p-6 rounded-lg border border-gray-700"
              >
                <h3 className="text-cyan-400 font-semibold mb-4">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-900 text-gray-300 text-sm rounded-full hover:bg-cyan-500/20 hover:text-cyan-400 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <p className="text-gray-400 mb-12">
            I'm currently open to internship opportunities and collaboration.
            Let's connect!
          </p>
          <div className="flex gap-6 justify-center mt-8">
            <a
              href="mailto:dwicahyomn@upi.edu"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-gray-800 hover:bg-cyan-500/20 rounded-lg transition-all hover:scale-110"
            >
              <Mail className="text-cyan-400" size={28} />
            </a>
            <a
              href="https://github.com/Cahyyoo"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-gray-800 hover:bg-cyan-500/20 rounded-lg transition-all hover:scale-110"
            >
              <Github className="text-cyan-400" size={28} />
            </a>
            <a
              href="https://linkedin.com/in/dwi-cahyo-mulyo-nugroho/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-gray-800 hover:bg-cyan-500/20 rounded-lg transition-all hover:scale-110"
            >
              <Linkedin className="text-cyan-400" size={28} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2026 Dwi Cahyo Mulyo Nugroho. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
