import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";

const PackagesPage = () => {
    const navigate = useNavigate();

    const gymPlans = [
        { name: "Regular - 1 Month", price: "4,000", duration: "30 Days", features: ["Gym Access", "Cardio", "Strength"], popular: false },
        { name: "Regular - 2 Months", price: "8,000", duration: "60 Days", features: ["Gym Access", "Cardio", "Strength"], popular: false },
        { name: "Regular - 3 Months", price: "8,000", duration: "90 Days", features: ["Gym Access", "Cardio", "Strength", "Free Assessment"], popular: true },
        { name: "Regular - 4 Months", price: "5,500", duration: "120 Days", features: ["Gym Access", "Cardio", "Strength"], popular: false }, // User provided data
        { name: "Regular - 6 Months", price: "11,000", duration: "180 Days", features: ["Gym Access", "Cardio", "Strength", "Diet Plan"], popular: false },
        { name: "Regular - 8 Months", price: "11,000", duration: "240 Days", features: ["Gym Access", "Cardio", "Strength", "Diet Plan"], popular: false },
        { name: "Annual - 1 Year", price: "15,000", duration: "365 Days", features: ["Full Access", "Free PT Session", "Guest Passes", "Diet Plan"], popular: true },
        { name: "Family - 12 Months", price: "26,999", duration: "365 Days", features: ["Couple Access", "Full Benefits", "Priority Support"], popular: false },
        { name: "Regular - 16 Months", price: "15,000", duration: "480 Days", features: ["Extended Access", "Loyalty Benefits"], popular: false },
    ];

    const ptPlans = [
        { name: "PT - 1 Month", price: "6,500", duration: "30 Days", features: ["1-on-1 Coaching", "Custom Diet", "Progress Tracking"], popular: false },
        { name: "PT - 2 Months", price: "12,000", duration: "60 Days", features: ["1-on-1 Coaching", "Custom Diet", "Progress Tracking"], popular: false },
        { name: "PT - 3 Months", price: "16,999", duration: "90 Days", features: ["1-on-1 Coaching", "Advanced Diet", "Body Transformation"], popular: true },
        { name: "PT - 6 Months", price: "30,000", duration: "120 Days", features: ["Elite Coaching", "Competition Prep", "24/7 Support"], popular: false }, // Keeping "120 Days" as requested despite label "6 Months"
    ];

    const renderCard = (plan: any, index: number) => (
        <div
            key={index}
            className={`relative card-glass p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${plan.popular ? "border-primary/50 shadow-glow-primary lg:scale-105" : "border-border"
                }`}
        >
            {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-body uppercase tracking-wider">
                        Best Value
                    </span>
                </div>
            )}

            <div className="text-center mb-6">
                <h3 className="font-display text-2xl text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground font-body text-sm lowercase">{plan.duration}</p>
            </div>

            <div className="text-center mb-8">
                <div className="flex items-end justify-center gap-1">
                    <span className="text-muted-foreground text-xl">Rs.</span>
                    <span className={`font-display text-5xl ${plan.popular ? "text-primary" : "text-foreground"}`}>
                        {plan.price}
                    </span>
                </div>
            </div>

            <ul className="space-y-3 mb-8">
                {plan.features.map((feature: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 text-left justify-center lg:justify-start">
                        <Check size={16} className="text-primary flex-shrink-0" />
                        <span className="text-muted-foreground font-body text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
                onClick={() => navigate('/enquiry')}
            >
                Choose Plan
            </Button>
        </div>
    );

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="container-max mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                            OUR <span className="text-gradient-primary">PACKAGES</span>
                        </h1>
                        <p className="text-lg text-muted-foreground font-body">
                            Flexible plans designed for every fitness journey
                        </p>
                    </div>

                    {/* Gym Membership Section */}
                    <div className="mb-20 animate-fade-in-up delay-100">
                        <h2 className="font-display text-3xl text-center mb-10 text-foreground">Gym Membership</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                            {gymPlans.map((plan, index) => renderCard(plan, index))}
                        </div>
                    </div>

                    {/* PT Section */}
                    <div className="animate-fade-in-up delay-200">
                        <h2 className="font-display text-3xl text-center mb-10 text-foreground">Personal Training</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                            {ptPlans.map((plan, index) => renderCard(plan, index))}
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-16 text-center animate-fade-in-up delay-300">
                        <p className="text-muted-foreground font-body text-sm mb-6">
                            Need help choosing? Contact us for a free consultation.
                        </p>
                        <Button variant="outline" size="lg" onClick={() => navigate('/')}>
                            Back to Home
                        </Button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PackagesPage;
