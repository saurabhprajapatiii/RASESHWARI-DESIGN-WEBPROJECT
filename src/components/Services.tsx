import mechanicalImg from "@/assets/mechanical-service.jpg";
import civilImg from "@/assets/civil-service.jpg";

const services = [
  {
    title: "Mechanical Design",
    image: mechanicalImg,
    description:
      "Comprehensive mechanical engineering design services including machine component design, assembly drawings, 3D modeling, and detailed manufacturing documentation.",
    offerings: [
      "Machine Component Design",
      "Assembly & Fabrication Drawings",
      "3D CAD Modeling (SolidWorks / AutoCAD)",
      "Bill of Materials (BOM)",
      "Stress & Load Analysis",
      "Piping & Layout Design",
    ],
  },
  {
    title: "Civil Design",
    image: civilImg,
    description:
      "End-to-end civil engineering design solutions — structural drawings, site layouts, infrastructure planning, and construction documentation for industrial and commercial projects.",
    offerings: [
      "Structural Design & Drawings",
      "Site Layout & Planning",
      "Foundation Design",
      "Industrial Building Design",
      "Road & Infrastructure Planning",
      "Construction Documentation",
    ],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">
            What We Do
          </span>
          <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>
            Our Core Services
          </h2>
          <span className="gold-line mx-auto" />
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            We specialize in delivering precise, industry-grade design solutions
            tailored to your engineering requirements.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.title} className="service-card rounded-lg overflow-hidden">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-hero opacity-40" />
                <div className="absolute bottom-4 left-6">
                  <h3 className="font-rajdhani text-2xl font-bold" style={{ color: "hsl(var(--gold))" }}>
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.offerings.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      <span style={{ color: "hsl(var(--foreground))" }}>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded text-sm mt-8"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
