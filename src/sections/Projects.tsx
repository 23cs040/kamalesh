import { motion } from "framer-motion";
import { Github, ExternalLink, Eye, Brain } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import GlassCard from "@/components/GlassCard";

const projects = [
  {
    title: "Eye Ball Detection System",
    description: "Real-time eye tracking using Haar Cascade classifier with webcam detection powered by OpenCV.",
    tech: ["Python", "OpenCV"],
    features: ["Real-time eye tracking using Haar Cascade", "Webcam detection using OpenCV"],
    icon: Eye,
  },
  {
    title: "Customer Feedback Portal",
    description: "Full-stack web application with Firebase authentication, real-time feedback storage, and sentiment analysis dashboard.",
    tech: ["Firebase", "JavaScript", "HTML/CSS"],
    features: ["Full-stack web application", "Firebase authentication", "Real-time feedback storage", "Sentiment analysis dashboard"],
    icon: Brain,
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-container">
    <SectionTitle title="Projects" subtitle="Things I've built" />
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {projects.map((project, i) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2 }}
        >
          <GlassCard className="h-full flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-primary/10 neon-border">
                <project.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground">{project.title}</h3>
            </div>
            <p className="text-muted-foreground mb-4 flex-grow">{project.description}</p>
            <ul className="space-y-1 mb-5 text-sm text-foreground/80">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="text-primary mt-1">▹</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary neon-border">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3 mt-auto">
              <a href="#" className="glass-card px-4 py-2 text-sm flex items-center gap-2 hover:text-primary transition-colors text-foreground">
                <Github size={16} /> Code
              </a>
              <a href="#" className="glass-card px-4 py-2 text-sm flex items-center gap-2 hover:text-primary transition-colors text-foreground">
                <ExternalLink size={16} /> Demo
              </a>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ProjectsSection;
