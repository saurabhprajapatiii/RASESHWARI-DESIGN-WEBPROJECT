import Header from "@/components/Header";
import Footer from "@/components/Footer";
import jewelleryHero from "@/assets/jewellery-hero.jpg";
import jewellery1 from "@/assets/jewellery-1.jpg";
import jewellery2 from "@/assets/jewellery-2.jpg";
import jewellery3 from "@/assets/jewellery-3.jpg";
import jewellery4 from "@/assets/jewellery-4.jpg";
import { Gem, ArrowRight, CheckCircle, Star } from "lucide-react";

const collections = [
  { title: "Diamond Ring Collection", image: jewellery1, tag: "Rings", desc: "Intricate filigree and solitaire diamond ring designs crafted in gold, with full CAD specs." },
  { title: "Traditional Necklace Sets", image: jewellery2, tag: "Necklaces", desc: "Elaborate traditional Indian gold necklace designs with detailed gemstone placement layouts." },
  { title: "Drop Earring Collection", image: jewellery3, tag: "Earrings", desc: "Elegant drop and chandelier earring designs featuring faceted gemstones and gold settings." },
  { title: "Bangle & Bracelet Designs", image: jewellery4, tag: "Bangles", desc: "Traditional and contemporary bangle designs in 22k gold with enamel and stone inlay work." },
];

const specialties = [
  "Custom Bridal Jewellery Design",
  "Engagement & Wedding Rings",
  "Traditional Indian Gold Jewellery",
  "Contemporary Fashion Jewellery",
  "Gemstone & Diamond Settings",
  "3D Jewellery CAD Rendering",
  "Production-Ready Technical Drawings",
  "Prototype Development Support",
];

const testimonials = [
  { name: "Priya M.", role: "Bride", text: "Raseshwari Design created the most beautiful bridal set for my wedding. The attention to detail was extraordinary!" },
  { name: "Rohit Jewellers", role: "Jewellery Business", text: "We've been getting our custom collections designed here for 3 years. Excellent quality and quick turnaround." },
  { name: "Anita S.", role: "Client", text: "They transformed my grandmother's old jewellery design into a modern masterpiece. Absolutely recommend!" },
];

const JewelleryPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={jewelleryHero} alt="Jewellery Design" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(220 60% 8% / 0.92) 0%, hsl(220 60% 15% / 0.75) 100%)" }} />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center pt-24">
          <div className="inline-flex items-center gap-2 mb-6">
            <Gem size={18} style={{ color: "hsl(var(--gold))" }} />
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Artisan Jewellery Design</span>
          </div>
          <h1 className="section-title text-5xl md:text-7xl mt-2 mb-6 leading-tight" style={{ color: "hsl(var(--primary-foreground))" }}>
            Crafting <span className="gold-text">Beauty</span>
            <br />with Precision
          </h1>
          <span className="gold-line mx-auto mb-8" />
          <p className="text-xl max-w-2xl mx-auto leading-relaxed mb-10" style={{ color: "hsl(var(--primary-foreground) / 0.75)" }}>
            Bespoke jewellery design blending traditional Indian craftsmanship with modern CAD technology — from bridal collections to custom creations.
          </p>
          <a href="/contact" className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded text-base">
            Request Custom Design <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Collections */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Our Work</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>
              Featured <span className="gold-text">Collections</span>
            </h2>
            <span className="gold-line mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map(item => (
              <div key={item.title} className="service-card rounded-lg overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-hero opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 rounded text-xs font-rajdhani font-semibold uppercase"
                      style={{ background: "hsl(var(--gold))", color: "hsl(var(--gold-foreground))" }}>
                      {item.tag}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-rajdhani text-lg font-bold mb-2" style={{ color: "hsl(var(--primary))" }}>{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-24 relative overflow-hidden" style={{ background: "hsl(var(--primary))" }}>
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 40px)" }} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">What We Offer</span>
              <h2 className="section-title mt-2 mb-4 leading-tight" style={{ color: "hsl(var(--primary-foreground))" }}>
                Jewellery Design <span className="gold-text">Specialities</span>
              </h2>
              <span className="gold-line mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specialties.map(s => (
                  <div key={s} className="flex items-center gap-3">
                    <CheckCircle size={16} style={{ color: "hsl(var(--gold))", flexShrink: 0 }} />
                    <span className="text-sm" style={{ color: "hsl(var(--primary-foreground) / 0.8)" }}>{s}</span>
                  </div>
                ))}
              </div>
              <a href="/contact" className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded text-sm mt-8">
                Enquire Now <ArrowRight size={16} />
              </a>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img src={jewellery2} alt="Traditional jewellery" className="w-full h-96 object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Our Process</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>How We Create</h2>
            <span className="gold-line mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Consultation", desc: "Share your vision, style preferences, and budget. We guide you through design options." },
              { step: "02", title: "Concept Sketch", desc: "Our designers create initial sketches and mood boards tailored to your vision." },
              { step: "03", title: "3D CAD Design", desc: "Detailed 3D models with photorealistic renders for your approval before production." },
              { step: "04", title: "Final Drawings", desc: "Production-ready technical drawings delivered to your jeweller or workshop." },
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

      {/* Testimonials */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Client Love</span>
            <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>What Clients Say</h2>
            <span className="gold-line mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="service-card rounded-lg p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="hsl(var(--gold))" style={{ color: "hsl(var(--gold))" }} />)}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 text-sm italic">"{t.text}"</p>
                <div>
                  <div className="font-rajdhani font-bold" style={{ color: "hsl(var(--primary))" }}>{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JewelleryPage;
