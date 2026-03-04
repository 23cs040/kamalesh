import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const experiences = [
  {
    company: "Brinary Spot Technology Solution",
    role: "Python Programming Intern",
    points: ["Developed Python automation scripts", "Built small application utilities"],
  },
  {
    company: "Byte Bridge",
    role: "Full Stack Developer Intern",
    points: ["Backend using Python Flask/Django", "Frontend using HTML, CSS, JavaScript"],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-container">
    <SectionTitle title="Experience" subtitle="My professional journey" />
    <div className="max-w-3xl mx-auto relative">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[hsl(var(--neon-cyan))] via-[hsl(var(--neon-blue))] to-[hsl(var(--neon-purple))]" />
      {experiences.map((exp, i) => (
        <motion.div
          key={exp.company}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, duration: 0.5 }}
          className="relative pl-16 pb-12 last:pb-0"
        >
          <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-background border-2 border-primary neon-glow" />
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="text-primary" size={20} />
              <h3 className="text-lg font-display font-semibold text-foreground">{exp.company}</h3>
            </div>
            <p className="text-primary text-sm font-mono mb-3">{exp.role}</p>
            <ul className="space-y-1">
              {exp.points.map((point) => (
                <li key={point} className="text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-1">▹</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ExperienceSection;
