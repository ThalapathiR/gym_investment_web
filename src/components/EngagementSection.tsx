import { Star, Trophy, Zap } from "lucide-react";
import sectionImg from "@/assets/section-engagement.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const EngagementSection = () => {
  const ratings = [
    { type: "Facility Rating", purpose: "Members rate cleanliness, equipment, and environment — drives accountability and standards" },
    { type: "Coach Rating", purpose: "Transparent trainer performance feedback — incentivises trainer excellence" },
    { type: "Member Rating", purpose: "Peer and trainer recognition of member dedication — builds community" },
  ];

  const rewards = [
    "Weekly Top 5 and Monthly Top 5 performer recognition with tangible rewards",
    "Star accumulation system — more stars unlock discounts, perks, and exclusive privileges",
    "Weekly Tank Competitions — themed physical challenges that drive retention, excitement, and social sharing",
    "Surprise Tank rounds — unpredictable, viral-worthy in-gym events",
  ];

  return (
    <section id="engagement" className="section-padding bg-card" aria-labelledby="engage-heading">
      <RevealSection direction="up">
        <div className="relative w-full h-64 md:h-80 mb-16 overflow-hidden rounded-2xl container-max mx-auto">
          <img src={sectionImg} alt="Group fitness class energy" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-card via-card/55 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div>
              <span className="text-xs font-body uppercase tracking-widest text-primary mb-3 block font-semibold">Retention Engine</span>
              <h2 id="engage-heading" className="font-display text-4xl md:text-6xl text-foreground leading-tight">
                MEMBER <span className="text-primary">ENGAGEMENT</span>
              </h2>
            </div>
          </div>
          <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-primary/50" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Rating System */}
          <RevealSection direction="left" delay={100}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display text-2xl text-foreground">Rating System</h3>
              </div>
              <div className="space-y-4">
                {ratings.map((r, i) => (
                  <RevealSection key={r.type} direction="left" delay={i * 100}>
                    <div className="card-glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 border border-transparent">
                      <h4 className="font-display text-lg text-foreground mb-2">{r.type}</h4>
                      <p className="text-foreground/60 font-body text-sm">{r.purpose}</p>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </RevealSection>

          {/* Star Rewards */}
          <RevealSection direction="right" delay={100}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display text-2xl text-foreground">Star Rewards & Competitions</h3>
              </div>
              <div className="space-y-4">
                {rewards.map((r, i) => (
                  <RevealSection key={r} direction="right" delay={i * 100}>
                    <div className="card-glass rounded-xl p-6 flex items-start gap-3 hover:border-primary/30 transition-all duration-300 border border-transparent">
                      <Zap className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-foreground/70 font-body text-sm">{r}</p>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};

export default EngagementSection;
