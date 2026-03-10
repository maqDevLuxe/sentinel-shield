/* =============================================================
   Footer — CTA + Links + Copyright
   ============================================================= */
import { Shield, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    {/* ── CTA Section (Section 14) ── */}
    <section className="container mx-auto px-4 py-20 text-center">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
        Ready to Secure Your Enterprise?
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto mb-8 font-mono text-sm">
        Request a comprehensive security audit. Our team responds within 2 hours.
      </p>
      <Link
        to="/contact"
        className="inline-block rounded border border-primary bg-primary px-8 py-3 font-mono text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 glow-green"
      >
        Request Security Audit →
      </Link>
    </section>

    {/* ── Footer links ── */}
    <div className="border-t border-border">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-heading text-lg font-bold text-foreground">
              CYBER<span className="text-primary">FORT</span>
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            Enterprise-grade cybersecurity consulting. Protecting critical infrastructure since 2012.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-foreground mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Penetration Testing</li>
            <li>Security Audits</li>
            <li>Incident Response</li>
            <li>Compliance Consulting</li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-foreground mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link to="/threat-intel" className="hover:text-primary transition-colors">Threat Intel</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-foreground mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> security@cyberfort.io</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +1 (800) 555-FORT</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Washington, DC</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center">
        <p className="text-muted-foreground text-xs font-mono">
          © 2026 CyberFort Security. All rights reserved. | SOC 2 Type II Certified | ISO 27001 Compliant
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
