import { motion, useMotionValue, useTransform } from "framer-motion";
import { Github, Linkedin, Instagram, Youtube, ArrowDown } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import dhruvHero from "@/assets/dhruv-hero.png";

const socials = [
  { icon: Github, href: "https://github.com/Dhruv15112004", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/dhruv-maheshwari15/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/finwisejourney/", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/@LoveAashiqanamusafir", label: "YouTube" },
];

const roles = [
  "Full Stack Developer",
  "ML Enthusiast",
  "Cloud Explorer",
  "Problem Solver",
];

const skillBadges = ["React", "Node.js", "Java", "AWS", "Python", "DSA"];

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const imgX = useTransform(mouseX, [-0.5, 0.5], [12, -12]);
  const imgY = useTransform(mouseY, [-0.5, 0.5], [12, -12]);
  const bgX = useTransform(mouseX, [-0.5, 0.5], [20, -20]);
  const bgY = useTransform(mouseY, [-0.5, 0.5], [20, -20]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  const nameChars = "Dhruv Maheshwari".split("");

  return (
    <section ref={containerRef} className="min-h-screen flex items-center relative overflow-hidden noise-bg space-gradient-bg">
      {/* === DEEP BACKGROUND LAYERS === */}
      {/* Large nebula blobs with parallax */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-15%] left-[5%] w-[800px] h-[800px] rounded-full blur-[180px] animate-pulse-glow"
          style={{ background: "radial-gradient(circle, hsl(270 60% 35% / 0.25), transparent 70%)" }} />
        <div className="absolute bottom-[-10%] right-[0%] w-[700px] h-[700px] rounded-full blur-[160px] animate-pulse-glow"
          style={{ background: "radial-gradient(circle, hsl(220 70% 40% / 0.2), transparent 70%)", animationDelay: "2s" }} />
        <div className="absolute top-[20%] right-[25%] w-[500px] h-[500px] rounded-full blur-[140px] animate-pulse-glow"
          style={{ background: "radial-gradient(circle, hsl(28 85% 55% / 0.12), transparent 70%)", animationDelay: "4s" }} />
        <div className="absolute bottom-[30%] left-[30%] w-[400px] h-[400px] rounded-full blur-[120px] animate-pulse-glow"
          style={{ background: "radial-gradient(circle, hsl(260 50% 45% / 0.1), transparent 70%)", animationDelay: "3s" }} />
      </motion.div>

      {/* Animated light rays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.03, 0.08, 0.03], rotate: [0, 1, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-[20%] w-[2px] h-full"
          style={{ background: "linear-gradient(to bottom, transparent, hsl(28 85% 55% / 0.15), transparent)" }}
        />
        <motion.div
          animate={{ opacity: [0.02, 0.06, 0.02] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-0 right-[35%] w-[1px] h-full"
          style={{ background: "linear-gradient(to bottom, transparent, hsl(220 70% 60% / 0.1), transparent)" }}
        />
      </div>

      {/* === FLOATING GEOMETRIC ELEMENTS === */}
      {/* Glass sphere top-right */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[12%] right-[12%] w-20 h-20 rounded-full hidden lg:block"
        style={{
          background: "radial-gradient(circle at 30% 30%, hsl(220 60% 60% / 0.15), hsl(270 50% 40% / 0.05))",
          border: "1px solid hsl(220 60% 60% / 0.1)",
          boxShadow: "inset 0 0 20px hsl(220 60% 70% / 0.08), 0 0 40px hsl(220 60% 60% / 0.05)",
        }}
      />
      {/* Floating ring */}
      <motion.div
        animate={{ y: [0, -15, 0], rotateX: [60, 65, 60], rotateZ: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[18%] left-[15%] w-24 h-24 rounded-full border border-primary/10 hidden lg:block"
        style={{ transform: "perspective(200px) rotateX(60deg)" }}
      />
      {/* Small glass cube */}
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, 90, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[20%] left-[8%] w-10 h-10 rounded-lg hidden lg:block"
        style={{
          background: "hsl(28 85% 55% / 0.06)",
          border: "1px solid hsl(28 85% 55% / 0.1)",
          boxShadow: "0 0 20px hsl(28 85% 55% / 0.05)",
        }}
      />
      {/* Floating dot cluster */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[55%] right-[8%] hidden lg:flex flex-col gap-2"
      >
        {[6, 4, 3].map((size, i) => (
          <div key={i} className="rounded-full bg-primary/5" style={{ width: size, height: size }} />
        ))}
      </motion.div>
      {/* Thin orbit line */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-muted-foreground/[0.03] hidden lg:block"
      />
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary/[0.02] hidden lg:block"
      />

      {/* === MAIN CONTENT === */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-24 lg:pt-0">
        {/* Mobile: Image first */}
        <div className="flex flex-col lg:hidden items-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-full blur-[80px] bg-primary/15 scale-110" />
            <motion.img
              src={dhruvHero}
              alt="Dhruv Maheshwari"
              className="w-[260px] h-auto object-contain relative z-10 drop-shadow-[0_20px_60px_hsl(0_0%_0%/0.8)]"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 items-center">
          {/* LEFT CONTENT */}
          <div>
            {/* Typing role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 h-6"
            >
              <span className="text-xs font-mono-code text-primary tracking-[0.2em]">
                {displayed}
                <span className="animate-pulse ml-0.5 text-primary/60">|</span>
              </span>
            </motion.div>

            {/* Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-[5rem] xl:text-[5.5rem] font-display font-bold tracking-tight mb-5 leading-[0.95] whitespace-nowrap">
              {nameChars.map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.035, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={char === " " ? "inline-block w-3 sm:w-5" : "inline-block glow-text"}
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="text-sm sm:text-base text-muted-foreground max-w-lg mb-8 leading-relaxed"
            >
              Building scalable systems, intelligent backends & immersive digital experiences.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <a
                href="#projects"
                className="px-8 py-3.5 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_hsl(28_85%_55%/0.35)]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-lg glass-card text-foreground font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:border-primary/30"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Skill badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {skillBadges.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.6 + i * 0.08 }}
                  className="px-3 py-1.5 rounded-full text-[11px] font-mono-code tracking-wider text-muted-foreground glass-card transition-all duration-300 hover:text-primary hover:border-primary/20"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.8 }}
              className="flex gap-5"
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_hsl(28_85%_55%/0.5)]"
                >
                  <s.icon className="w-5 h-5" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Portrait — desktop only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center relative"
          >
            {/* Orbital rings */}
            <div className="absolute w-[480px] h-[480px] rounded-full border border-primary/[0.08] animate-orbit" />
            <div className="absolute w-[430px] h-[430px] rounded-full border border-muted-foreground/[0.04] animate-orbit" style={{ animationDirection: "reverse", animationDuration: "30s" }} />
            <div className="absolute w-[520px] h-[520px] rounded-full border border-primary/[0.03] animate-orbit" style={{ animationDuration: "45s" }} />

            {/* Glass backdrop */}
            <div className="absolute w-[380px] h-[500px] rounded-3xl glass-card" />

            {/* Glow behind portrait */}
            <div className="absolute w-[340px] h-[440px] rounded-3xl blur-[80px] bg-primary/12" />
            <div className="absolute w-[200px] h-[300px] rounded-full blur-[100px] bg-[hsl(270_60%_50%/0.08)]" style={{ top: "10%", right: "15%" }} />

            {/* Portrait */}
            <motion.div style={{ x: imgX, y: imgY }} className="relative z-10">
              <motion.img
                src={dhruvHero}
                alt="Dhruv Maheshwari"
                className="w-[360px] h-auto object-contain drop-shadow-[0_25px_80px_hsl(0_0%_0%/0.9)]"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Rim light */}
            <div className="absolute w-[370px] h-[490px] rounded-3xl pointer-events-none"
              style={{ boxShadow: "inset 0 0 50px hsl(28 85% 55% / 0.1), 0 0 80px hsl(28 85% 55% / 0.06)" }} />

            {/* Small floating accent near image */}
            <motion.div
              animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-[20%] w-3 h-3 rounded-full bg-primary/20 blur-[2px]"
            />
            <motion.div
              animate={{ y: [0, 6, 0], x: [0, -3, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -left-6 bottom-[30%] w-2 h-2 rounded-full bg-[hsl(220_70%_60%/0.2)] blur-[1px]"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
