import { X, Trophy, Shield, TrendingUp, Users, Layers, Star, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhyPreferModalProps {
  open: boolean;
  onClose: () => void;
}

const WhyPreferModal = ({ open, onClose }: WhyPreferModalProps) => {
  if (!open) return null;

  const reasons = [
    {
      icon: Globe,
      title: "First & Only in India",
      desc: "No existing gym or wellness centre in India offers the complete wellness stack — steam bath, ice bath, spa, holistic therapies, specialist clinics, AND a world-class gym floor under one roof. This is true blue ocean positioning.",
      highlight: "First Mover Advantage",
    },
    {
      icon: Layers,
      title: "10+ Revenue Streams",
      desc: "Beyond memberships — wellness add-ons, specialist consultations, nutrition retail, corporate B2B contracts, events, and competitions. Multiple income lines provide downside protection and revenue ceiling uplift.",
      highlight: "Diversified Income",
    },
    {
      icon: TrendingUp,
      title: "Explosive Market Timing",
      desc: "India's fitness & wellness market is projected to cross USD 30 billion by 2030. Urban consumers are spending MORE on health than ever before. This investment enters at the beginning of the growth curve.",
      highlight: "$30B Market by 2030",
    },
    {
      icon: Shield,
      title: "Recession-Resilient Model",
      desc: "Health and wellness spending historically holds strong across economic downturns. With pricing from ₹499 to ₹10,000+, the centre serves every income bracket — maximising total addressable market.",
      highlight: "All-Income Accessibility",
    },
    {
      icon: Users,
      title: "Built-In Retention Engine",
      desc: "The GYM Protocol, Star Rating System, Tank Competitions, and member tier progression aren't just engagement tools — they are retention locks that drive recurring revenue month after month.",
      highlight: "Community-Driven Stickiness",
    },
    {
      icon: Trophy,
      title: "Scalable & Franchise-Ready",
      desc: "The model is engineered to be replicated. One successful centre validates the operational blueprint for Tier 1 and Tier 2 cities across India. Franchise rights alone represent a significant exit multiplier.",
      highlight: "National Rollout Potential",
    },
    {
      icon: Star,
      title: "Premium Experience at Mass Price",
      desc: "Five-star spa therapies, luxury wellness treatments, professional clinical staff — delivered at an everyday gym price. The value perception is unmatched. Members feel privileged. Retention is organic.",
      highlight: "Unbeatable Value Proposition",
    },
    {
      icon: Zap,
      title: "Strong Operational DNA",
      desc: "Certified trainers, dedicated facility managers, housekeeping, security, clinical staff, and equipment maintenance teams. Operational excellence from Day 1 ensures trust, safety, and premium brand reputation.",
      highlight: "Professional Infrastructure",
    },
  ];

  const stats = [
    { value: "$5.6T", label: "Global Wellness Industry" },
    { value: "$30B", label: "India Market 2030" },
    { value: "10+", label: "Revenue Streams" },
    { value: "0", label: "Direct Competitors" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-primary/30 bg-card shadow-2xl"
        style={{ boxShadow: "0 0 60px hsl(25 100% 52% / 0.2)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border/50 p-6 md:p-8 flex items-start justify-between">
          <div>
            <span className="text-xs font-body uppercase tracking-widest text-primary mb-2 block">
              Investor Advantage
            </span>
            <h2 className="font-display text-3xl md:text-5xl text-foreground leading-tight">
              WHY PREFER <span className="text-gradient-primary">OUR GYM</span>
            </h2>
            <p className="text-muted-foreground font-body text-sm mt-2 max-w-xl">
              8 compelling reasons why this is India's most investable fitness & wellness opportunity right now.
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 flex-shrink-0 w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/30 border-b border-border/30">
          {stats.map((s) => (
            <div key={s.label} className="bg-card p-4 text-center">
              <p className="font-display text-2xl md:text-3xl text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Reasons Grid */}
        <div className="p-6 md:p-8 grid md:grid-cols-2 gap-5">
          {reasons.map((r, i) => (
            <article
              key={r.title}
              className="group rounded-xl border border-border/50 bg-background/50 p-6 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <r.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-display text-xl text-foreground">{r.title}</h3>
                  </div>
                  <span className="inline-block text-xs font-body uppercase tracking-wider text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full mb-3">
                    {r.highlight}
                  </span>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Footer */}
        <div className="sticky bottom-0 bg-card/95 backdrop-blur-sm border-t border-border/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground font-body text-sm text-center sm:text-left">
            <span className="text-foreground font-semibold">This is not just a gym.</span> This is India's first complete wellness destination — built for scale.
          </p>
          <div className="flex gap-3 flex-shrink-0">
            <Button
              variant="heroOutline"
              size="lg"
              onClick={onClose}
            >
              Close
            </Button>
            <Button
              variant="hero"
              size="lg"
              onClick={() => {
                onClose();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyPreferModal;
