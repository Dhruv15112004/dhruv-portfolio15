import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const timeline = [
  {
    role: "Schooling",
    org: "RMG Maheshwari English School",
    period: "2014 — 2022",
    description: "Completed foundational education with a strong academic record, building early interest in technology and analytical thinking.",
  },
  {
    role: "B.Tech ECE",
    org: "VIT Vellore",
    period: "2022 — 2026",
    description: "Pursuing Electronics & Communication Engineering with specialization in machine learning, full-stack development, and cloud computing.",
  },
  {
    role: "Research Intern",
    org: "National University of Singapore",
    period: "2024",
    description: "Conducted research on ML-driven healthcare diagnostics. Developed and benchmarked models for pancreatic cancer detection achieving first-place recognition.",
  },
];

const Experience = () => (
  <AnimatedSection className="py-32 px-6 noise-bg">
    <div id="experience" className="max-w-4xl mx-auto scroll-mt-20">
      <p className="text-[10px] font-mono-code text-primary tracking-[0.3em] uppercase mb-4">Experience & Education</p>
      <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-16">
        The <span className="glow-text">journey</span>
      </h2>

      <div className="relative">
        <div className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-primary/30 via-border/30 to-transparent hidden sm:block" />

        <div className="space-y-10">
          {timeline.map((item, i) => (
            <motion.div
              key={item.role + item.org}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative sm:pl-10"
            >
              <div className="absolute left-0 top-2 w-[15px] h-[15px] rounded-full border-2 border-primary bg-background hidden sm:flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              </div>

              <div className="p-6 rounded-2xl glass-card glow-hover transition-all duration-500 hover:-translate-y-1">
                <div className="flex flex-wrap items-baseline gap-3 mb-2">
                  <h3 className="text-lg font-display font-semibold text-foreground">{item.role}</h3>
                  <span className="text-[10px] font-mono-code text-primary tracking-wider">{item.period}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3 tracking-wide">{item.org}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </AnimatedSection>
);

export default Experience;
