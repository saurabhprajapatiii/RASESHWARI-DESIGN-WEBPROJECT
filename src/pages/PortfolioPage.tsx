import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import portfolioHero from "@/assets/portfolio-hero.jpg";
import mechanicalImg from "@/assets/mechanical-service.jpg";
import civilImg from "@/assets/civil-service.jpg";
import portfolioCivil1 from "@/assets/portfolio-civil-1.jpg";
import portfolioMech1 from "@/assets/portfolio-mech-1.jpg";
import jewelleryHero from "@/assets/jewellery-hero.jpg";
import jewellery1 from "@/assets/jewellery-1.jpg";
import { ArrowRight, ExternalLink } from "lucide-react";

const categories = ["All", "Mechanical", "Civil", "CAD Design", "Jewellery"];

const projects = [
  { id: 1, title: "Industrial Pump Assembly", category: "Mechanical", image: portfolioMech1, tag: "3D CAD | SolidWorks", desc: "Complete assembly drawing package for an industrial centrifugal pump including BOM and tolerance specs." },
  { id: 2, title: "Warehouse Structural Design", category: "Civil", image: portfolioCivil1, tag: "Structural | AutoCAD", desc: "Full structural drawings and foundation design for a 10,000 sq ft industrial warehouse project." },
  { id: 3, title: "Conveyor System Design", category: "Mechanical", image: mechanicalImg, tag: "Mechanical | ANSYS", desc: "End-to-end mechanical design for a heavy-duty conveyor belt system for a manufacturing plant." },
  { id: 4, title: "Residential Complex Layout", category: "Civil", image: civilImg, tag: "Civil | Revit", desc: "Detailed site layout and structural plans for a multi-storey residential complex." },
  { id: 5, title: "Precision CAD Drafting", category: "CAD Design", image: portfolioHero, tag: "CAD | AutoCAD", desc: "Precision 2D and 3D CAD drafting services for multiple engineering disciplines." },
  { id: 6, title: "Bridal Jewellery Collection", category: "Jewellery", image: jewelleryHero, tag: "Jewellery | MatrixGold", desc: "Custom bridal jewellery set including necklace, earrings, and bangles with gemstone settings." },
  { id: 7, title: "Diamond Ring Design", category: "Jewellery", image: jewellery1, tag: "Ring | RhinoGold", desc: "Intricate gold filigree diamond engagement ring design with full production specifications." },
  { id: 8, title: "Factory Foundation Design", category: "Civil", image: portfolioCivil1, tag: "Foundation | STAAD.Pro", desc: "Deep foundation analysis and structural drawings for a heavy manufacturing facility." },
];

const PortfolioPage = () => {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 text-center relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0">
          <img src={portfolioHero} alt="Portfolio" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Our Work</span>
          <h1 className="section-title text-5xl md:text-6xl mt-2 mb-4" style={{ color: "hsl(var(--primary-foreground))" }}>
            Project <span className="gold-text">Portfolio</span>
          </h1>
          <span className="gold-line mx-auto mb-6" />
          <p className="text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "hsl(var(--primary-foreground) / 0.7)" }}>
            A showcase of precision designs delivered across Mechanical, Civil, CAD, and Jewellery sectors.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded font-rajdhani text-sm font-semibold uppercase tracking-wider transition-all duration-200 ${
                  active === cat ? "btn-gold" : "btn-outline-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(project => (
              <div key={project.id} className="service-card rounded-lg overflow-hidden group cursor-pointer">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-hero opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 rounded text-xs font-rajdhani font-semibold uppercase tracking-wider"
                      style={{ background: "hsl(var(--gold) / 0.9)", color: "hsl(var(--gold-foreground))" }}>
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink size={28} style={{ color: "hsl(var(--gold))" }} />
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs font-rajdhani font-semibold tracking-wider uppercase mb-2 gold-text">{project.tag}</div>
                  <h3 className="font-rajdhani text-lg font-bold mb-2" style={{ color: "hsl(var(--primary))" }}>{project.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ background: "hsl(var(--primary))" }}>
        <div className="container mx-auto px-6">
          <h2 className="section-title text-3xl mb-4" style={{ color: "hsl(var(--primary-foreground))" }}>
            Have a project in mind?
          </h2>
          <p className="mb-8 text-lg" style={{ color: "hsl(var(--primary-foreground) / 0.65)" }}>
            Send us your requirements and get a tailored proposal within 24 hours.
          </p>
          <a href="/contact" className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-base">
            Start Your Project <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PortfolioPage;
