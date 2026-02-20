import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const PricingSection = () => {
  const plans = [
    {
      name: "Regular - 1 Month",
      price: "4,000",
      period: "month",
      description: "Perfect for beginners starting their fitness journey",
      features: [
        "Gym floor access",
        "Cardio & Strength equipment",
        "Locker room access",
        "Free fitness assessment",
        "Mobile app access",
      ],
      popular: false,
      color: "muted",
    },
    {
      name: "Regular - 3 Months",
      price: "8,000",
      period: "3 months",
      description: "Commit to your transformation with quarterly goals",
      features: [
        "Everything in Monthly",
        "Unlimited group classes",
        "Steam room access",
        "Free diet consultation",
        "Priority support",
        "Guest passes (2/month)",
      ],
      popular: true,
      color: "primary",
    },
    {
      name: "Annual - 1 Year",
      price: "15,000",
      period: "year",
      description: "The ultimate value for long-term fitness success",
      features: [
        "Everything in Quarterly",
        "Free Personal Training session",
        "Custom diet plans",
        "Recovery lounge access",
        "Private locker option",
        "Unlimited guest passes",
        "Free merchandise pack",
      ],
      popular: false,
      color: "secondary",
    },
  ];

  return (
    <section
      id="pricing"
      className="section-padding bg-background relative overflow-hidden texture-grain"
      aria-labelledby="pricing-heading"
    >
      {/* Decorative Glow */}
      <div className="absolute top-[30%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block">
            Membership Plans
          </span>
          <h2
            id="pricing-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6"
          >
            INVEST IN <span className="text-primary">YOURSELF</span>
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Choose the plan that fits your goals. All memberships include access to our state-of-the-art facility.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`relative rounded-[2rem] p-10 transition-all duration-500 overflow-hidden ${plan.popular
                ? "card-glass border-primary/50 shadow-primary/20 scale-105 lg:scale-110 z-10"
                : "card-glass border-white/5"
                }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-body uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <div className="text-center mb-6">
                <h3 className="font-display text-2xl text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-end justify-center gap-1">
                  <span className="text-muted-foreground text-2xl">Rs.</span>
                  <span className={`font-display text-5xl ${plan.popular ? "text-primary" : "text-foreground"}`}>
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground text-sm mb-1">/{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8" aria-label={`${plan.name} plan features`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.popular ? "bg-primary" : "bg-muted"
                      }`}>
                      <Check size={12} className={plan.popular ? "text-primary-foreground" : "text-muted-foreground"} />
                    </div>
                    <span className="text-muted-foreground font-body text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
                size="lg"
              >
                Get Started
              </Button>
            </article>
          ))}
        </div>

        {/* Additional Info */}
        <p className="text-center text-muted-foreground font-body text-sm mt-12">
          All plans include a 7-day free trial. No commitment, cancel anytime.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
