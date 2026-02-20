import { Target, Users, Trophy, Clock } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Target,
      title: "Clear Goals",
      description: "Personalized fitness plans tailored to your unique objectives",
    },
    {
      icon: Users,
      title: "Community",
      description: "Join a supportive community that pushes you to be your best",
    },
    {
      icon: Trophy,
      title: "Results",
      description: "Proven methods that deliver real, lasting transformations",
    },
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Train on your schedule with round-the-clock gym access",
    },
  ];

  return (
    <section
      id="about"
      className="section-padding bg-background"
      aria-labelledby="about-heading"
    >
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block">
                About GYM
              </span>
              <h2
                id="about-heading"
                className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight"
              >
                WHERE <span className="text-gradient-primary">LEGENDS</span> ARE FORGED
              </h2>
            </div>

            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              GYM isn't just a fitness center—it's a sanctuary for those who refuse to settle. Founded on the belief that everyone has untapped potential, we've built a world-class facility equipped with cutting-edge technology and staffed by elite coaches who live and breathe fitness.
            </p>

            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              Our mission is simple: to help you rise above your limits and become the strongest version of yourself. Whether you're a beginner taking your first steps or an athlete pushing for peak performance, GYM is where your transformation begins.
            </p>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full bg-muted border-2 border-background flex items-center justify-center"
                  >
                    <span className="text-xs font-bold text-muted-foreground">
                      {i}
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <p className="font-body text-foreground font-semibold">5,000+ Members</p>
                <p className="text-sm text-muted-foreground">and counting</p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="card-glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
