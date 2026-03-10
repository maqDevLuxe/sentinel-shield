/* =============================================================
   ShieldSVG — Animated SVG shield drawing animation
   ============================================================= */
import { motion } from "framer-motion";

const ShieldSVG = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path
      d="M50 5 L90 25 L90 60 C90 85 70 105 50 115 C30 105 10 85 10 60 L10 25 Z"
      stroke="hsl(142, 72%, 45%)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
    <motion.path
      d="M50 25 L35 55 L45 55 L40 85 L65 45 L52 45 L60 25 Z"
      stroke="hsl(142, 72%, 45%)"
      strokeWidth="1.5"
      fill="hsl(142, 72%, 45%, 0.1)"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
    />
  </svg>
);

export default ShieldSVG;
