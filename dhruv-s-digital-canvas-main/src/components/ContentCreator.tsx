import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Instagram, Youtube, TrendingUp, Film } from "lucide-react";

const ContentCreator = () => (
  <AnimatedSection className="py-32 px-6 noise-bg section-gradient">
    <div id="content" className="max-w-6xl mx-auto scroll-mt-20">
      <p className="text-[10px] font-mono-code text-primary tracking-[0.3em] uppercase mb-4">Beyond Code</p>
      <h2 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-16">
        Content & <span className="glow-text">Influence</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          className="p-8 rounded-2xl glass-card glow-hover group flex flex-col"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-2xl font-display font-bold text-foreground mb-3">Finance Influencer</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
            Sharing market insights, finance education, and trading psychology on Instagram.
            Breaking down complex financial concepts into digestible, actionable content
            that helps followers make smarter decisions.
          </p>
          <a
            href="https://www.instagram.com/finwisejourney/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors group/link"
          >
            <Instagram className="w-4 h-4" />
            <span className="relative">
              Follow on Instagram
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover/link:w-full" />
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          className="p-8 rounded-2xl glass-card glow-hover group flex flex-col"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
            <Film className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-2xl font-display font-bold text-foreground mb-3">Video Editor</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
            Professional video editing with cinematic storytelling and pacing. Edited music videos
            including my brother's song videos — bringing creative vision to life through
            precise editing, color grading, and visual effects.
          </p>
          <a
            href="https://www.youtube.com/@LoveAashiqanamusafir"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors group/link"
          >
            <Youtube className="w-4 h-4" />
            <span className="relative">
              Subscribe on YouTube
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover/link:w-full" />
            </span>
          </a>
        </motion.div>
      </div>
    </div>
  </AnimatedSection>
);

export default ContentCreator;
