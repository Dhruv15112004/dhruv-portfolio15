import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Github, Linkedin, Instagram, Youtube, Mail, MapPin } from "lucide-react";

const contactCards = [
  { icon: Mail, label: "Email", value: "maheshwaridhruv386@gmail.com", href: "mailto:maheshwaridhruv386@gmail.com" },
  { icon: MapPin, label: "Location", value: "India", href: undefined },
  { icon: Github, label: "GitHub", value: "Dhruv15112004", href: "https://github.com/Dhruv15112004" },
  { icon: Linkedin, label: "LinkedIn", value: "dhruv-maheshwari15", href: "https://www.linkedin.com/in/dhruv-maheshwari15/" },
  { icon: Instagram, label: "Instagram", value: "@finwisejourney", href: "https://www.instagram.com/finwisejourney/" },
  { icon: Youtube, label: "YouTube", value: "Video Editing", href: "https://www.youtube.com/@LoveAashiqanamusafir" },
];

const Contact = () => (
  <AnimatedSection className="py-32 px-6 noise-bg section-gradient">
    <div id="contact" className="max-w-5xl mx-auto scroll-mt-20 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold text-foreground mb-6"
      >
        LET'S <span className="glow-text">CONNECT</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-muted-foreground mb-16 max-w-md mx-auto"
      >
        Got a project idea, collaboration, or just want to say hi? Reach out through any of these channels.
      </motion.p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {contactCards.map((card, i) => {
          const Wrapper = card.href ? "a" : "div";
          const wrapperProps = card.href
            ? { href: card.href, target: card.href.startsWith("http") ? "_blank" : undefined, rel: card.href.startsWith("http") ? "noopener noreferrer" : undefined }
            : {};

          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Wrapper
                {...wrapperProps}
                className="block p-5 rounded-2xl glass-card glow-hover text-left group transition-all duration-300 hover:-translate-y-1"
              >
                <card.icon className="w-5 h-5 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-[10px] font-mono-code text-muted-foreground uppercase tracking-[0.2em] mb-1">{card.label}</p>
                <p className="text-sm text-foreground truncate">{card.value}</p>
              </Wrapper>
            </motion.div>
          );
        })}
      </div>
    </div>
  </AnimatedSection>
);

export default Contact;
