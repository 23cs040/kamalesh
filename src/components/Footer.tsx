import { Github, Linkedin, Mail, Terminal } from "lucide-react";

const Footer = () => (
  <footer className="glass border-t border-border/30 py-8 relative z-10">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2 font-display text-sm">
        <Terminal className="text-primary" size={16} />
        <span className="text-muted-foreground">© 2025 Kamalesh G. All rights reserved.</span>
      </div>
      <div className="flex items-center gap-4">
        <a href="https://github.com/23cs040" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Github size={20} />
        </a>
        <a href="https://www.linkedin.com/in/kamalesh-g-52709034a" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Linkedin size={20} />
        </a>
        <a href="mailto:kamaleshgopal29@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
          <Mail size={20} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
