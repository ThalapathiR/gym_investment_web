import { School, GraduationCap, Building2, Factory, ShoppingBag } from "lucide-react";
import sectionImg from "@/assets/section-market.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const MarketOutreachSection = () => {
  const channels = [
    { icon: School, title: "School Programmes", desc: "After-school fitness workshops, holiday camps, and student health programmes" },
    { icon: GraduationCap, title: "College Tie-ups", desc: "Semester packages, sports integration, and campus ambassador referral schemes" },
    { icon: Building2, title: "Clubs & Associations", desc: "Corporate wellness partnerships and group membership packages" },
    { icon: Factory, title: "Factories & Industries", desc: "Bulk employee wellness packages — occupational health is a growing employer mandate" },
    { icon: ShoppingBag, title: "Malls & Hubs", desc: "Pop-up events, fitness kiosks, and promotional activations in high-footfall zones" },
  ];

  return (
    <section id="market-outreach" className="section-padding bg-background" aria-labelledby="outreach-heading">
      <RevealSection direction="up">
        <div className="relative w-full h-72 md:h-96 mb-16 overflow-hidden container-max mx-auto">
          <img src={sectionImg} alt="India fitness market growth" className="w-full h-full object-cover grayscale" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/55 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div>
              <span className="section-label">Market Outreach</span>
              <h2 id="outreach-heading" className="font-display text-5xl md:text-7xl text-foreground leading-none">
                COMMUNITY<br /><span className="text-primary">ENGAGEMENT</span>
              </h2>
              <p className="text-foreground/60 font-body mt-3 text-sm max-w-sm">Structured institutional and community outreach built into the model.</p>
            </div>
          </div>
          <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-primary/50" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {channels.map((ch, i) => (
            <RevealSection key={ch.title} direction="scale" delay={i * 100}>
              <article className="card-glass p-8 hover:neon-border transition-all duration-300 group border border-border">
                <div className="w-14 h-14 bg-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ch.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">{ch.title}</h3>
                <p className="text-foreground/60 font-body text-sm leading-relaxed">{ch.desc}</p>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketOutreachSection;
