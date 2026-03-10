/* =============================================================
   Contact Page — Request security audit form
   ============================================================= */
import { useState } from "react";
import { Shield, Mail, Phone, MapPin, Lock } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlitchText from "@/components/GlitchText";
import SectionWrapper from "@/components/SectionWrapper";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Secure Transmission Sent", description: "Our team will respond within 2 hours via encrypted channel." });
    setForm({ name: "", email: "", company: "", service: "", message: "" });
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 cyber-grid">
        <div className="container mx-auto px-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">// SECURE CONTACT</p>
          <GlitchText text="Request a Security Audit" as="h1" className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All communications are encrypted end-to-end. Your inquiry is protected by our NDA-first policy.
          </p>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-12">
          {/* ── Form ── */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {[
              { name: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
              { name: "email", label: "Secure Email", type: "email", placeholder: "john@enterprise.com" },
              { name: "company", label: "Organization", type: "text", placeholder: "Enterprise Corp" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  value={form[field.name as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                  className="w-full rounded border border-border bg-card px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
            ))}

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">Service Required</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                required
                className="w-full rounded border border-border bg-card px-4 py-3 text-foreground text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="">Select a service...</option>
                <option value="pentest">Penetration Testing</option>
                <option value="audit">Security Audit</option>
                <option value="incident">Incident Response</option>
                <option value="soc">Managed SOC</option>
                <option value="zerotrust">Zero-Trust Implementation</option>
                <option value="compliance">Compliance Consulting</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">Message</label>
              <textarea
                rows={4}
                placeholder="Describe your security needs..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full rounded border border-border bg-card px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded border border-primary bg-primary px-8 py-3 font-mono text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 glow-green flex items-center justify-center gap-2"
            >
              <Lock className="h-4 w-4" /> Send Encrypted Request
            </button>
            <p className="text-center text-muted-foreground text-xs font-mono">
              🔒 Protected by TLS 1.3 · NDA-first policy
            </p>
          </motion.form>

          {/* ── Contact info ── */}
          <div className="space-y-8">
            <div className="rounded border border-border bg-card p-8">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-6">Direct Channels</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-foreground">security@cyberfort.io</p>
                    <p className="text-xs text-muted-foreground">PGP Key Available</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-foreground">+1 (800) 555-FORT</p>
                    <p className="text-xs text-muted-foreground">24/7 Emergency Line</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-foreground">Washington, DC</p>
                    <p className="text-xs text-muted-foreground">SCIF-rated meeting rooms</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded border border-border bg-card p-8">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Response SLA</h3>
              <div className="space-y-3">
                {[
                  { label: "Initial Response", time: "< 2 hours" },
                  { label: "Proposal Delivery", time: "< 24 hours" },
                  { label: "Emergency Incidents", time: "< 15 minutes" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <span className="font-mono text-sm text-primary">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <Footer />
    </main>
  );
};

export default Contact;
