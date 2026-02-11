import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const About = () => (
  <AnimatedSection className="py-32 px-6 relative noise-bg section-gradient">
    <div id="about" className="max-w-6xl mx-auto scroll-mt-20 relative">
      <div className="absolute top-0 left-0 text-[8rem] sm:text-[12rem] font-display font-bold text-foreground/[0.02] leading-none select-none pointer-events-none uppercase">
        About
      </div>

      <div className="grid md:grid-cols-[1.2fr_1fr] gap-16 items-start relative z-10">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] font-mono-code text-primary tracking-[0.3em] uppercase mb-4"
          >
            About Me
          </motion.p>

          <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-8 leading-tight">
            Engineering solutions<br />
            that <span className="glow-text">matter</span>.
          </h2>

          <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
            <p>
              I'm a final-year Electronics & Communication Engineering student with a sharp focus on
              Full Stack Development, Machine Learning systems, and cloud infrastructure. My work lives
              at the intersection of research and production.
            </p>
            <p>
              As a Research Intern at the National University of Singapore, I've built real-world ML
              systems — especially in healthcare — combining research rigor with scalable engineering.
            </p>
            <p>
              Beyond engineering, I'm deeply passionate about finance markets, trading psychology,
              and creating educational content that helps others navigate the financial world. I also
              bring a creative edge through professional video editing and cinematic storytelling.
            </p>
          </div>
        </div>

        <div className="space-y-0">
          {[
            { label: "Focus", value: "Full Stack · ML Systems · Healthcare AI" },
            { label: "Research", value: "National University of Singapore" },
            { label: "Cloud", value: "AWS · Production Scale" },
            { label: "Creative", value: "Finance Content · Video Editing" },
            { label: "Philosophy", value: "Impact-driven engineering" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="flex items-baseline gap-6 py-4 border-b border-border/20 group"
            >
              <span className="text-[10px] font-mono-code text-primary uppercase tracking-[0.2em] w-20 shrink-0 group-hover:text-foreground transition-colors">
                {item.label}
              </span>
              <span className="text-foreground text-sm">{item.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </AnimatedSection>
);

export default About;
