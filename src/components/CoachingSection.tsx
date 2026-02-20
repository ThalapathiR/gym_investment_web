import { GraduationCap, Star, Users, MessageSquare, ShieldCheck, ClipboardCheck, MapPin, Trophy, Heart, Zap, Stethoscope } from "lucide-react";
import sectionImg from "@/assets/section-coaching.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const CoachingSection = () => {
  const onboardingSteps = [
    { text: "Initial counselling session with all assigned trainers — goals, health history, limitations", icon: MessageSquare },
    { text: "Personalised health and fitness recommendations tailored to each member", icon: ShieldCheck },
    { text: "Collection of feedback, suggestions, and expectations from the member", icon: ClipboardCheck },
    { text: "Full facility orientation — gym floor, spa, wellness services, nutrition bar", icon: MapPin },
    { text: "First milestone set, tracked, and reviewed at Week 2 check-in", icon: Trophy },
  ];

  const trainingTeam = [
    { text: "Paid, certified professional trainers — both male and female", icon: Users },
    { text: "Senior Trainers + Amateur Assistants + Apprentices", icon: GraduationCap },
    { text: "Specialist wellness practitioners: physiotherapist, dietitian, clinic therapist", icon: Stethoscope },
  ];

  const tiers = [
    { tier: "Junior", profile: "New to gym culture — under 6 months of consistent training. Full support, guided onboarding.", color: "tertiary" },
    { tier: "Senior", profile: "Established member — 6 months to 2 years. Mentors juniors, eligible for Tank competitions.", color: "primary" },
    { tier: "Super Senior", profile: "Veteran — 2+ years. Leadership role, star benefits, priority booking for wellness services.", color: "secondary" },
  ];

  const membershipValue = [
    { level: "Entry (₹499 tier)", desc: "Full counselling, feedback, and trainer attention from Day 1. Worth delivered in full. Pathway to upgrade embedded in the experience.", icon: Heart },
    { level: "Premium (₹10,000+)", desc: "Elevated, white-glove experience. Members feel privileged and valued — a wellness journey, not just a gym membership.", icon: Zap },
  ];

  return (
    <section id="coaching" className="section-padding bg-card" aria-labelledby="coaching-heading">
      <RevealSection direction="up">
        <div className="relative w-full h-64 md:h-80 mb-16 overflow-hidden rounded-2xl container-max mx-auto">
          <img src={sectionImg} alt="Professional gym coaching" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-card via-card/55 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div>
              <span className="text-xs font-body uppercase tracking-widest text-primary mb-3 block font-semibold">Coaching & Member Journey</span>
              <h2 id="coaching-heading" className="font-display text-4xl md:text-6xl text-foreground leading-tight">
                THE MEMBER <span className="text-primary">PROTOCOL</span>
              </h2>
              <p className="text-foreground/70 font-body mt-2 text-sm">Every new joiner goes through a mandatory, structured onboarding journey.</p>
            </div>
          </div>
          <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-primary/50" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        {/* Professional Training Team */}
        <RevealSection direction="left" delay={100}>
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground">Professional Training Team</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {trainingTeam.map((t, i) => (
                <RevealSection key={t.text} direction="up" delay={i * 80}>
                  <div className="card-glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 border border-white/5 group">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <t.icon className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-foreground/70 font-body text-sm leading-relaxed">{t.text}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Onboarding */}
        <RevealSection direction="right" delay={100}>
          <div className="mb-16">
            <h3 className="font-display text-2xl text-foreground mb-6">New Member Onboarding</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {onboardingSteps.map((step, i) => (
                <RevealSection key={i} direction="up" delay={i * 80}>
                  <div className="card-glass rounded-xl p-6 flex flex-col gap-4 hover:border-primary/50 transition-all duration-300 border border-white/5 group h-full">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:neon-border transition-all">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <span className="font-display text-4xl text-primary/10 group-hover:text-primary/20 transition-colors">0{i + 1}</span>
                    </div>
                    <p className="text-foreground/70 font-body text-sm leading-relaxed">{step.text}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Membership Value */}
        <RevealSection direction="up" delay={100}>
          <div className="mb-16">
            <h3 className="font-display text-2xl text-foreground mb-6">Membership Value Philosophy</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {membershipValue.map((mv, i) => (
                <RevealSection key={mv.level} direction="scale" delay={i * 120}>
                  <div className="card-glass rounded-2xl p-8 border-l-4 border-l-primary hover:neon-border transition-all duration-500 group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <mv.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h4 className="font-display text-2xl text-foreground">{mv.level}</h4>
                    </div>
                    <p className="text-foreground/60 font-body text-base leading-relaxed">{mv.desc}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Member Tiers */}
        <RevealSection direction="up" delay={100}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground">Member Tiers (By Experience, Not Age)</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {tiers.map((tier, i) => (
                <RevealSection key={tier.tier} direction="scale" delay={i * 120}>
                  <div className="rounded-xl p-6 border border-primary/20 bg-primary/5 hover:border-primary/40 hover:neon-border transition-all duration-300">
                    <h4 className="font-display text-xl text-foreground mb-3">{tier.tier}</h4>
                    <p className="text-foreground/60 font-body text-sm leading-relaxed">{tier.profile}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default CoachingSection;
