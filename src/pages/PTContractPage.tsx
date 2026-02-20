import { useState } from "react";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const PTContractPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        date: new Date().toISOString().split('T')[0],
        signature: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.signature) {
            toast({
                title: "Missing Information",
                description: "Please fill in all required fields.",
                variant: "destructive",
            });
            return;
        }

        toast({
            title: "Contract Submitted!",
            description: "Your Personal Training contract has been submitted successfully.",
        });

        setFormData({ name: "", date: new Date().toISOString().split('T')[0], signature: "" });
        setTimeout(() => navigate('/'), 2000);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="container-max mx-auto px-4 md:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                            PERSONAL TRAINING <span className="text-gradient-primary">CONTRACT</span>
                        </h1>
                        <p className="text-lg text-muted- foreground font-body">
                            Terms and conditions for PT services
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-8">
                        <div className="card-glass p-8 rounded-2xl animate-fade-in-up delay-100">
                            <div className="flex items-center gap-3 mb-6">
                                <FileText className="text-primary" size={28} />
                                <h2 className="font-display text-2xl text-foreground">Contract Terms</h2>
                            </div>

                            <div className="space-y-4 text-muted-foreground font-body">
                                <p>This Personal Training Agreement is entered into between GYM and the client.</p>

                                <div className="space-y-2">
                                    <h3 className="text-foreground font-semibold text-lg">1. Services Provided</h3>
                                    <p>The Trainer agrees to provide personalized fitness training sessions, including workout planning and exercise instruction.</p>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-foreground font-semibold text-lg">2. Client Responsibilities</h3>
                                    <ul className="list-disc list-inside space-y-1 ml-2">
                                        <li>Arrive on time for scheduled sessions</li>
                                        <li>Follow trainer's instructions and safety guidelines</li>
                                        <li>Inform trainer of any health conditions or injuries</li>
                                    </ul>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-foreground font-semibold text-lg">3. Payment Terms</h3>
                                    <p>Payment is due at the beginning of each month. Cancellations must be made 24 hours in advance.</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="card-glass p-8 rounded-2xl space-y-6 animate-fade-in-up delay-200">
                            <h2 className="font-display text-2xl text-foreground mb-4">Digital Agreement</h2>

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
                                    <label className="block text-sm font-body text-muted-foreground mb-2">Date</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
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

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button type="submit" variant="hero" size="lg" className="flex-1">
                                    Sign & Submit
                                </Button>
                                <Button type="button" variant="outline" size="lg" onClick={() => navigate('/')}>
                                    Cancel
                                </Button>
                            </div>
                        </form>

                        <div className="text-center">
                            <Button variant="ghost" size="sm" className="gap-2">
                                <Download size={16} />
                                Download PDF Version
                            </Button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PTContractPage;
