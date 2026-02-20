import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealSection } from "@/hooks/useScrollReveal";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: [
        "3rd Floor, Srinivasha complex, 94, Avinashi Rd",
        "opp. Chennai mobiles, Periyar Nagar",
        "Sri Nagar, Hope College, Peelamedu",
        "Coimbatore, Tamil Nadu 641004",
      ],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+1 (555) GYM-INFO", "+1 (555) 000-0000"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@gym-info.com", "membership@gym-info.com"],
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 5AM - 11PM", "Sat-Sun: 6AM - 10PM"],
    },
  ];

  return (
    <section id="contact" className="section-padding bg-background" aria-labelledby="contact-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block font-semibold">
              Get In Touch
            </span>
            <h2 id="contact-heading" className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
              START YOUR <span className="text-primary">JOURNEY</span>
            </h2>
            <p className="text-lg text-foreground/60 font-body">
              Ready to transform? Visit us today or get in touch to schedule your free trial.
            </p>
          </div>
        </RevealSection>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((item, i) => (
                <RevealSection key={item.title} direction="up" delay={i * 100}>
                  <div className="card-glass rounded-xl p-6 hover:border-primary/50 hover:neon-border transition-all duration-300 border border-transparent h-full">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl text-foreground mb-2">{item.title}</h3>
                    {item.details.map((detail, index) => (
                      <p key={index} className="text-foreground/60 font-body text-sm">{detail}</p>
                    ))}
                  </div>
                </RevealSection>
              ))}
            </div>

            <RevealSection direction="up" delay={200}>
              <form className="card-glass rounded-xl p-8 space-y-6 border border-border" aria-label="Contact form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-body text-foreground/60 mb-2">Name</label>
                    <input type="text" id="name" name="name" className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground font-body focus:outline-none focus:border-primary transition-colors" placeholder="Your name" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-body text-foreground/60 mb-2">Email</label>
                    <input type="email" id="email" name="email" className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground font-body focus:outline-none focus:border-primary transition-colors" placeholder="your@email.com" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-body text-foreground/60 mb-2">Message</label>
                  <textarea id="message" name="message" rows={4} className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground font-body focus:outline-none focus:border-primary transition-colors resize-none" placeholder="How can we help you?" required />
                </div>
                <Button type="submit" variant="default" size="lg" className="w-full" style={{ boxShadow: 'var(--shadow-neon)' }}>
                  Send Message
                </Button>
              </form>
            </RevealSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
