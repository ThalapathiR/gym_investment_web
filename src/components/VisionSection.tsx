import { Eye, Target, Heart } from "lucide-react";
import sectionImg from "@/assets/section-vision.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const VisionSection = () => {
  return (
    <section id="vision" className="section-padding bg-card" aria-labelledby="vision-heading">
      <RevealSection direction="up">
        <div className="relative w-full h-72 md:h-96 mb-16 overflow-hidden container-max mx-auto">
          <img src={sectionImg} alt="Vision and mission" className="w-full h-full object-cover grayscale" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-card via-card/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div>
              <span className="section-label">Vision, Mission & Culture</span>
              <h2 id="vision-heading" className="font-display text-5xl md:text-7xl text-foreground leading-none">
                OUR<br /><span className="text-primary">PURPOSE</span>
              </h2>
            </div>
          </div>
          <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-primary/50" />
        </div>
      </RevealSection>

      <div className="container-max mx-auto">
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <RevealSection direction="left" delay={100}>
            <div className="card-glass p-8 border border-border hover:border-primary/50 hover:neon-border transition-all duration-300 group h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary flex items-center justify-center">
                  <Eye className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-3xl text-foreground">Vision</h3>
              </div>
              <p className="text-foreground/70 font-body leading-relaxed">
                To be India's most trusted and transformative Fitness & Wellness destination — a place where every member, regardless of budget, experiences a full luxury wellness journey, every single day.
              </p>
            </div>
          </RevealSection>

          <RevealSection direction="right" delay={200}>
            <div className="card-glass p-8 border border-border hover:border-primary/50 hover:neon-border transition-all duration-300 group h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-3xl text-foreground">Mission</h3>
              </div>
              <p className="text-foreground/70 font-body leading-relaxed">
                To make holistic health accessible — combining elite fitness training with world-class wellness therapies, clinical expertise, and a culture of community, discipline, and transformation.
              </p>
            </div>
          </RevealSection>
        </div>

        {/* Daily Pledge */}
        <RevealSection direction="scale" delay={300}>
          <div className="max-w-2xl mx-auto">
            <div className="card-glass p-10 border border-primary/30 relative overflow-hidden" style={{ boxShadow: '0 0 60px hsl(190 100% 50% / 0.08)' }}>
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <div className="flex items-center gap-3 mb-6 pl-4">
                <Heart className="w-5 h-5 text-primary" />
                <h3 className="font-display text-2xl text-foreground">The Daily Pledge</h3>
              </div>
              <p className="text-foreground font-body italic leading-relaxed text-lg pl-4">
                "I commit to my health, my goals, and my community.<br />
                I train with discipline, I recover with gratitude."
              </p>
              <p className="text-xs text-foreground/40 font-body uppercase tracking-[0.2em] mt-6 pl-4">
                Read aloud by all members at the start of each day
              </p>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default VisionSection;
