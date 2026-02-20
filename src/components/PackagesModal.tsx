import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PackagesModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const PackagesModal = ({ isOpen, onClose }: PackagesModalProps) => {
    if (!isOpen) return null;

    const plans = [
        {
            name: "Basic",
            price: 29,
            period: "month",
            description: "Perfect for beginners starting their fitness journey",
            features: [
                "Gym floor access",
                "Basic equipment usage",
                "Locker room access",
                "Free fitness assessment",
                "Mobile app access",
            ],
            popular: false,
            color: "border-muted",
        },
        {
            name: "Pro",
            price: 59,
            period: "month",
            description: "For dedicated fitness enthusiasts seeking more",
            features: [
                "Everything in Basic",
                "Unlimited group classes",
                "Sauna & steam room",
                "1 personal training session/month",
                "Nutrition consultation",
                "Priority class booking",
                "Guest passes (2/month)",
            ],
            popular: true,
            color: "border-primary glow-primary",
        },
        {
            name: "Elite",
            price: 99,
            period: "month",
            description: "The ultimate training experience for serious athletes",
            features: [
                "Everything in Pro",
                "4 personal training sessions/month",
                "Custom meal plans",
                "Recovery lounge access",
                "Private locker",
                "Unlimited guest passes",
                "VIP member events",
                "24/7 trainer support",
            ],
            popular: false,
            color: "border-secondary",
        },
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-md rounded-2xl border border-border shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-border p-6 flex items-center justify-between">
                    <div>
                        <h2 className="font-display text-3xl md:text-4xl text-foreground">
                            OUR <span className="text-gradient-primary">PACKAGES</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-2">Choose the plan that fits your goals</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-accent rounded-full transition-colors"
                        aria-label="Close modal"
                    >
                        <X size={24} className="text-muted-foreground" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative card-glass ${plan.color} p-6 rounded-xl transition-all duration-300 ${plan.popular ? "scale-105" : ""
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-body uppercase tracking-wider">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="text-center mb-6">
                                    <h3 className="font-display text-2xl text-foreground mb-2">{plan.name}</h3>
                                    <p className="text-muted-foreground font-body text-sm">{plan.description}</p>
                                </div>

                                <div className="text-center mb-6">
                                    <div className="flex items-end justify-center gap-1">
                                        <span className="text-muted-foreground text-xl">$</span>
                                        <span className={`font-display text-5xl ${plan.popular ? "text-primary" : "text-foreground"}`}>
                                            {plan.price}
                                        </span>
                                        <span className="text-muted-foreground text-lg mb-2">/{plan.period}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-6">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.popular ? "bg-primary" : "bg-muted"
                                                }`}>
                                                <Check size={12} className={plan.popular ? "text-primary-foreground" : "text-muted-foreground"} />
                                            </div>
                                            <span className="text-muted-foreground font-body text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    variant={plan.popular ? "hero" : "outline"}
                                    className="w-full"
                                    size="lg"
                                >
                                    Select Plan
                                </Button>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-muted-foreground font-body text-sm mt-8">
                        All plans include a 7-day free trial. No commitment, cancel anytime.
                    </p>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-background/95 backdrop-blur-md border-t border-border p-6">
                    <Button variant="outline" size="lg" onClick={onClose} className="w-full sm:w-auto">
                        Close
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default PackagesModal;
