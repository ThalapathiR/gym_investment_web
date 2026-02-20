import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const EnquiryPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        package: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        toast({
            title: "Enquiry Submitted!",
            description: "Thank you for your interest. We'll get back to you within 24 hours.",
        });

        setFormData({ name: "", email: "", phone: "", package: "", message: "" });
        setTimeout(() => navigate('/'), 2000);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="container-max mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                            MAKE AN <span className="text-gradient-primary">ENQUIRY</span>
                        </h1>
                        <p className="text-lg text-muted-foreground font-body">
                            Get information about our packages and services
                        </p>
                    </div>

                    {/* Form */}
                    <div className="max-w-3xl mx-auto">
                        <form onSubmit={handleSubmit} className="card-glass p-8 rounded-2xl space-y-6 animate-fade-in-up delay-100">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Full Name <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Email Address <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Phone Number <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        placeholder="+1 (555) 000-0000"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Package of Interest <span className="text-destructive">*</span>
                                    </label>
                                    <select
                                        value={formData.package}
                                        onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        required
                                    >
                                        <option value="">Select a package</option>
                                        <option value="basic">Basic - $29/month</option>
                                        <option value="pro">Pro - $59/month</option>
                                        <option value="elite">Elite - $99/month</option>
                                        <option value="personal-training">Personal Training</option>
                                        <option value="group-classes">Group Classes Only</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-body text-muted-foreground mb-2">
                                    Message / Questions
                                </label>
                                <textarea
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none"
                                    rows={5}
                                    placeholder="Tell us about your fitness goals or any questions you have..."
                                />
                            </div>

                            <div className="card-glass bg-primary/10 border-primary/30 p-4 rounded-lg flex items-start gap-3">
                                <Mail className="text-primary flex-shrink-0 mt-0.5" size={20} />
                                <p className="text-sm text-muted-foreground font-body">
                                    We'll respond to your enquiry within 24 hours. You can also call us directly at
                                    <span className="text-primary font-semibold"> +1-555-GYM-INFO</span>
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Button type="submit" variant="hero" size="lg" className="flex-1">
                                    Submit Enquiry
                                </Button>
                                <Button type="button" variant="outline" size="lg" onClick={() => navigate('/')}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default EnquiryPage;
