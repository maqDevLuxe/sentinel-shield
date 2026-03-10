/* =============================================================
   Homepage — CyberFort Enterprise Cybersecurity Consulting
   14 detailed sections with animations, grid patterns, counters
   ============================================================= */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield, Lock, Eye, Server, AlertTriangle, Clock, FileCheck,
  Zap, Bug, Search, Users, BookOpen, PhoneCall, ChevronRight,
  Activity, Wifi, Database, Globe, CheckCircle2, ShieldCheck
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlitchText from "@/components/GlitchText";
import AnimatedCounter from "@/components/AnimatedCounter";
import ShieldSVG from "@/components/ShieldSVG";
import SectionWrapper from "@/components/SectionWrapper";
import heroShield from "@/assets/hero-shield.jpg";
import serverRoom from "@/assets/server-room.jpg";
import socCenter from "@/assets/soc-center.jpg";

/* ── Reusable service card ── */
const ServiceCard = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="rounded border border-border bg-card p-6 transition-all hover:border-glow-green"
  >
    <Icon className="h-8 w-8 text-primary mb-4" />
    <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm">{desc}</p>
  </motion.div>
);

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* ════════════════════════════════════════════════════════
         SECTION 2: HERO — Abstract data grid + glowing shield
         ════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden cyber-grid scanline pt-16">
        {/* Background image */}
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: `url(${heroShield})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mx-auto w-32 h-32 mb-8"
          >
            <ShieldSVG className="w-full h-full" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4"
          >
            [ Enterprise Cybersecurity Consulting ]
          </motion.p>

          <GlitchText
            text="Fortify Your Digital Perimeter"
            as="h1"
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg"
          >
            Advanced threat detection, zero-trust architecture, and 24/7 SOC monitoring
            for enterprises that refuse to be compromised.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="rounded border border-primary bg-primary px-8 py-3 font-mono text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 glow-green"
            >
              Request Audit
            </Link>
            <Link
              to="/services"
              className="rounded border border-border px-8 py-3 font-mono text-sm uppercase tracking-widest text-foreground transition-all hover:border-primary hover:text-primary"
            >
              View Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
         SECTION 3: Protected Critical Infrastructures
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper grid>
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// PROTECTED SECTORS</p>
          <GlitchText text="Critical Infrastructures We Defend" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { icon: Database, label: "Finance" },
            { icon: Activity, label: "Healthcare" },
            { icon: Zap, label: "Energy" },
            { icon: Globe, label: "Government" },
            { icon: Wifi, label: "Telecom" },
            { icon: Server, label: "Defense" },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-3 rounded border border-border bg-card p-6 text-center hover:border-glow-green transition-all"
            >
              <item.icon className="h-8 w-8 text-primary" />
              <span className="font-mono text-xs uppercase tracking-wider text-foreground">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 4: Core Security Services
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper className="bg-card">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// CORE SERVICES</p>
          <GlitchText text="Offensive & Defensive Security" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard icon={Bug} title="Penetration Testing" desc="Red team operations simulating real-world attacks on your infrastructure, applications, and networks." />
          <ServiceCard icon={FileCheck} title="Security Audits" desc="Comprehensive code review, architecture assessment, and vulnerability identification across your stack." />
          <ServiceCard icon={Search} title="Threat Intelligence" desc="Real-time monitoring of dark web, APT groups, and emerging threat vectors targeting your industry." />
          <ServiceCard icon={PhoneCall} title="Incident Response" desc="24/7 rapid response team for breach containment, forensic analysis, and recovery operations." />
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 5: Zero-Trust Architecture
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper grid>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// ZERO TRUST</p>
            <GlitchText text="Never Trust, Always Verify" className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6" />
            <p className="text-muted-foreground mb-6">
              Our zero-trust framework eliminates implicit trust at every layer. Every user, device,
              and data flow is continuously authenticated and authorized before access is granted.
            </p>
            <ul className="space-y-3">
              {["Microsegmentation", "Identity-centric security", "Continuous validation", "Least-privilege access", "End-to-end encryption"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded border border-border bg-card radar-sweep flex items-center justify-center">
              <ShieldSVG className="w-40 h-40 opacity-80" />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 6: Threat Mitigation Metrics
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper className="bg-card">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// METRICS</p>
          <GlitchText text="Threat Mitigation Performance" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={99.97} suffix="%" label="Uptime SLA" duration={2} />
          <AnimatedCounter end={15} suffix="min" label="Avg Response Time" duration={1.5} />
          <AnimatedCounter end={4200} suffix="+" label="Vulnerabilities Patched" duration={2.5} />
          <AnimatedCounter end={0} label="Data Breaches" duration={1} />
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 7: 24/7 SOC
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded overflow-hidden border border-border">
            <img src={socCenter} alt="Security Operations Center with analysts monitoring threat dashboards" className="w-full h-auto" loading="lazy" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// 24/7 SOC</p>
            <GlitchText text="Security Operations Center" className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6" />
            <p className="text-muted-foreground mb-6">
              Our SOC operates around the clock with elite analysts monitoring your infrastructure.
              SIEM integration, automated threat correlation, and human-led investigation.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Clock, label: "24/7/365 Coverage" },
                { icon: Eye, label: "Real-time Monitoring" },
                { icon: AlertTriangle, label: "Threat Hunting" },
                { icon: Activity, label: "SIEM Integration" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-foreground">
                  <item.icon className="h-4 w-4 text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 8: Compliance Standards
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper className="bg-card" grid>
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// COMPLIANCE</p>
          <GlitchText text="Industry Standards & Certifications" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { code: "ISO 27001", desc: "Information Security Management" },
            { code: "SOC 2", desc: "Type II Certification" },
            { code: "NIST", desc: "Cybersecurity Framework" },
            { code: "GDPR", desc: "Data Protection Compliance" },
            { code: "HIPAA", desc: "Healthcare Data Security" },
            { code: "PCI DSS", desc: "Payment Card Industry" },
            { code: "FedRAMP", desc: "Federal Cloud Security" },
            { code: "CMMC", desc: "Defense Contractor Security" },
          ].map((item) => (
            <motion.div
              key={item.code}
              whileHover={{ scale: 1.03 }}
              className="rounded border border-border bg-background p-5 text-center transition-all hover:border-glow-green"
            >
              <ShieldCheck className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="font-mono text-sm font-bold text-primary mb-1">{item.code}</div>
              <p className="text-muted-foreground text-xs">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 9: Full-width Server Room Promo
         ════════════════════════════════════════════════════════ */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${serverRoom})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative z-10 text-center px-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">// INFRASTRUCTURE</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
            Tier IV Data Center Security
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Our hardened infrastructure spans 3 continents with redundant failover, physical access controls,
            and 99.995% uptime guarantee.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-primary hover:underline"
          >
            Explore Infrastructure <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
         SECTION 10: Incident Counters (Threats Blocked)
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper className="bg-card">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// LIVE METRICS</p>
          <GlitchText text="Threats Neutralized" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={2847563} label="Threats Blocked" duration={3} />
          <AnimatedCounter end={18429} label="Attacks Prevented" duration={2.5} />
          <AnimatedCounter end={342} label="APT Groups Tracked" duration={2} />
          <AnimatedCounter end={99.9} suffix="%" label="Detection Rate" duration={2} />
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 11: Cyber Threat Intelligence Blog
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper grid>
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// THREAT INTEL</p>
          <GlitchText text="Latest Security Research" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { tag: "APT", title: "New Ransomware Variant Targets Critical Infrastructure", date: "2026-03-07", severity: "CRITICAL" },
            { tag: "VULN", title: "Zero-Day in Enterprise VPN Appliances Exploited in Wild", date: "2026-03-05", severity: "HIGH" },
            { tag: "INTEL", title: "State-Sponsored Actors Shift to Supply Chain Attacks", date: "2026-03-02", severity: "MEDIUM" },
          ].map((post) => (
            <motion.article
              key={post.title}
              whileHover={{ y: -4 }}
              className="rounded border border-border bg-card p-6 transition-all hover:border-glow-green"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                  {post.tag}
                </span>
                <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                  post.severity === "CRITICAL" ? "bg-destructive/10 text-alert-red border-destructive/20" :
                  post.severity === "HIGH" ? "bg-destructive/5 text-alert-red border-destructive/10" :
                  "bg-primary/5 text-primary border-primary/10"
                }`}>
                  {post.severity}
                </span>
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-3">{post.title}</h3>
              <p className="font-mono text-xs text-muted-foreground">{post.date}</p>
            </motion.article>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/threat-intel" className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline">
            View All Intelligence Reports <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 12: Rapid Incident Response
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper className="bg-card">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-destructive mb-2">// INCIDENT RESPONSE</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Under Attack? <span className="text-alert-red">We Respond in Minutes.</span>
            </h2>
            <p className="text-muted-foreground mb-6">
              Our CSIRT (Computer Security Incident Response Team) is standing by 24/7.
              Average time to containment: 15 minutes. Full forensic report within 48 hours.
            </p>
            <div className="space-y-4">
              {["Breach containment & isolation", "Forensic evidence preservation", "Root cause analysis", "Recovery & hardening"].map((step, i) => (
                <div key={step} className="flex items-center gap-4">
                  <span className="font-mono text-sm text-primary w-8">{`0${i + 1}`}</span>
                  <span className="text-foreground text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 rounded-full border border-destructive/30 pulse-ring" />
              <div className="absolute inset-4 rounded-full border border-destructive/20 pulse-ring" style={{ animationDelay: "0.5s" }} />
              <div className="absolute inset-8 rounded-full border border-destructive/10 pulse-ring" style={{ animationDelay: "1s" }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <AlertTriangle className="h-16 w-16 text-alert-red" />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ════════════════════════════════════════════════════════
         SECTION 13: Client Confidentiality Assurance
         ════════════════════════════════════════════════════════ */}
      <SectionWrapper grid>
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// CONFIDENTIALITY</p>
          <GlitchText text="Your Data, Our Responsibility" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Lock, title: "End-to-End Encryption", desc: "All communications and data transfers encrypted with AES-256 and TLS 1.3 protocols." },
            { icon: Users, title: "NDA-First Approach", desc: "Every engagement begins with a comprehensive non-disclosure agreement. Zero exceptions." },
            { icon: Shield, title: "Data Sovereignty", desc: "Your data never leaves your jurisdiction. Full compliance with regional data residency laws." },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -4 }}
              className="rounded border border-border bg-card p-8 text-center transition-all hover:border-glow-green"
            >
              <item.icon className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-lg font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Footer includes Section 14 CTA ── */}
      <Footer />
    </main>
  );
};

export default Index;
