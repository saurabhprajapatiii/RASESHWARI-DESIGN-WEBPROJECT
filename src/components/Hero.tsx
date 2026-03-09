import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Engineering design background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        {/* geometric accent lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gold/10" />
          <div className="absolute top-3/4 left-0 w-full h-px bg-gold/10" />
          <div className="absolute bottom-0 left-1/4 w-px h-full bg-gold/10" />
          <div className="absolute bottom-0 right-1/4 w-px h-full bg-gold/10" />
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 pt-24">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-up" style={{ animationDelay: "0.1s", opacity: 0 }}>
            <span className="h-px w-8 bg-gradient-gold inline-block" />
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">
              Mechanical · Civil · Jewellery Design
            </span>
          </div>

          {/* Heading */}
          <h1
            className="section-title text-5xl md:text-7xl leading-tight mb-6 animate-fade-up"
            style={{ animationDelay: "0.25s", opacity: 0, color: "hsl(var(--primary-foreground))" }}
          >
            Engineering
            <br />
            <span className="gold-text">Precision.</span>
            <br />
            Built to Last.
          </h1>

          {/* Sub */}
          <p
            className="text-lg md:text-xl font-inter mb-10 max-w-xl leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.45s", opacity: 0, color: "hsl(var(--primary-foreground) / 0.75)" }}
          >
            Raseshwari Design delivers expert design solutions for Mechanical,
            Civil, and Jewellery industries — from concept to production-ready
            drawings with uncompromising accuracy.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: "0.6s", opacity: 0 }}
          >
            <Link
              to="/services"
              className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-base"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="btn-outline-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-base"
              style={{ color: "hsl(var(--gold))", borderColor: "hsl(var(--gold))" }}
            >
              Get a Free Quote
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div
          className="mt-20 grid grid-cols-3 gap-6 max-w-xl animate-fade-up"
          style={{ animationDelay: "0.75s", opacity: 0 }}
        >
          {[
            { value: "10+", label: "Years Experience" },
            { value: "200+", label: "Projects Delivered" },
            { value: "50+", label: "Happy Clients" },
          ].map((stat) => (
            <div key={stat.label} className="text-center border-r border-gold/20 last:border-0 pr-4 last:pr-0">
              <div className="font-rajdhani text-3xl font-bold gold-text">{stat.value}</div>
              <div className="text-xs tracking-wider uppercase mt-1" style={{ color: "hsl(var(--primary-foreground) / 0.55)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce"
        style={{ color: "hsl(var(--gold))" }}
      >
        <span className="text-xs tracking-widest uppercase font-rajdhani" style={{ color: "hsl(var(--primary-foreground) / 0.5)" }}>Scroll</span>
        <ChevronDown size={20} />
      </a>
    </section>
  );
};

export default Hero;
