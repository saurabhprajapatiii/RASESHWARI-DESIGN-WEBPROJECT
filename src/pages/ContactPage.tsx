import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SERVICE_ID = "service_raseshwari";
const TEMPLATE_ID = "template_enquiry";
const PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";

type Status = "idle" | "sending" | "success" | "error";

const ContactPage = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    user_name: "",
    user_email: "",
    user_phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.user_name.trim() || form.user_name.trim().length < 2)
      newErrors.user_name = "Name must be at least 2 characters.";
    if (!form.user_email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.user_email = "Please enter a valid email address.";
    if (!form.message.trim() || form.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters.";
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current!, PUBLIC_KEY);
      setStatus("success");
      setForm({ user_name: "", user_email: "", user_phone: "", service: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 text-center relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, hsl(var(--gold)) 0px, hsl(var(--gold)) 1px, transparent 1px, transparent 60px)" }} />
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-rajdhani text-gold tracking-[0.2em] uppercase text-sm font-semibold">Get In Touch</span>
          <h1 className="section-title text-5xl md:text-6xl mt-2 mb-4" style={{ color: "hsl(var(--primary-foreground))" }}>
            Contact <span className="gold-text">Us</span>
          </h1>
          <span className="gold-line mx-auto mb-6" />
          <p className="text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "hsl(var(--primary-foreground) / 0.7)" }}>
            Send us your enquiry and our sales team will respond within 24 hours with a tailored proposal.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="font-rajdhani text-2xl font-bold mb-2" style={{ color: "hsl(var(--primary))" }}>Let's Start Your Project</h3>
                <span className="gold-line mb-4" />
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Whether you need mechanical drawings, civil designs, or bespoke jewellery — our expert team is ready to help. Fill in the form and we'll get back to you promptly.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: Phone, label: "Phone", value: "+91 XXXXX XXXXX" },
                  { icon: Mail, label: "Email", value: "info@raseshwaridesign.com" },
                  { icon: MapPin, label: "Location", value: "India" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "hsl(var(--gold) / 0.1)", border: "1px solid hsl(var(--gold) / 0.3)" }}>
                      <Icon size={18} style={{ color: "hsl(var(--gold))" }} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider font-rajdhani">{label}</div>
                      <div className="font-medium text-sm" style={{ color: "hsl(var(--primary))" }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Services offered */}
              <div className="service-card rounded-lg p-6">
                <h4 className="font-rajdhani font-bold text-sm uppercase tracking-wider mb-4 gold-text">Services Available</h4>
                {["Mechanical Design", "Civil & Structural", "CAD Drafting", "3D Modeling", "Jewellery Design"].map(s => (
                  <div key={s} className="flex items-center gap-2 text-sm mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    <span style={{ color: "hsl(var(--foreground))" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {status === "success" ? (
                <div className="service-card rounded-lg p-12 text-center">
                  <CheckCircle size={56} className="mx-auto mb-6" style={{ color: "hsl(var(--gold))" }} />
                  <h3 className="font-rajdhani text-3xl font-bold mb-3" style={{ color: "hsl(var(--primary))" }}>Enquiry Sent!</h3>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Thank you for reaching out. Our sales team has received your enquiry and will contact you within <strong>24 hours</strong> with a tailored proposal.
                  </p>
                  <button onClick={() => setStatus("idle")} className="btn-gold px-8 py-3 rounded text-sm">
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="service-card rounded-lg p-8 space-y-5">
                  <h3 className="font-rajdhani text-2xl font-bold mb-2" style={{ color: "hsl(var(--primary))" }}>Send Us an Enquiry</h3>
                  <span className="gold-line mb-6" />

                  {status === "error" && (
                    <div className="flex items-center gap-3 p-4 rounded-lg text-sm"
                      style={{ background: "hsl(var(--destructive) / 0.1)", border: "1px solid hsl(var(--destructive) / 0.3)", color: "hsl(var(--destructive))" }}>
                      <AlertCircle size={18} />
                      Failed to send. Please try again or email us directly.
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="user_name"
                        required
                        value={form.user_name}
                        onChange={handleChange}
                        maxLength={100}
                        className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                        style={{ borderColor: errors.user_name ? "hsl(var(--destructive))" : "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                        onFocus={e => (e.target.style.borderColor = "hsl(var(--gold))")}
                        onBlur={e => (e.target.style.borderColor = errors.user_name ? "hsl(var(--destructive))" : "hsl(var(--border))")}
                        placeholder="John Doe"
                      />
                      {errors.user_name && <p className="text-xs mt-1" style={{ color: "hsl(var(--destructive))" }}>{errors.user_name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="user_email"
                        required
                        value={form.user_email}
                        onChange={handleChange}
                        maxLength={255}
                        className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                        style={{ borderColor: errors.user_email ? "hsl(var(--destructive))" : "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                        onFocus={e => (e.target.style.borderColor = "hsl(var(--gold))")}
                        onBlur={e => (e.target.style.borderColor = errors.user_email ? "hsl(var(--destructive))" : "hsl(var(--border))")}
                        placeholder="john@company.com"
                      />
                      {errors.user_email && <p className="text-xs mt-1" style={{ color: "hsl(var(--destructive))" }}>{errors.user_email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="user_phone"
                        value={form.user_phone}
                        onChange={handleChange}
                        maxLength={20}
                        className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                        style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                        onFocus={e => (e.target.style.borderColor = "hsl(var(--gold))")}
                        onBlur={e => (e.target.style.borderColor = "hsl(var(--border))")}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                        Service Required
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background"
                        style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                      >
                        <option value="">Select a service</option>
                        <option value="Mechanical Design">Mechanical Design</option>
                        <option value="Civil Design">Civil & Structural Design</option>
                        <option value="CAD Drafting">CAD Drafting</option>
                        <option value="3D Modeling">3D Modeling</option>
                        <option value="Jewellery Design">Jewellery Design</option>
                        <option value="Multiple Services">Multiple Services</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-rajdhani uppercase tracking-wider mb-1.5 text-muted-foreground">
                      Message *
                    </label>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      maxLength={1000}
                      className="w-full px-4 py-2.5 rounded border text-sm outline-none transition-all duration-200 bg-background resize-none"
                      style={{ borderColor: errors.message ? "hsl(var(--destructive))" : "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                      onFocus={e => (e.target.style.borderColor = "hsl(var(--gold))")}
                      onBlur={e => (e.target.style.borderColor = errors.message ? "hsl(var(--destructive))" : "hsl(var(--border))")}
                      placeholder="Describe your project requirements, dimensions, materials, quantity, etc..."
                    />
                    <div className="flex justify-between mt-1">
                      {errors.message && <p className="text-xs" style={{ color: "hsl(var(--destructive))" }}>{errors.message}</p>}
                      <span className="text-xs text-muted-foreground ml-auto">{form.message.length}/1000</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-gold w-full py-3.5 rounded inline-flex items-center justify-center gap-2 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Enquiry to Sales Team
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-center text-muted-foreground">
                    We respond within 24 hours · Your information is kept private
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
