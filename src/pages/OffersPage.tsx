import { Gift, Tag, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";

const OffersPage = () => {
    const navigate = useNavigate();

    const offers = [
        {
            title: "New Year Special",
            discount: "50% OFF",
            description: "Start your year strong! Get half off your first month when you join this January.",
            validUntil: "January 31, 2026",
            icon: Gift,
            gradient: "from-blue-500/20 to-purple-500/20",
            border: "border-blue-500/30",
            textGradient: "text-gradient-primary"
        },
        {
            title: "Refer a Friend",
            discount: "1 Month Free",
            description: "Workout buddies make it easier. Refer a friend and you both get rewards.",
            validUntil: "Ongoing",
            icon: Users,
            gradient: "from-emerald-500/20 to-teal-500/20",
            border: "border-emerald-500/30",
            textGradient: "bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400"
        },
        {
            title: "Student Discount",
            discount: "30% OFF",
            description: "Valid student ID required. Applicable on all standard membership plans.",
            validUntil: "Ongoing",
            icon: Tag,
            gradient: "from-orange-500/20 to-red-500/20",
            border: "border-orange-500/30",
            textGradient: "bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400"
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="container-max mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                        <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block">
                            Limited Time Deals
                        </span>
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                            EXCLUSIVE <span className="text-gradient-primary">OFFERS</span>
                        </h1>
                        <p className="text-lg text-muted-foreground font-body">
                            Unlock special rates and start your fitness journey today.
                        </p>
                    </div>

                    {/* Offers Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
                        {offers.map((offer, index) => {
                            const Icon = offer.icon;
                            return (
                                <div
                                    key={index}
                                    className={`relative card-glass group p-8 rounded-3xl border ${offer.border} overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fade-in-up`}
                                    style={{ animationDelay: `${index * 150}ms` }}
                                >
                                    {/* Background Gradient Blob */}
                                    <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${offer.gradient} blur-3xl opacity-50 group-hover:opacity-70 transition-opacity`} />

                                    <div className="relative z-10">
                                        <div className="w-14 h-14 rounded-2xl bg-background/50 backdrop-blur-sm flex items-center justify-center mb-6 shadow-sm border border-white/10">
                                            <Icon size={28} className="text-foreground" />
                                        </div>

                                        <h3 className="font-display text-2xl text-foreground mb-2">{offer.title}</h3>

                                        <div className={`font-display text-5xl md:text-6xl py-4 ${offer.textGradient} transition-transform duration-300 group-hover:scale-105 origin-left`}>
                                            {offer.discount}
                                        </div>

                                        <p className="text-muted-foreground font-body mb-8 leading-relaxed">
                                            {offer.description}
                                        </p>

                                        <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                                            <div className="text-xs font-body text-muted-foreground">
                                                Valid until <br />
                                                <span className="font-semibold text-foreground">{offer.validUntil}</span>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                className="group-hover:translate-x-1 transition-transform p-0 hover:bg-transparent"
                                                onClick={() => navigate('/enquiry')}
                                            >
                                                Claim Offer <ArrowRight size={16} className="ml-2" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* CTA Section */}
                    <div className="relative rounded-3xl overflow-hidden p-12 text-center animate-fade-in-up delay-300">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 blur-xl" />
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="font-display text-3xl text-foreground mb-6">
                                Not sure which plan is right for you?
                            </h2>
                            <p className="text-muted-foreground font-body mb-8">
                                Explore our full range of packages or talk to our experts for a personalized recommendation.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button variant="hero" size="lg" onClick={() => navigate('/packages')}>
                                    View All Packages
                                </Button>
                                <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
                                    Contact Support
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OffersPage;
