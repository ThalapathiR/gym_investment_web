import { Thermometer, Shield, UtensilsCrossed, Sparkles } from "lucide-react";
import { RevealSection } from "@/hooks/useScrollReveal";

const OperationsSection = () => {
  const sections = [
    {
      icon: Thermometer,
      title: "Environment & Ambience",
      color: "primary",
      items: [
        "Air conditioning maintained at a consistent 22°C, alternated every hour for air freshness",
        "Gym floor, spa, and common areas kept to 5-star cleanliness standards",
      ],
    },
    {
      icon: Sparkles,
      title: "Equipment & Hygiene Protocol",
      color: "tertiary",
      items: [
        "All equipment switched ON only during use — switched OFF immediately after",
        "Every item returned to its designated place after use",
        "Clean workout attire mandatory; hand sanitiser stations throughout the floor",
        "Zero noise pollution — no dropping or slamming of weights",
      ],
    },
    {
      icon: UtensilsCrossed,
      title: "Nutrition Bar & Refreshments",
      color: "secondary",
      items: [
        "Hydration stations with clean drinking water at all times",
        "On-site nutrition bar: energy drinks, health supplements, eggs, sprouts, energy bars",
        "Dietitian-approved menu aligned with member health goals",
      ],
    },
    {
      icon: Shield,
      title: "Safety & Security",
      color: "primary",
      items: [
        "Full CCTV coverage — gym floor, spa areas, corridors, entry/exit, and car park",
        "First Aid kit stocked with: fever tablets, painkillers, bandages, antiseptic",
        "Heart Attack Saver Pack (AED / CPR emergency kit) — mandatory and accessible",
        "Toilets and dressing rooms monitored and maintained — zero tolerance for suspicious activity",
      ],
    },
  ];

  const getColor = (c: string) => {
    if (c === "primary") return { bg: "bg-primary/10", text: "text-primary", dot: "bg-primary" };
    if (c === "secondary") return { bg: "bg-primary/5", text: "text-foreground", dot: "bg-foreground/40" };
    return { bg: "bg-primary/5", text: "text-primary", dot: "bg-primary/60" };
  };

  return (
    <section id="operations" className="section-padding bg-background" aria-labelledby="ops-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block font-semibold">
              Operations Standards
            </span>
            <h2 id="ops-heading" className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
              PREMIUM <span className="text-primary">EXPERIENCE</span>
            </h2>
            <p className="text-lg text-foreground/60 font-body">
              A premium wellness destination must deliver a premium experience at every touchpoint. The following operational standards are non-negotiable.
            </p>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, i) => {
            const colors = getColor(section.color);
            return (
              <RevealSection key={section.title} direction={i % 2 === 0 ? "left" : "right"} delay={i * 100}>
                <article className="card-glass rounded-xl p-8 hover:border-primary/30 transition-all duration-300 border border-transparent">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center`}>
                      <section.icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <h3 className="font-display text-xl text-foreground">{section.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full ${colors.dot} mt-2 flex-shrink-0`} />
                        <p className="text-foreground/60 font-body text-sm leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OperationsSection;
