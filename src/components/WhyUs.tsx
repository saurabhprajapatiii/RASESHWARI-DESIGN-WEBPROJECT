import { CheckCircle, Zap, Shield, HeadphonesIcon, FileText, Users } from "lucide-react";

const reasons = [
  {
    icon: CheckCircle,
    title: "Precision Engineering",
    description: "Every drawing and design document is crafted with meticulous attention to industry standards and tolerances.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Efficient workflows and dedicated teams ensure your projects are delivered on schedule without compromising quality.",
  },
  {
    icon: Shield,
    title: "Industry Compliance",
    description: "All designs adhere to relevant IS, ASME, and international standards for complete regulatory compliance.",
  },
  {
    icon: FileText,
    title: "Complete Documentation",
    description: "We provide comprehensive drawing packages including BOMs, specifications, and revision-ready CAD files.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description: "Our engineers bring 10+ years of hands-on industry experience across diverse mechanical and civil projects.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Ongoing client support through every project phase — from initial consultation to final design approval.",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-muted/40">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">
            Why Choose Us
          </span>
          <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>
            The Raseshwari Advantage
          </h2>
          <span className="gold-line mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="service-card rounded-lg p-8 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "hsl(var(--gold) / 0.12)" }}
                >
                  <Icon size={22} style={{ color: "hsl(var(--gold))" }} />
                </div>
                <h3
                  className="font-rajdhani text-xl font-bold mb-2"
                  style={{ color: "hsl(var(--primary))" }}
                >
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
