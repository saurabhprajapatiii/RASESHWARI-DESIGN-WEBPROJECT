import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer style={{ background: "hsl(var(--primary))" }}>
      {/* Gold top border */}
      <div className="h-1 bg-gradient-gold w-full" />

      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-sm flex items-center justify-center font-rajdhani font-bold text-lg bg-gradient-gold"
                style={{ color: "hsl(var(--gold-foreground))" }}
              >
                RD
              </div>
              <div>
                <span
                  className="font-rajdhani font-bold text-xl tracking-wide block leading-none"
                  style={{ color: "hsl(var(--primary-foreground))" }}
                >
                  RASESHWARI
                </span>
                <span className="font-rajdhani text-xs tracking-[0.25em] gold-text block">
                  DESIGN
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--primary-foreground) / 0.55)" }}>
              Precision design solutions for Mechanical, Civil, and Jewellery industries.
            </p>
            <div className="mt-4 space-y-2">
              <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-2 text-xs transition-colors hover:text-gold" style={{ color: "hsl(var(--primary-foreground) / 0.5)" }}>
                <Phone size={12} />+91 XXXXX XXXXX
              </a>
              <a href="mailto:info@raseshwaridesign.com" className="flex items-center gap-2 text-xs transition-colors hover:text-gold" style={{ color: "hsl(var(--primary-foreground) / 0.5)" }}>
                <Mail size={12} />info@raseshwaridesign.com
              </a>
              <span className="flex items-center gap-2 text-xs" style={{ color: "hsl(var(--primary-foreground) / 0.5)" }}>
                <MapPin size={12} />India
              </span>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="font-rajdhani font-bold uppercase tracking-wider text-sm mb-4 gold-text">
              Pages
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Services", to: "/services" },
                { label: "Portfolio", to: "/portfolio" },
                { label: "Jewellery Design", to: "/jewellery" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm transition-colors duration-200 hover:text-gold"
                    style={{ color: "hsl(var(--primary-foreground) / 0.6)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-rajdhani font-bold uppercase tracking-wider text-sm mb-4 gold-text">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                "Mechanical Design",
                "Civil & Structural",
                "CAD Drafting",
                "3D Modeling",
                "Jewellery Design",
                "Technical Documentation",
              ].map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm" style={{ color: "hsl(var(--primary-foreground) / 0.6)" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-rajdhani font-bold uppercase tracking-wider text-sm mb-4 gold-text">
              Start a Project
            </h4>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "hsl(var(--primary-foreground) / 0.55)" }}>
              Send us your requirements and get a proposal within 24 hours.
            </p>
            <Link
              to="/contact"
              className="btn-gold px-5 py-2.5 rounded text-sm inline-block text-center"
            >
              Send Enquiry
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs"
          style={{ borderTop: "1px solid hsl(var(--gold) / 0.15)", color: "hsl(var(--primary-foreground) / 0.4)" }}
        >
          <span>© {new Date().getFullYear()} Raseshwari Design. All rights reserved.</span>
          <span>Mechanical · Civil · Jewellery Design Services · India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
