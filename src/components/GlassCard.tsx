import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard = ({ children, className = "", hover = true }: GlassCardProps) => (
  <motion.div
    whileHover={hover ? { y: -5, boxShadow: "0 0 20px hsl(200 100% 50% / 0.2)" } : undefined}
    transition={{ duration: 0.3 }}
    className={`glass-card p-6 ${className}`}
  >
    {children}
  </motion.div>
);

export default GlassCard;
