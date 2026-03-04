import { motion } from "framer-motion";

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-center mb-12"
  >
    <h2 className="page-title gradient-text">{title}</h2>
    {subtitle && <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
    <div className="mt-4 mx-auto w-24 h-0.5 bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple rounded-full" />
  </motion.div>
);

export default SectionTitle;
