/* =============================================================
   Threat Intel Page — Cybersecurity intelligence feed
   ============================================================= */
import { motion } from "framer-motion";
import { AlertTriangle, Shield, Clock, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlitchText from "@/components/GlitchText";
import SectionWrapper from "@/components/SectionWrapper";
import threatIntelBg from "@/assets/threat-intel.jpg";

const threats = [
  { id: "TI-2026-0187", severity: "CRITICAL", title: "BlackCat 3.0 Ransomware Variant", category: "Malware", date: "2026-03-07", desc: "New variant bypasses EDR solutions using kernel-level rootkit. Targets financial institutions and healthcare providers." },
  { id: "TI-2026-0185", severity: "CRITICAL", title: "Zero-Day in Enterprise VPN Appliances", category: "Vulnerability", date: "2026-03-05", desc: "CVE-2026-1847 allows unauthenticated remote code execution. Active exploitation observed in the wild." },
  { id: "TI-2026-0182", severity: "HIGH", title: "Supply Chain Attack on npm Packages", category: "Supply Chain", date: "2026-03-04", desc: "Compromised maintainer accounts used to inject credential-stealing code into 12 popular packages." },
  { id: "TI-2026-0180", severity: "HIGH", title: "APT41 Targets Semiconductor Industry", category: "APT", date: "2026-03-03", desc: "State-sponsored group conducting espionage against chipmakers. Uses custom backdoor 'SiliconGhost'." },
  { id: "TI-2026-0178", severity: "MEDIUM", title: "New Phishing Kit Mimics OAuth Consent", category: "Phishing", date: "2026-03-02", desc: "Sophisticated phishing toolkit generates pixel-perfect OAuth consent screens to steal access tokens." },
  { id: "TI-2026-0175", severity: "MEDIUM", title: "IoT Botnet 'GridStorm' Expanding", category: "Botnet", date: "2026-03-01", desc: "Botnet targeting industrial IoT devices, now controlling an estimated 500K+ compromised endpoints." },
];

const severityColor = (s: string) =>
  s === "CRITICAL" ? "bg-destructive/10 text-alert-red border-destructive/30" :
  s === "HIGH" ? "bg-destructive/5 text-alert-red border-destructive/20" :
  "bg-primary/5 text-primary border-primary/20";

const ThreatIntel = () => (
  <main className="min-h-screen bg-background">
    <Navbar />

    {/* ── Hero ── */}
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${threatIntelBg})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
      <div className="relative container mx-auto px-4 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">// THREAT INTELLIGENCE</p>
        <GlitchText text="Cyber Threat Feed" as="h1" className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Real-time intelligence on emerging threats, vulnerabilities, and adversary tactics.
        </p>
      </div>
    </section>

    {/* ── Threat Feed ── */}
    <SectionWrapper>
      <div className="space-y-4">
        {threats.map((t, i) => (
          <motion.article
            key={t.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded border border-border bg-card p-6 hover:border-glow-green transition-all"
          >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
              <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${severityColor(t.severity)}`}>
                {t.severity}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-border text-muted-foreground">
                {t.category}
              </span>
              <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground ml-auto">
                <Clock className="h-3 w-3" /> {t.date}
              </span>
            </div>
            <h2 className="font-heading text-lg font-semibold text-foreground mb-2">{t.title}</h2>
            <p className="text-muted-foreground text-sm">{t.desc}</p>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>

    <Footer />
  </main>
);

export default ThreatIntel;
