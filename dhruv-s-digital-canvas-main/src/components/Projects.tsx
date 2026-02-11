import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Pancreatic Cancer Detection",
    tag: "ML · Healthcare",
    description:
      "Built an ML pipeline for early-stage pancreatic cancer detection using urinary biomarkers. Employed XGBoost, Random Forest, and ensemble methods achieving high diagnostic accuracy. First-place award at NUS.",
    tech: ["Python", "XGBoost", "scikit-learn", "Pandas"],
  },
  {
    title: "AccessibilityPro",
    tag: "Full-Stack · Extension",
    description:
      "Full-stack web accessibility analyzer with Chrome extension frontend. Scans websites for WCAG compliance, generates actionable reports, and provides real-time scoring.",
    tech: ["TypeScript", "Node.js", "Chrome API", "REST"],
  },
  {
    title: "Cloud ML Pipeline",
    tag: "AWS · MLOps",
    description:
      "End-to-end ML pipeline on AWS using SageMaker, Step Functions, and Lambda for automated model training, evaluation, and deployment at scale.",
    tech: ["AWS", "SageMaker", "Lambda", "Step Functions"],
  },
  {
    title: "Finance Content Platform",
    tag: "Web · Content",
    description:
      "Building a platform for finance education content — market analysis, trading psychology insights, and educational resources for aspiring traders.",
    tech: ["React", "TypeScript", "Tailwind", "API"],
  },
];

const Projects = () => (
  <AnimatedSection className="py-32 px-6 noise-bg section-gradient">
    <div id="projects" className="max-w-6xl mx-auto scroll-mt-20">
      <p className="text-[10px] font-mono-code text-primary tracking-[0.3em] uppercase mb-4">Projects</p>
      <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-16">
        Selected <span className="glow-text">work</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group p-7 rounded-2xl glass-card glow-hover flex flex-col cursor-pointer"
          >
            <div className="flex items-start justify-between mb-5">
              <span className="text-[10px] font-mono-code text-primary uppercase tracking-[0.2em]">
                {project.tag}
              </span>
              <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-2.5 py-1 text-[10px] rounded-lg bg-secondary/60 text-secondary-foreground tracking-wide">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

export default Projects;
