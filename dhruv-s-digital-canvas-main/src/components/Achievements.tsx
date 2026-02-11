import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Award, BadgeCheck, GraduationCap } from "lucide-react";

const achievements = [
  {
    icon: Award,
    title: "First Place — NUS Research",
    description: "Awarded first place for ML-based pancreatic cancer detection research at the National University of Singapore.",
  },
  {
    icon: BadgeCheck,
    title: "AWS SageMaker Certified",
    description: "Professional certification in AWS SageMaker for building, training, and deploying ML models at scale.",
  },
  {
    icon: GraduationCap,
    title: "Deep Learning & Big Data",
    description: "Completed specialized programs in deep learning architectures and big data processing pipelines.",
  },
];

const Achievements = () => (
  <AnimatedSection className="py-32 px-6 noise-bg">
    <div className="max-w-5xl mx-auto">
      <p className="text-[10px] font-mono-code text-primary tracking-[0.3em] uppercase mb-4">Recognition</p>
      <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-16">
        Achievements & <span className="glow-text">Certifications</span>
      </h2>

      <div className="grid sm:grid-cols-3 gap-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className="p-6 rounded-2xl glass-card glow-hover text-center group"
          >
            <div className="w-11 h-11 mx-auto mb-5 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
              <a.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-sm font-display font-semibold text-foreground mb-2">{a.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{a.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

export default Achievements;
