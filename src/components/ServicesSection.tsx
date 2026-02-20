import { Dumbbell, Heart, Zap, Users, Flame, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const services = [
    {
      icon: Dumbbell,
      title: "Strength Training",
      description: "Build muscle and power with our premium free weights and resistance equipment.",
      color: "primary",
    },
    {
      icon: Heart,
      title: "Cardio Zone",
      description: "State-of-the-art treadmills, bikes, and rowing machines for peak cardiovascular health.",
      color: "secondary",
    },
    {
      icon: Zap,
      title: "HIIT Classes",
      description: "High-intensity interval training sessions that torch calories and boost metabolism.",
      color: "tertiary",
    },
    {
      icon: Users,
      title: "Group Fitness",
      description: "Energizing group classes from yoga to spin, led by certified instructors.",
      color: "primary",
    },
    {
      icon: Flame,
      title: "CrossFit",
      description: "Functional fitness programming that prepares you for any physical challenge.",
      color: "secondary",
    },
    {
      icon: Brain,
      title: "Personal Training",
      description: "One-on-one coaching with expert trainers for accelerated results.",
      color: "tertiary",
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return { bg: "bg-primary/10", text: "text-primary", hover: "hover:border-primary/50" };
      case "secondary":
        return { bg: "bg-secondary/10", text: "text-secondary", hover: "hover:border-secondary/50" };
      case "tertiary":
        return { bg: "bg-tertiary/10", text: "text-tertiary", hover: "hover:border-tertiary/50" };
      default:
        return { bg: "bg-primary/10", text: "text-primary", hover: "hover:border-primary/50" };
    }
  };

  return (
    <section
      id="services"
      className="section-padding bg-card"
      aria-labelledby="services-heading"
    >
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block">
            Our Services
          </span>
          <h2
            id="services-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6"
          >
            TRAINING <span className="text-gradient-secondary">PROGRAMS</span>
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Whatever your fitness goal, we have the programs, equipment, and expertise to help you achieve it.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            return (
              <article
                key={service.title}
                className={`card-glass rounded-xl p-8 ${colors.hover} transition-all duration-300 group cursor-pointer`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-16 h-16 rounded-xl ${colors.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className={`w-8 h-8 ${colors.text}`} aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            Explore All Programs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
