import { TrendingUp, Target, Layers, Shield } from "lucide-react";
import sectionImg from "@/assets/section-executive.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const ExecutiveSummary = () => {
  const highlights = [
    { icon: TrendingUp, title: "Scalable", description: "Replicable model ready for franchise expansion across Tier 1 & 2 cities" },
    { icon: Target, title: "High-Margin", description: "Multiple revenue streams with premium wellness service add-ons" },
    { icon: Layers, title: "Replicable", description: "One successful centre validates the blueprint for national rollout" },
    { icon: Shield, title: "Recession-Resilient", description: "Health & wellness spending remains strong across economic cycles" },
  ];

  return (
    <section id="executive-summary" className="section-padding bg-background relative overflow-hidden texture-grain" aria-labelledby="exec-heading">
      {/* Decorative Glow */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Banner */}
      <RevealSection direction="up">
        <div className="relative w-full h-80 md:h-[28rem] mb-24 overflow-hidden rounded-[2rem] container-max mx-auto border border-white/5">
          <img src={sectionImg} alt="Premium gym interior" className="w-full h-full object-cover grayscale opacity-60" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary" />
          <div className="absolute inset-0 flex items-center px-10 md:px-16">
            <div className="max-w-2xl">
              <span className="section-label">Executive Summary</span>
              <h2 id="exec-heading" className="font-display text-6xl md:text-8xl text-foreground leading-none uppercase tracking-tighter">
                THE INVESTMENT<br /><span className="text-primary">OPPORTUNITY</span>
              </h2>
            </div>
          </div>
          <div className="absolute top-10 right-10 w-24 h-24 border-t-2 border-r-2 border-primary/40 rounded-tr-3xl" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <RevealSection direction="left" delay={100}>
            <div className="space-y-6">
              <p className="text-base text-foreground/70 font-body leading-relaxed border-l-2 border-primary/30 pl-4">
                The global wellness industry is valued at over USD 5.6 trillion and growing. Yet, in India's rapidly expanding fitness market, there exists a significant gap: world-class, holistic wellness experiences are inaccessible to the everyday consumer.
              </p>
              <p className="text-base text-foreground/70 font-body leading-relaxed">
                This venture bridges that gap — building a fully integrated Gym, Fitness & Wellness Centre that combines high-performance fitness infrastructure with the complete range of therapeutic and restorative wellness services.
              </p>
              <div className="neon-border p-6">
                <p className="text-foreground font-body font-bold mb-2 uppercase tracking-wider text-sm">A first-of-its-kind Fitness + Wellness destination</p>
                <p className="text-foreground/70 font-body text-sm">
                  Complete luxury wellness experience — at an everyday gym membership price. <span className="text-primary font-semibold">Scalable. Replicable. High-margin. Recession-resilient.</span>
                </p>
              </div>
            </div>
          </RevealSection>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <RevealSection key={item.title} direction="scale" delay={index * 120}>
                <article className="card-glass p-8 rounded-[2rem] hover:border-primary/50 group border border-white/5 h-full">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-500">
                    <item.icon className="w-7 h-7 text-primary group-hover:text-background transition-colors duration-500" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl text-foreground mb-3 group-hover:text-primary transition-colors uppercase tracking-tight">{item.title}</h3>
                  <p className="text-foreground/60 font-body text-sm leading-relaxed">{item.description}</p>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExecutiveSummary;
