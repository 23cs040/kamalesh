import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import GlassCard from "@/components/GlassCard";

interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[];
}

const categories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", level: 75 },
      { name: "Java", level: 70 },
      { name: "Python", level: 80 },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "Flutter", level: 60 },
      { name: "MERN Stack", level: 70 },
      { name: "Firebase", level: 65 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "VS Code", level: 90 },
      { name: "Docker", level: 40 },
      { name: "Jenkins", level: 35 },
    ],
  },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1.5">
      <span className="text-sm font-medium text-foreground">{name}</span>
      <span className="text-xs font-mono text-primary">{level}%</span>
    </div>
    <div className="h-2 rounded-full bg-muted overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--neon-cyan))] to-[hsl(var(--neon-blue))] relative"
      >
        <div className="absolute inset-0 rounded-full animate-pulse opacity-50" />
      </motion.div>
    </div>
  </div>
);

const SkillsSection = () => (
  <section id="skills" className="section-container">
    <SectionTitle title="Skills" subtitle="Technologies I work with" />
    <div className="grid sm:grid-cols-2 gap-8">
      {categories.map((cat, ci) => (
        <motion.div
          key={cat.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: ci * 0.1 }}
        >
          <GlassCard>
            <h3 className="text-lg font-display font-semibold text-primary mb-5">{cat.title}</h3>
            {cat.skills.map((skill, si) => (
              <SkillBar key={skill.name} {...skill} delay={ci * 0.1 + si * 0.15} />
            ))}
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </section>
);

export default SkillsSection;
