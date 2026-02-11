import { Github, Linkedin, Instagram, Youtube } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/Dhruv15112004" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/dhruv-maheshwari15/" },
  { icon: Instagram, href: "https://www.instagram.com/finwisejourney/" },
  { icon: Youtube, href: "https://www.youtube.com/@LoveAashiqanamusafir" },
];

const Footer = () => (
  <footer className="py-10 px-6 border-t border-border/15">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
      <p className="text-xs text-muted-foreground">
        © 2025 Dhruv Maheshwari
      </p>
      <div className="flex gap-5">
        {socials.map((s, i) => (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_hsl(28_85%_55%/0.4)]"
          >
            <s.icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
