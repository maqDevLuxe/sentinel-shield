/* =============================================================
   Services Page — Detailed cybersecurity service offerings
   ============================================================= */
import { motion } from "framer-motion";
import {
  Bug, FileCheck, Search, PhoneCall, Shield, Lock,
  Server, Eye, Wifi, Database, Globe, Zap, CheckCircle2
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlitchText from "@/components/GlitchText";
import SectionWrapper from "@/components/SectionWrapper";
import ShieldSVG from "@/components/ShieldSVG";

const services = [
  {
    icon: Bug,
    title: "Penetration Testing",
    desc: "Simulated real-world attacks against your infrastructure, applications, APIs, and networks. Our red team operates with the same tools and techniques used by nation-state actors.",
    features: ["Network penetration testing", "Web application testing", "Mobile application testing", "Social engineering assessments", "Physical security testing"],
  },
  {
    icon: FileCheck,
    title: "Security Audits & Assessments",
    desc: "Comprehensive evaluation of your security posture including code review, architecture assessment, policy review, and compliance gap analysis.",
    features: ["Source code review", "Cloud security assessment", "Policy & procedure review", "Risk assessment", "Compliance gap analysis"],
  },
  {
    icon: Search,
    title: "Threat Intelligence",
    desc: "Continuous monitoring of threat landscape, dark web intelligence, APT group tracking, and industry-specific threat briefings.",
    features: ["Dark web monitoring", "APT group tracking", "IOC feeds", "Threat briefings", "Brand protection"],
  },
  {
    icon: PhoneCall,
    title: "Incident Response",
    desc: "24/7 rapid response for security incidents. Breach containment, forensic investigation, evidence preservation, and recovery operations.",
    features: ["24/7 CSIRT availability", "Digital forensics", "Malware analysis", "Breach containment", "Post-incident hardening"],
  },
  {
    icon: Lock,
    title: "Zero-Trust Implementation",
    desc: "Design and deploy zero-trust architecture across your organization. Identity-centric security with continuous verification.",
    features: ["Identity & access management", "Microsegmentation", "Continuous authentication", "Endpoint security", "Data loss prevention"],
  },
  {
    icon: Server,
    title: "Managed Security Services",
    desc: "Fully managed SOC, SIEM, and EDR solutions. Let our experts handle your security operations while you focus on business.",
    features: ["24/7 SOC monitoring", "SIEM management", "EDR/XDR deployment", "Vulnerability management", "Security awareness training"],
  },
];

const Services = () => (
  <main className="min-h-screen bg-background">
    <Navbar />

    {/* ── Hero ── */}
    <section className="pt-32 pb-20 cyber-grid">
      <div className="container mx-auto px-4 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">// OUR SERVICES</p>
        <GlitchText text="Security Services" as="h1" className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Enterprise-grade cybersecurity solutions designed to protect your most critical assets.
        </p>
      </div>
    </section>

    {/* ── Services Grid ── */}
    <SectionWrapper>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((svc) => (
          <motion.div
            key={svc.title}
            whileHover={{ y: -6 }}
            className="rounded border border-border bg-card p-8 transition-all hover:border-glow-green"
          >
            <svc.icon className="h-10 w-10 text-primary mb-4" />
            <h2 className="font-heading text-xl font-bold text-foreground mb-3">{svc.title}</h2>
            <p className="text-muted-foreground text-sm mb-4">{svc.desc}</p>
            <ul className="space-y-2">
              {svc.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="h-3 w-3 text-primary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>

    {/* ── Methodology ── */}
    <SectionWrapper className="bg-card" grid>
      <div className="text-center mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">// METHODOLOGY</p>
        <GlitchText text="Our Engagement Process" className="font-heading text-3xl md:text-4xl font-bold text-foreground" />
      </div>
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { step: "01", title: "Discovery", desc: "Scope definition and threat modeling" },
          { step: "02", title: "Assessment", desc: "Active testing and vulnerability analysis" },
          { step: "03", title: "Reporting", desc: "Detailed findings with remediation roadmap" },
          { step: "04", title: "Hardening", desc: "Implementation support and verification" },
        ].map((item) => (
          <div key={item.step} className="text-center">
            <div className="counter-number text-3xl font-bold mb-3">{item.step}</div>
            <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-muted-foreground text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>

    <Footer />
  </main>
);

export default Services;
