import Header from "@/components/Header";
import Footer from "@/components/Footer";
import mechanicalImg from "@/assets/mechanical-service.jpg";
import civilImg from "@/assets/civil-service.jpg";
import jewelleryHero from "@/assets/jewellery-hero.jpg";
import { ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    id: "mechanical",
    title: "Mechanical Design",
    subtitle: "Precision engineering for industrial machinery",
    image: mechanicalImg,
    description:
      "We provide comprehensive mechanical design services for manufacturers, OEMs, and industrial clients. From concept sketches to production-ready drawings, our team handles every detail with uncompromising accuracy.",
    offerings: [
      "Machine Component Design",
      "Assembly & Fabrication Drawings",
      "3D CAD Modeling (SolidWorks / AutoCAD)",
      "Bill of Materials (BOM)",
      "Stress & Load Analysis",
      "Piping & Layout Design",
      "Reverse Engineering",
      "GD&T Drawings",
    ],
    tools: ["SolidWorks", "AutoCAD", "ANSYS", "CATIA"],
  },
  {
    id: "civil",
    title: "Civil & Structural Design",
    subtitle: "End-to-end structural and infrastructure solutions",
    image: civilImg,
    description:
      "Our civil engineering team delivers accurate structural drawings, site layouts, and construction documentation for industrial, commercial, and residential projects across India.",
    offerings: [
      "Structural Design & Drawings",
      "Site Layout & Planning",
      "Foundation Design",
      "Industrial Building Design",
      "Road & Infrastructure Planning",
      "Construction Documentation",
      "Revit BIM Modeling",
      "IS/ASME Code Compliance",
    ],
    tools: ["AutoCAD", "STAAD.Pro", "Revit", "SketchUp"],
  },
  {
    id: "jewellery",
    title: "Jewellery Design",
    subtitle: "Bespoke jewellery creation with artisanal precision",
    image: jewelleryHero,
    description:
      "Raseshwari Design's jewellery division blends traditional craftsmanship with modern CAD technology to create stunning pieces. From bridal sets to custom collections, we deliver designs ready for production.",
    offerings: [
      "Custom Jewellery Design",
      "Bridal & Wedding Collections",
      "3D Jewellery CAD Modeling",
      "Ring, Necklace & Earring Design",
      "Bangle & Bracelet Design",
      "Gemstone Setting Design",
      "Production-Ready Technical Drawings",
      "Prototype & Rendering",
    ],
    tools: ["MatrixGold", "RhinoGold", "KeyShot", "ZBrush"],
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 text-center relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{ backgroundImage: "repeating-linear-gradient(90deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 60px)" }} />
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">What We Offer</span>
          <h1 className="section-title text-5xl md:text-6xl mt-2 mb-4" style={{ color: "hsl(var(--primary-foreground))" }}>
            Our <span className="gold-text">Services</span>
          </h1>
          <span className="gold-line mx-auto mb-6" />
          <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "hsl(var(--primary-foreground) / 0.7)" }}>
            Industry-grade design solutions across Mechanical, Civil, CAD, and Jewellery sectors.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 space-y-24">
          {services.map((service, i) => (
            <div key={service.id} className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? "lg:grid-flow-col-dense" : ""}`}>
              {/* Image */}
              <div className={`relative rounded-lg overflow-hidden shadow-2xl ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                <img src={service.image} alt={service.title} className="w-full h-80 object-cover" />
                <div className="absolute inset-0 bg-gradient-hero opacity-30" />
                <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: "linear-gradient(to top, hsl(var(--primary) / 0.9), transparent)" }}>
                  <div className="flex flex-wrap gap-2">
                    {service.tools.map(t => (
                      <span key={t} className="px-3 py-1 rounded text-xs font-rajdhani font-semibold uppercase tracking-wider"
                        style={{ background: "hsl(var(--gold) / 0.2)", color: "hsl(var(--gold))", border: "1px solid hsl(var(--gold) / 0.3)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-xs font-semibold">{service.subtitle}</span>
                <h2 className="section-title text-3xl md:text-4xl mt-2 mb-3" style={{ color: "hsl(var(--primary))" }}>{service.title}</h2>
                <span className="gold-line mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-8">{service.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.offerings.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={15} style={{ color: "hsl(var(--gold))", flexShrink: 0 }} />
                      <span style={{ color: "hsl(var(--foreground))" }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="/contact" className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded text-sm">
                  Get a Quote <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">How We Work</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>Our Process</h2>
            <span className="gold-line mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Consultation", desc: "We understand your requirements, project scope, and technical specifications." },
              { step: "02", title: "Proposal", desc: "Detailed project timeline, deliverables, and cost estimate within 24 hours." },
              { step: "03", title: "Design & Draft", desc: "Our engineers produce precise, standard-compliant designs and drawings." },
              { step: "04", title: "Delivery", desc: "Final files delivered in your preferred format with full revision support." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="service-card rounded-lg p-8 text-center group">
                <div className="font-rajdhani text-5xl font-bold gold-text opacity-20 group-hover:opacity-40 transition-opacity duration-300 mb-4 leading-none">{step}</div>
                <h3 className="font-rajdhani text-xl font-bold mb-3" style={{ color: "hsl(var(--primary))" }}>{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
