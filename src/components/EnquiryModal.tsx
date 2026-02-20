import { useState } from "react";
import { X, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface EnquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const EnquiryModal = ({ isOpen, onClose }: EnquiryModalProps) => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        package: "",
        message: "",
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        toast({
            title: "Enquiry Submitted!",
            description: "Thank you for your interest. We'll get back to you within 24 hours.",
        });

        setFormData({ name: "", email: "", phone: "", package: "", message: "" });
        setTimeout(onClose, 1500);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-md rounded-2xl border border-border shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-border p-6 flex items-center justify-between">
                    <div>
                        <h2 className="font-display text-3xl md:text-4xl text-foreground">
                            MAKE AN <span className="text-gradient-primary">ENQUIRY</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-2">Get information about our packages</p>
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
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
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

                        <div className="grid md:grid-cols-2 gap-4">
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
                                rows={4}
                                placeholder="Tell us about your fitness goals or any questions you have..."
                            />
                        </div>

                        <div className="card-glass bg-primary/10 border-primary/30 p-4 rounded-lg flex items-start gap-3">
                            <Mail className="text-primary flex-shrink-0 mt-0.5" size={20} />
                            <p className="text-sm text-muted-foreground font-body">
                                We'll respond to your enquiry within 24 hours. You can also call us directly at
                                <span className="text-primary"> +1-555-GYM-INFO</span>
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button type="submit" variant="hero" size="lg" className="flex-1">
                                Submit Enquiry
                            </Button>
                            <Button type="button" variant="outline" size="lg" onClick={onClose}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EnquiryModal;
