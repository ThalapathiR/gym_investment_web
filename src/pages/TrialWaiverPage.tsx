import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const TrialWaiverPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        emergencyContact: "",
        emergencyPhone: "",
        signature: "",
        acknowledge: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.acknowledge) {
            toast({
                title: "Acknowledgment Required",
                description: "Please acknowledge that you have read and agree to the waiver terms.",
                variant: "destructive",
            });
            return;
        }

        toast({
            title: "Trial Waiver Submitted!",
            description: "Welcome to GYM! Your trial session is confirmed.",
        });

        setFormData({
            name: "",
            email: "",
            phone: "",
            emergencyContact: "",
            emergencyPhone: "",
            signature: "",
            acknowledge: false,
        });
        setTimeout(() => navigate('/'), 2000);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="container-max mx-auto px-4 md:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                            TRIAL WAIVER & <span className="text-gradient-secondary">RELEASE</span>
                        </h1>
                        <p className="text-lg text-muted-foreground font-body">Free trial session agreement</p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-8">
                        <div className="card-glass bg-destructive/10 border-destructive/30 p-6 rounded-xl animate-fade-in-up delay-100">
                            <div className="flex items-start gap-3 mb-4">
                                <AlertTriangle className="text-destructive flex-shrink-0 mt-1" size={24} />
                                <h2 className="font-display text-lg text-foreground">Important Legal Notice</h2>
                            </div>

                            <div className="space-y-3 text-muted-foreground font-body text-sm">
                                <p>I understand that participation in physical exercise involves certain risks, including injuries.</p>
                                <p>I hereby waive and release GYM from any and all liability for injuries or damages that may occur during my trial session.</p>
                                <p>I certify that I am in good physical condition and do not suffer from any disability that would prevent my participation.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="card-glass p-8 rounded-2xl space-y-6 animate-fade-in-up delay-200">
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
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Email <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Phone <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Emergency Contact <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.emergencyContact}
                                        onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        required
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-body text-muted-foreground mb-2">
                                        Emergency Contact Phone <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.emergencyPhone}
                                        onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-body text-muted-foreground mb-2">
                                    Digital Signature <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.signature}
                                    onChange={(e) => setFormData({ ...formData, signature: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground font-cursive text-xl"
                                    placeholder="Type your name as signature"
                                    required
                                />
                            </div>

                            <div className="card-glass p-4 rounded-lg">
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.acknowledge}
                                        onChange={(e) => setFormData({ ...formData, acknowledge: e.target.checked })}
                                        className="w-5 h-5 text-primary focus:ring-primary mt-0.5"
                                        required
                                    />
                                    <span className="text-sm text-muted-foreground font-body">
                                        I acknowledge that I have read and fully understand the waiver and release of liability.
                                        <span className="text-destructive">*</span>
                                    </span>
                                </label>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Button type="submit" variant="hero" size="lg" className="flex-1">
                                    Sign & Submit Waiver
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

export default TrialWaiverPage;
