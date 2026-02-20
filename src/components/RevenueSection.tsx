import sectionImg from "@/assets/section-revenue.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const RevenueSection = () => {
  const streams = [
    { num: 1, name: "Daily / Hourly Access", desc: "Walk-in pricing for non-members, guests, and trial visitors" },
    { num: 2, name: "Weekly Membership", desc: "Short-commitment plan — ideal for trial converts and transient users" },
    { num: 3, name: "Monthly Membership", desc: "Core recurring revenue — standard rolling access" },
    { num: 4, name: "Quarterly / Half-Yearly Plan", desc: "Discounted longer-term plans driving commitment and cash flow advance" },
    { num: 5, name: "Annual Membership", desc: "Best-value plan — highest LTV, star perks, and loyalty benefits" },
    { num: 6, name: "Wellness Service Packages", desc: "Steam, ice bath, spa, massage, acupuncture — sold as standalone or bundle add-ons" },
    { num: 7, name: "Specialist Consultations", desc: "Nutrition, physiotherapy, and therapy sessions billed separately or as premium add-ons" },
    { num: 8, name: "Nutrition Bar & Retail", desc: "Supplements, energy bars, health products — high-margin in-facility retail" },
    { num: 9, name: "Corporate Wellness Contracts", desc: "B2B bulk packages sold to companies, factories, and institutions" },
    { num: 10, name: "Events & Competitions", desc: "Member events, Tank tournaments, and wellness workshops ticketed to public" },
  ];

  return (
    <section id="revenue" className="section-padding bg-background" aria-labelledby="revenue-heading">
      {/* Section Banner */}
      <RevealSection direction="up">
        <div className="relative w-full h-72 md:h-96 mb-16 overflow-hidden container-max mx-auto">
          <img src={sectionImg} alt="Multiple revenue streams visualization" className="w-full h-full object-cover grayscale" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div>
              <span className="section-label">Revenue Model</span>
              <h2 id="revenue-heading" className="font-display text-5xl md:text-7xl text-foreground leading-none">
                10+ REVENUE<br /><span className="text-primary">STREAMS</span>
              </h2>
            </div>
          </div>
          <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-primary/50" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {streams.map((s, i) => (
            <RevealSection key={s.num} direction="up" delay={i * 60}>
              <div className="card-glass p-6 hover:bg-primary/5 transition-all duration-300 group bg-card h-full">
                <div className="flex items-start gap-4">
                  <span className="font-display text-4xl text-primary/20 group-hover:text-primary/60 transition-colors leading-none">{String(s.num).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-sm text-foreground uppercase tracking-wider mb-2 group-hover:text-primary transition-colors">{s.name}</h3>
                    <p className="text-foreground/50 font-body text-xs leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RevenueSection;
