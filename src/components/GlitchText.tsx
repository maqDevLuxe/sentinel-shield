/* =============================================================
   GlitchText — Glitch effect wrapper for headings
   ============================================================= */
interface GlitchTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "span";
}

const GlitchText = ({ text, className = "", as: Tag = "h2" }: GlitchTextProps) => (
  <Tag className={`glitch-text ${className}`} data-text={text}>
    {text}
  </Tag>
);

export default GlitchText;
