import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import { ArrowRight, Cpu, Building2, Gem } from "lucide-react";

const team = [
  { name: "Founder & Lead Engineer", role: "15+ years in Mechanical & Civil Design", initials: "RD" },
  { name: "Senior CAD Designer", role: "Expert in SolidWorks & AutoCAD", initials: "SR" },
  { name: "Structural Engineer", role: "Specialist in Civil & Foundation Design", initials: "AK" },
  { name: "Jewellery Design Head", role: "Custom Jewellery & Bridal Collections", initials: "PM" },
];

const milestones = [
  { year: "2013", event: "Raseshwari Design founded with focus on Mechanical CAD" },
  { year: "2015", event: "Expanded into Civil & Structural design services" },
  { year: "2018", event: "Launched dedicated Jewellery Design division" },
  { year: "2021", event: "Crossed 150+ completed projects across India" },
  { year: "2024", event: "200+ projects delivered, 50+ satisfied clients" },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 40px)",
          }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Our Story</span>
          <h1 className="section-title text-5xl md:text-6xl mt-2 mb-4" style={{ color: "hsl(var(--primary-foreground))" }}>
            About <span className="gold-text">Raseshwari Design</span>
          </h1>
          <span className="gold-line mx-auto mb-6" />
          <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "hsl(var(--primary-foreground) / 0.7)" }}>
            A trusted engineering design partner delivering precision, creativity, and expertise across Mechanical, Civil, and Jewellery design sectors.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Cpu, title: "Mechanical & CAD", desc: "Complete mechanical design, 3D modeling, and fabrication drawings for industrial clients." },
              { icon: Building2, title: "Civil & Structural", desc: "Site layouts, structural drawings, foundation designs, and construction documentation." },
              { icon: Gem, title: "Jewellery Design", desc: "Custom jewellery design, CAD rendering, and production-ready technical drawings." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="service-card rounded-lg p-8 text-center group">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: "hsl(var(--gold) / 0.1)", border: "1px solid hsl(var(--gold) / 0.3)" }}>
                  <Icon size={24} style={{ color: "hsl(var(--gold))" }} />
                </div>
                <h3 className="font-rajdhani text-xl font-bold mb-2" style={{ color: "hsl(var(--primary))" }}>{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About + WhyUs sections reused */}
      <About />
      <WhyUs />

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Our Journey</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>Milestones</h2>
            <span className="gold-line mx-auto" />
          </div>
          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-px" style={{ background: "hsl(var(--gold) / 0.2)" }} />
            {milestones.map((m, i) => (
              <div key={m.year} className={`flex gap-8 mb-10 items-center ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                  <div className="service-card rounded-lg p-5 inline-block">
                    <div className="font-rajdhani text-xl font-bold gold-text mb-1">{m.year}</div>
                    <p className="text-sm text-muted-foreground">{m.event}</p>
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full flex-shrink-0 z-10 border-2 border-gold"
                  style={{ background: "hsl(var(--gold) / 0.3)" }} />
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Our People</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>Meet the Team</h2>
            <span className="gold-line mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="service-card rounded-lg p-8 text-center group">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 font-rajdhani font-bold text-xl bg-gradient-gold group-hover:scale-105 transition-transform duration-300"
                  style={{ color: "hsl(var(--gold-foreground))" }}>
                  {member.initials}
                </div>
                <h4 className="font-rajdhani font-bold text-base mb-1" style={{ color: "hsl(var(--primary))" }}>{member.name}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ background: "hsl(var(--primary))" }}>
        <div className="container mx-auto px-6">
          <h2 className="section-title text-3xl mb-4" style={{ color: "hsl(var(--primary-foreground))" }}>
            Ready to start your project?
          </h2>
          <p className="mb-8 text-lg" style={{ color: "hsl(var(--primary-foreground) / 0.65)" }}>
            Let's turn your vision into precise, production-ready designs.
          </p>
          <a href="/contact" className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-base">
            Get a Free Quote <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
