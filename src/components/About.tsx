import { Target, Users, Award, Clock } from "lucide-react";

const stats = [
  { icon: Award, value: "10+", label: "Years of Excellence" },
  { icon: Target, value: "200+", label: "Projects Completed" },
  { icon: Users, value: "50+", label: "Satisfied Clients" },
  { icon: Clock, value: "100%", label: "On-Time Delivery" },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden" style={{ background: "hsl(var(--primary))" }}>
      {/* Subtle pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 60px)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">
              About Us
            </span>
            <h2 className="section-title mt-2 mb-4 leading-tight" style={{ color: "hsl(var(--primary-foreground))" }}>
              Who is
              <br />
              <span className="gold-text">Raseshwari Design?</span>
            </h2>
            <span className="gold-line mb-6" />
            <p className="leading-relaxed mb-4" style={{ color: "hsl(var(--primary-foreground) / 0.75)" }}>
              Raseshwari Design is a dedicated engineering design firm specializing
              in Mechanical and Civil sectors. We partner with manufacturers,
              contractors, and industrial clients to deliver precise, compliant,
              and production-ready design documentation.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: "hsl(var(--primary-foreground) / 0.75)" }}>
              Our team of experienced engineers leverages modern CAD tools and
              industry best practices to translate your vision into detailed,
              actionable engineering drawings and reports — on time, every time.
            </p>

            <div className="flex flex-wrap gap-3">
              {["AutoCAD", "SolidWorks", "STAAD.Pro", "Revit", "ANSYS"].map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-1.5 rounded text-xs font-rajdhani font-semibold tracking-wider uppercase"
                  style={{
                    border: "1px solid hsl(var(--gold) / 0.4)",
                    color: "hsl(var(--gold))",
                    background: "hsl(var(--gold) / 0.07)",
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-lg p-6 text-center transition-all duration-300 hover:scale-105"
                  style={{
                    background: "hsl(var(--primary-foreground) / 0.05)",
                    border: "1px solid hsl(var(--gold) / 0.2)",
                  }}
                >
                  <Icon
                    className="mx-auto mb-3"
                    size={28}
                    style={{ color: "hsl(var(--gold))" }}
                  />
                  <div className="font-rajdhani text-3xl font-bold gold-text">{stat.value}</div>
                  <div
                    className="text-sm mt-1 tracking-wide"
                    style={{ color: "hsl(var(--primary-foreground) / 0.6)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
