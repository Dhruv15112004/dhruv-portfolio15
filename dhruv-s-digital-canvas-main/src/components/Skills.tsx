import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const categories = [
  { title: "Machine Learning", items: ["XGBoost", "TensorFlow", "scikit-learn", "Pandas", "NumPy", "SageMaker"] },
  { title: "Backend Dev", items: ["Node.js", "Express", "TypeScript", "REST APIs", "Microservices"] },
  { title: "Cloud & DevOps", items: ["AWS EC2", "S3", "Lambda", "Step Functions", "Docker"] },
  { title: "Programming", items: ["Python", "Java", "C", "SQL", "TypeScript"] },
  { title: "Finance & Markets", items: ["Technical Analysis", "Trading Psychology", "Market Research"] },
  { title: "Video & Content", items: ["Premiere Pro", "After Effects", "Cinematic Editing", "Storytelling"] },
];

const Skills = () => (
  <AnimatedSection className="py-32 px-6 noise-bg">
    <div id="skills" className="max-w-6xl mx-auto scroll-mt-20">
      <p className="text-[10px] font-mono-code text-primary tracking-[0.3em] uppercase mb-4">Skills</p>
      <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-16">
        Tools & <span className="glow-text">Technologies</span>
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.08, duration: 0.5 }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className="p-6 rounded-2xl glass-card glow-hover group"
          >
            <h3 className="text-[10px] font-mono-code text-primary uppercase tracking-[0.2em] mb-5 group-hover:text-foreground transition-colors">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 text-xs rounded-lg bg-secondary/60 text-secondary-foreground font-medium transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

export default Skills;
