import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import GlassCard from "@/components/GlassCard";

const contacts = [
  { icon: Mail, title: "Email Me", subtitle: "kamaleshgopal29@gmail.com", href: "mailto:kamaleshgopal29@gmail.com" },
  { icon: Linkedin, title: "Connect on LinkedIn", subtitle: "linkedin.com/in/kamalesh-g", href: "https://www.linkedin.com/in/kamalesh-g-52709034a" },
  { icon: Github, title: "View My GitHub", subtitle: "github.com/23cs040", href: "https://github.com/23cs040" },
];

const ContactSection = () => (
  <section id="contact" className="section-container">
    <SectionTitle title="Contact" subtitle="I'm always open to discussing new projects, creative ideas, or opportunities to collaborate." />
    <h2 className="text-2xl sm:text-3xl font-display font-bold text-center mb-12 text-foreground">
      Let's Work Together
    </h2>
    <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
      {contacts.map((item, i) => (
        <motion.a
          key={item.title}
          href={item.href}
          target={item.href.startsWith("mailto") ? undefined : "_blank"}
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="block"
        >
          <GlassCard className="text-center h-full hover:neon-glow transition-all duration-300 cursor-pointer">
            <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 neon-border flex items-center justify-center mb-4">
              <item.icon className="text-primary" size={24} />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-muted-foreground text-sm break-all">{item.subtitle}</p>
          </GlassCard>
        </motion.a>
      ))}
    </div>
  </section>
);

export default ContactSection;
