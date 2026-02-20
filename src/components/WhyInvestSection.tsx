import { TrendingUp, Crosshair, Layers, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import WhyPreferModal from "@/components/WhyPreferModal";
import { RevealSection } from "@/hooks/useScrollReveal";

const WhyInvestSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const reasons = [
    {
      icon: TrendingUp,
      title: "Market Opportunity",
      desc: "India's fitness & wellness market is projected to cross USD 30 billion by 2030. Urban consumers are spending more on health than ever before.",
      num: "01",
    },
    {
      icon: Crosshair,
      title: "No Direct Competition",
      desc: "No existing gym or wellness centre in India offers the complete wellness stack. This is a blue ocean positioning — first mover advantage is massive.",
      num: "02",
    },
    {
      icon: Layers,
      title: "Multiple Revenue Streams",
      desc: "10+ revenue lines — memberships, wellness add-ons, specialist services, nutrition retail, B2B corporate contracts, and events.",
      num: "03",
    },
    {
      icon: Rocket,
      title: "Scalable & Replicable",
      desc: "Once operational, the model can be franchised or replicated across Tier 1 and Tier 2 cities. A single successful centre validates the blueprint for national expansion.",
      num: "04",
    },
  ];

  return (
    <>
      <section id="why-invest" className="section-padding bg-background relative overflow-hidden texture-grain" aria-labelledby="invest-heading">
        {/* Decorative Glow */}
        <div className="absolute top-[30%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="container-max mx-auto">
          {/* Header */}
          <RevealSection direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-border pb-12">
              <div>
                <span className="text-xs font-body uppercase tracking-[0.3em] text-primary font-semibold mb-3 block">The Case for Investment</span>
                <h2 id="invest-heading" className="font-display text-6xl md:text-8xl lg:text-9xl text-foreground leading-[0.8] uppercase tracking-tighter">
                  WHY<br /><span className="text-primary">INVEST</span>
                </h2>
              </div>
              <p className="text-foreground/60 font-body max-w-sm text-sm leading-relaxed">
                A first-of-its-kind opportunity in India's booming wellness sector. Scalable. Proven. High-margin.
              </p>
            </div>
          </RevealSection>

          <div className="grid md:grid-cols-2 gap-px bg-border mb-16">
            {reasons.map((r, i) => (
              <RevealSection key={r.title} direction={i % 2 === 0 ? "left" : "right"} delay={i * 100}>
                <article className="card-glass p-8 hover:bg-primary/5 transition-all duration-300 group bg-card h-full">
                  <div className="flex items-start gap-6">
                    <span className="font-display text-5xl text-primary/20 group-hover:text-primary/60 transition-colors leading-none flex-shrink-0">{r.num}</span>
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <r.icon className="w-5 h-5 text-primary" />
                        <h3 className="font-display text-2xl text-foreground group-hover:text-primary transition-colors">{r.title}</h3>
                      </div>
                      <p className="text-foreground/60 font-body text-sm leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>

          {/* CTA */}
          <RevealSection direction="scale" delay={200}>
            <div className="relative overflow-hidden border border-white/10 p-16 rounded-[3rem] max-w-4xl mx-auto backdrop-blur-xl card-glass" style={{ boxShadow: 'var(--shadow-premium)' }}>
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/40 rounded-tl-[3rem]" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/40 rounded-br-[3rem]" />
              <div className="absolute top-8 right-8 w-24 h-24 stripe-diagonal opacity-10" />

              <div className="text-center">
                <h3 className="font-display text-5xl md:text-7xl text-foreground mb-6 leading-none uppercase tracking-tighter">
                  LET'S BUILD THIS<br /><span className="text-primary">TOGETHER.</span>
                </h3>
                <p className="text-foreground/70 font-body mb-10 max-w-xl mx-auto text-base leading-relaxed border-t border-white/5 pt-8">
                  "This is not just a gym. This is India's first complete land-based wellness experience."
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Button variant="default" className="h-16 px-10 rounded-full text-lg font-bold hover:scale-105 transition-all duration-300"
                    onClick={() => setModalOpen(true)}
                    style={{ boxShadow: 'var(--shadow-neon)' }}>
                    Why Prefer Our Gym?
                  </Button>
                  <Button variant="heroOutline" size="xl" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                    Get in Touch →
                  </Button>
                </div>
                <p className="text-[10px] text-foreground/30 font-body mt-12 uppercase tracking-[0.4em] font-bold">
                  Confidential Investor Document — All Rights Reserved.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      <WhyPreferModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default WhyInvestSection;
