/* =============================================================
   SectionWrapper — Consistent section layout with fade-in
   ============================================================= */
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  grid?: boolean;
}

const SectionWrapper = ({ children, className = "", id, grid }: SectionWrapperProps) => (
  <motion.section
    id={id}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
    className={`py-20 md:py-28 ${grid ? "cyber-grid" : ""} ${className}`}
  >
    <div className="container mx-auto px-4">{children}</div>
  </motion.section>
);

export default SectionWrapper;
