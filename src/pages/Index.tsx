import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";
import mechanicalImg from "@/assets/mechanical-service.jpg";
import civilImg from "@/assets/civil-service.jpg";
import jewelleryHero from "@/assets/jewellery-hero.jpg";
import jewellery1 from "@/assets/jewellery-1.jpg";
import jewellery2 from "@/assets/jewellery-2.jpg";
import jewellery3 from "@/assets/jewellery-3.jpg";
import jewellery4 from "@/assets/jewellery-4.jpg";
import { ArrowRight, Cpu, Building2, Gem, Pencil, Layers, FileText } from "lucide-react";

const services = [
  { icon: Cpu, title: "Mechanical Design", href: "/services#mechanical", desc: "Machine components, assemblies, 3D models, and fabrication drawings." },
  { icon: Building2, title: "Civil Design", href: "/services#civil", desc: "Structural drawings, site layouts, foundation, and infrastructure planning." },
  { icon: Pencil, title: "CAD Drafting", href: "/services", desc: "Precise 2D and 3D CAD drafting for any engineering discipline." },
  { icon: Layers, title: "3D Modeling", href: "/services", desc: "Photorealistic 3D models and renders using SolidWorks, CATIA, and Rhino." },
  { icon: Gem, title: "Jewellery Design", href: "/jewellery", desc: "Custom bridal, traditional, and modern jewellery designed with CAD precision." },
  { icon: FileText, title: "Technical Documentation", href: "/services", desc: "BOM, tolerances, specifications, and revision-ready drawing packages." },
];

const jewelleryPreviews = [jewellery1, jewellery2, jewellery3, jewellery4];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />

      {/* Services Overview */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">What We Do</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>Our Core Services</h2>
            <span className="gold-line mx-auto" />
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Expert design solutions for Mechanical, Civil, and Jewellery sectors — precision-crafted for your industry.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {services.map(({ icon: Icon, title, href, desc }) => (
              <Link key={title} to={href} className="service-card rounded-lg p-8 group block">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "hsl(var(--gold) / 0.12)" }}>
                  <Icon size={22} style={{ color: "hsl(var(--gold))" }} />
                </div>
                <h3 className="font-rajdhani text-xl font-bold mb-2" style={{ color: "hsl(var(--primary))" }}>{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{desc}</p>
                <span className="flex items-center gap-1 text-xs font-rajdhani font-semibold uppercase tracking-wider gold-text group-hover:gap-2 transition-all duration-200">
                  Learn More <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-base">
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Portfolio</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>Featured Projects</h2>
            <span className="gold-line mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {[
              { title: "Mechanical Design", img: mechanicalImg, href: "/portfolio", tag: "Industrial" },
              { title: "Civil Structural Design", img: civilImg, href: "/portfolio", tag: "Infrastructure" },
            ].map(item => (
              <Link key={item.title} to={item.href} className="service-card rounded-lg overflow-hidden group block">
                <div className="relative h-64 overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-hero opacity-40 group-hover:opacity-55 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded text-xs font-rajdhani font-semibold uppercase" style={{ background: "hsl(var(--gold))", color: "hsl(var(--gold-foreground))" }}>{item.tag}</span>
                  </div>
                  <div className="absolute bottom-4 left-6">
                    <h3 className="font-rajdhani text-2xl font-bold" style={{ color: "hsl(var(--gold))" }}>{item.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/portfolio" className="btn-outline-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-base">
              View Full Portfolio <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <About />
      <WhyUs />

      {/* Jewellery Teaser */}
      <section className="py-24 relative overflow-hidden" style={{ background: "hsl(var(--primary))" }}>
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 40px)" }} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Gem size={18} style={{ color: "hsl(var(--gold))" }} />
                <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">New Division</span>
              </div>
              <h2 className="section-title text-4xl md:text-5xl mt-2 mb-4 leading-tight" style={{ color: "hsl(var(--primary-foreground))" }}>
                Jewellery <span className="gold-text">Design</span>
                <br />Services
              </h2>
              <span className="gold-line mb-6" />
              <p className="leading-relaxed mb-8" style={{ color: "hsl(var(--primary-foreground) / 0.75)" }}>
                We bring the same engineering precision to jewellery design. From bridal sets to custom collections — intricate, production-ready designs blending tradition with modern CAD technology.
              </p>
              <Link to="/jewellery" className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-base">
                Explore Jewellery Design <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {jewelleryPreviews.map((img, i) => (
                <div key={i} className="rounded-lg overflow-hidden aspect-square">
                  <img src={img} alt={`Jewellery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-background text-center">
        <div className="container mx-auto px-6">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Get Started</span>
          <h2 className="section-title text-4xl md:text-5xl mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>
            Ready to Start Your <span className="gold-text">Project?</span>
          </h2>
          <span className="gold-line mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10 text-lg">
            Send us your enquiry and our sales team will respond within 24 hours with a tailored proposal.
          </p>
          <Link to="/contact" className="btn-gold inline-flex items-center gap-2 px-10 py-4 rounded text-base">
            Send an Enquiry <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
