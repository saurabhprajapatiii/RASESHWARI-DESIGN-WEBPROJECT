import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We will get back to you shortly.");
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">
            Get In Touch
          </span>
          <h2 className="section-title mt-2 mb-4" style={{ color: "hsl(var(--primary))" }}>
            Contact Us
          </h2>
          <span className="gold-line mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h3 className="font-rajdhani text-2xl font-bold mb-4" style={{ color: "hsl(var(--primary))" }}>
              Let's Start Your Project
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Have a project in mind? Reach out to us and our team will get back
              to you within 24 hours with a tailored proposal.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: "Phone", value: "+91 XXXXX XXXXX" },
                { icon: Mail, label: "Email", value: "info@raseshwaridesign.com" },
                { icon: MapPin, label: "Location", value: "India" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "hsl(var(--gold) / 0.1)", border: "1px solid hsl(var(--gold) / 0.3)" }}
                  >
                    <Icon size={18} style={{ color: "hsl(var(--gold))" }} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-rajdhani">{label}</div>
                    <div className="font-medium" style={{ color: "hsl(var(--primary))" }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="service-card rounded-lg p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                  style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                  onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                  onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                  style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                  onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                  onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                  style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                  onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                  onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                  Service Required
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                  style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                >
                  <option value="">Select a service</option>
                  <option value="mechanical">Mechanical Design</option>
                  <option value="civil">Civil Design</option>
                  <option value="both">Both</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                Message *
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background resize-none"
                style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                placeholder="Describe your project requirements..."
              />
            </div>

            <button
              type="submit"
              className="btn-gold w-full py-3 rounded inline-flex items-center justify-center gap-2 text-sm font-semibold"
            >
              Send Message
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
