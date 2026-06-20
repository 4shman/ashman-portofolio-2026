"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:imyurbae28@gmail.com?subject=Pesan dari ${formData.name} (Portfolio)&body=${encodeURIComponent(formData.message)}%0D%0A%0D%0A---%0D%0ABalas ke: ${formData.email}`;
    window.location.href = mailtoLink;
  };

  const mySkills = [
    "Python",
    "TypeScript",
    "Next.js",
    "React",
    "Tailwind CSS",
    "MQL5 Trading",
    "AI Automation",
    "Figma",
    "Node.js",
    "Constraint Logic",
  ];

  const services = [
    {
      num: "01",
      title: "AI & AUTOMATION ENGINEERING",
      desc: "Building intelligent, web-based AI assistants and automated logic systems integrating modern APIs like Gemini and custom voice engines.",
    },
    {
      num: "02",
      title: "FULL-STACK WEB DEVELOPMENT",
      desc: "Designing and developing responsive, clean-architecture web applications with dynamic visualizers and seamless user experiences.",
    },
    {
      num: "03",
      title: "ALGORITHMIC FINANCIAL SYSTEMS",
      desc: "Modeling and engineering automated trading logic, Expert Advisors (EAs) using MQL5, and real-time market analytics dashboards.",
    },
    {
      num: "04",
      title: "GAME & IMMERSIVE TECH",
      desc: "Creating interactive 2D RPG sandbox simulations and horror map experiences using state machines, dynamic mechanics, and Lua scripting.",
    },
  ];

  const projects = [
    {
      num: "01",
      tag: "E-COMMERCE INFRASTRUCTURE",
      title: "TOK Premium Platform",
      img: "/tok.png",
      link: "https://4shman.github.io/olshop-spotify-update/",
    },
    {
      num: "02",
      tag: "AI & SAAS PLATFORM",
      title: "CogniFlow AI Copilot",
      img: "/cogniflow.png",
      link: "https://4shman.github.io/CogniFlow-AI-Copilot-Beta/",
    },
    {
      num: "03",
      tag: "FINTECH ANALYTICS",
      title: "Equinox Market Dashboard",
      img: "/equinox.png",
      link: "https://4shman.github.io/Equinox-FinTech-Dashboard-Update/",
    },
    {
      num: "04",
      tag: "UI/UX & CLOUD ANALYTICS",
      title: "Nexus Infrastructure",
      img: "/nexus.io.png",
      link: "https://4shman.github.io/Nexus-Infrastructure-Monitor-Update/",
    },
    {
      num: "05",
      tag: "CREATIVE OPERATIONS",
      title: "Nexus Creative Hub",
      img: "/nexus.png",
      link: "https://4shman.github.io/nexus-creative-hub-update/",
    },
    {
      num: "06",
      tag: "GAME ENGINE & GRAPHICS",
      title: "Aetheria Horizon",
      img: "/aetheria.png",
      link: "https://4shman.github.io/Aetheria-Horizon-Cozy-Pixel-Farming-RPG-Beta/",
    },
  ];

  return (
    <main className="relative bg-[#050505] text-white font-sans cursor-none selection:bg-white selection:text-black overflow-x-hidden">
      {/* --- KURSOR CUSTOM --- */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-4 h-4 bg-white rounded-full mix-blend-difference z-[999] hidden md:block"
        animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full px-8 py-6 flex justify-between items-center z-50 mix-blend-difference">
        <div className="flex gap-8 md:gap-16">
          <a
            href="#about"
            className="font-bold tracking-widest text-xs md:text-sm hover:text-gray-400 transition-colors cursor-none"
          >
            ABOUT
          </a>
          <a
            href="#skills"
            className="font-bold tracking-widest text-xs md:text-sm hover:text-gray-400 transition-colors cursor-none"
          >
            SKILLS
          </a>
        </div>
        <div className="flex gap-8 md:gap-16">
          <a
            href="#services"
            className="font-bold tracking-widest text-xs md:text-sm hover:text-gray-400 transition-colors cursor-none"
          >
            SERVICES
          </a>
          <a
            href="#projects"
            className="font-bold tracking-widest text-xs md:text-sm hover:text-gray-400 transition-colors cursor-none"
          >
            PROJECTS
          </a>
          <a
            href="#contact"
            className="font-bold tracking-widest text-xs md:text-sm hover:text-gray-400 transition-colors cursor-none"
          >
            CONTACT
          </a>
        </div>
      </nav>

      {/* --- 1. HERO SECTION --- */}
      <section
        id="home"
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        <div className="absolute z-0 w-full text-center flex justify-center items-center select-none pointer-events-none mt-10">
          <h1 className="text-[17vw] leading-none font-black text-[#141414] tracking-tighter whitespace-nowrap">
            HI, I'M ASHMAN
          </h1>
        </div>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 w-full max-w-[450px] md:max-w-[600px] h-[65vh] mt-24"
        >
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-20"></div>
          <img
            src="/hero.png"
            alt="Ashman"
            className="object-contain object-bottom w-full h-full relative z-10"
            onError={(e) => {
              e.currentTarget.src =
                "https://via.placeholder.com/500x700/141414/FFF?text=Insert+hero.png+in+public+folder";
            }}
          />
        </motion.div>
        <div className="absolute bottom-12 left-8 md:left-12 z-20 flex flex-col text-xs md:text-sm font-bold text-gray-500 uppercase tracking-widest space-y-1">
          <p className="text-white">Informatics Student</p>
          <p>& AI Automation</p>
          <p>Engineer Building</p>
          <p>Practical, Modern</p>
          <p>Digital Systems</p>
        </div>

        {/* UPDATE: Tambah Tombol Download CV di Hero */}
        <div className="absolute bottom-12 right-8 md:right-12 z-20 flex flex-col md:flex-row gap-4 items-end md:items-center">
          <a
            href="/Ashman_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-full bg-white text-black hover:bg-gray-200 transition-all duration-300 font-bold tracking-widest text-xs md:text-sm cursor-none"
          >
            DOWNLOAD CV
          </a>
          <a
            href="#contact"
            className="inline-block px-8 py-3 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-all duration-300 font-bold tracking-widest text-xs md:text-sm cursor-none"
          >
            CONTACT ME
          </a>
        </div>
      </section>

      {/* --- 2. ABOUT ME SECTION --- */}
      <section
        id="about"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 md:px-24 py-20 border-t border-white/5 bg-[#050505]"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 z-10"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter text-[#141414] relative inline-block">
            <span className="text-white absolute -top-1 -left-1">ABOUT</span>{" "}
            ABOUT
          </h2>
          <h3 className="text-2xl font-bold mb-6 text-gray-200">
            I am an Informatics student passionate about{" "}
            <span className="text-white">
              software architecture and problem-solving.
            </span>
          </h3>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
            Currently studying at Universitas Muhammadiyah Makassar. I focus on
            writing high-quality, efficient code, whether it's engineering
            dynamic web environments, architecting AI automation, or modeling
            algorithmic financial trading systems.
          </p>

          {/* UPDATE: Tambah Tombol Download CV di About */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/Ashman_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-bold tracking-widest text-xs hover:bg-gray-200 transition-all duration-300 cursor-none"
            >
              DOWNLOAD CV <span className="text-lg">↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#141414] border border-white/10 text-white font-bold tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300 cursor-none"
            >
              CONTACT ME <span className="text-lg">↗</span>
            </a>
          </div>
        </motion.div>
        <div className="w-full md:w-1/2 flex justify-center items-center mt-16 md:mt-0 relative h-[400px]">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-10 left-10 md:left-20 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent border border-white/10 rounded-2xl backdrop-blur-md flex items-center justify-center text-4xl"
          >
            🧩
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute z-10 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-transparent border border-white/10 rounded-full backdrop-blur-md flex items-center justify-center text-6xl shadow-2xl shadow-black"
          >
            💻
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 md:right-20 w-28 h-28 bg-gradient-to-br from-pink-500/20 to-transparent border border-white/10 rounded-xl backdrop-blur-md flex items-center justify-center text-4xl"
          >
            ⚙️
          </motion.div>
        </div>
      </section>

      {/* --- 3. SKILLS INFINITE MARQUEE --- */}
      <section
        id="skills"
        className="py-32 border-t border-white/5 bg-[#0a0a0a] overflow-hidden flex flex-col items-center"
      >
        <h2 className="text-6xl md:text-8xl font-black mb-16 tracking-tighter text-white">
          SKILLS
        </h2>
        <div className="w-full flex relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#0a0a0a] to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#0a0a0a] to-transparent z-10"></div>
          <motion.div
            animate={{ x: [0, -1035] }}
            transition={{ ease: "linear", duration: 15, repeat: Infinity }}
            className="flex gap-6 whitespace-nowrap px-3"
          >
            {[...mySkills, ...mySkills, ...mySkills].map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-center px-10 py-5 bg-[#141414] border border-white/5 rounded-2xl hover:bg-white hover:text-black transition-colors duration-300 cursor-none"
              >
                <span className="text-xl md:text-2xl font-black uppercase tracking-wider">
                  {skill}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- 4. SERVICES SECTION --- */}
      <section
        id="services"
        className="py-32 px-8 md:px-24 border-t border-white/5 bg-[#050505] flex flex-col items-center"
      >
        <h2 className="text-6xl md:text-8xl font-black mb-20 tracking-tighter text-[#141414] relative inline-block text-center">
          <span className="text-white absolute -top-1 -left-1">SERVICES</span>{" "}
          SERVICES
        </h2>
        <div className="w-full max-w-5xl flex flex-col gap-6">
          {services.map((srv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col md:flex-row items-start md:items-center gap-6 group"
            >
              <div className="text-6xl md:text-8xl font-black text-[#141414] group-hover:text-white transition-colors duration-500 min-w-[120px]">
                {srv.num}
              </div>
              <div className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 group-hover:bg-[#111] transition-all duration-300">
                <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-wide">
                  {srv.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {srv.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- 5. PROJECTS SECTION --- */}
      <section
        id="projects"
        className="py-32 px-8 md:px-24 border-t border-white/5 bg-[#0a0a0a] flex flex-col items-center"
      >
        <h2 className="text-6xl md:text-8xl font-black mb-20 tracking-tighter text-[#141414] relative inline-block text-center">
          <span className="text-white absolute -top-1 -left-1">PROJECTS</span>{" "}
          PROJECTS
        </h2>
        <div className="w-full max-w-6xl flex flex-col gap-24">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col md:flex-row gap-8 md:gap-12 items-center"
            >
              <div className="text-8xl md:text-9xl font-black text-[#141414] hidden md:block">
                {proj.num}
              </div>
              <div className="flex-1 w-full bg-[#111] border border-white/10 rounded-3xl p-4 md:p-8 hover:border-white/30 transition-all duration-500 group">
                <div className="w-full h-[250px] md:h-[400px] overflow-hidden rounded-xl mb-6 bg-[#050505] relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 px-2">
                  <div>
                    <span className="text-xs font-bold text-gray-500 tracking-widest uppercase mb-2 block">
                      {proj.tag}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold">
                      {proj.title}
                    </h3>
                  </div>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors duration-300 text-xs font-bold tracking-widest uppercase cursor-none whitespace-nowrap"
                  >
                    LIVE PROJECT
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- 6. CONTACT SECTION DENGAN FORM --- */}
      <section
        id="contact"
        className="py-32 px-8 flex flex-col items-center justify-center border-t border-white/5 bg-[#050505] min-h-screen text-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center w-full max-w-4xl relative z-10"
        >
          <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            LET'S BUILD <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">
              SOMETHING AMAZING
            </span>
          </h2>

          <p className="text-gray-400 mb-12 text-sm md:text-base font-medium tracking-wide">
            Isi form di bawah ini atau email langsung ke{" "}
            <span className="text-white font-bold">imyurbae28@gmail.com</span>
          </p>

          {/* FORM KONTAK UI/UX */}
          <form
            onSubmit={handleContactSubmit}
            className="w-full max-w-2xl flex flex-col gap-6 text-left mb-16"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <input
                type="text"
                placeholder="NAMA KAMU"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-white/50 focus:bg-[#111] transition-all cursor-none font-bold tracking-wider text-sm placeholder:text-gray-600"
              />
              <input
                type="email"
                placeholder="EMAIL KAMU"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-white/50 focus:bg-[#111] transition-all cursor-none font-bold tracking-wider text-sm placeholder:text-gray-600"
              />
            </div>
            <textarea
              placeholder="CERITAKAN PROJECT ATAU IDE KAMU..."
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full bg-[#0a0a0a] border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-white/50 focus:bg-[#111] transition-all resize-none cursor-none font-bold tracking-wider text-sm leading-relaxed placeholder:text-gray-600"
            ></textarea>

            <button
              type="submit"
              className="w-full md:w-auto self-center md:self-end px-12 py-5 rounded-xl bg-white text-black font-black tracking-widest hover:scale-105 transition-transform duration-300 cursor-none uppercase text-sm"
            >
              SEND MESSAGE
            </button>
          </form>

          {/* SOCIAL LINKS */}
          <div className="flex flex-col items-center gap-4 text-gray-400 font-bold tracking-widest text-sm border-t border-white/10 w-full pt-12">
            <div className="flex gap-8">
              <a
                href="https://github.com/4shman"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-none"
              >
                GITHUB
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors cursor-none"
              >
                LINKEDIN
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors cursor-none"
              >
                INSTAGRAM
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center border-t border-white/5 bg-[#050505] text-xs font-bold text-gray-600 tracking-widest">
        © 2026 NUR MUHAMMAD ASHMAN. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}
