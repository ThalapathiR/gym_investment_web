import { useState } from "react";
import { X, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface TrialWaiverModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TrialWaiverModal = ({ isOpen, onClose }: TrialWaiverModalProps) => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        emergencyContact: "",
        emergencyPhone: "",
        date: new Date().toISOString().split('T')[0],
        signature: "",
        acknowledge: false,
    });

    if (!isOpen) return null;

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
            date: new Date().toISOString().split('T')[0],
            signature: "",
            acknowledge: false,
        });
        setTimeout(onClose, 1500);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-md rounded-2xl border border-border shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-border p-6 flex items-center justify-between">
                    <div>
                        <h2 className="font-display text-3xl md:text-4xl text-foreground">
                            TRIAL WAIVER & <span className="text-gradient-secondary">RELEASE</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-2">Free trial session agreement</p>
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
                <div className="p-6 space-y-6">
                    {/* Waiver Text */}
                    <div className="card-glass bg-destructive/10 border-destructive/30 p-6 rounded-xl">
                        <div className="flex items-start gap-3 mb-4">
                            <AlertTriangle className="text-destructive flex-shrink-0 mt-1" size={24} />
                            <h3 className="font-display text-lg text-foreground">Important Legal Notice</h3>
                        </div>

                        <div className="space-y-3 text-muted-foreground font-body text-sm">
                            <p>
                                I understand that participation in physical exercise involves certain risks, including but not
                                limited to heart attacks, muscle strains, pulls or tears, broken bones, shin splints, heat
                                prostration, injuries to knees, lower back, foot, or other bodily injury.
                            </p>
                            <p>
                                I hereby waive and release GYM, its owners, employees, and trainers from any and all
                                liability for injuries or damages that may occur during my trial session. I am voluntarily
                                participating in this activity with full knowledge of the risks involved.
                            </p>
                            <p>
                                I certify that I am in good physical condition and do not suffer from any disability that
                                would prevent or limit my participation in this exercise program. I have consulted with a
                                physician if I have any concerns about my ability to participate.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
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
                                    Emergency Contact Name <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.emergencyContact}
                                    onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                    placeholder="Jane Doe"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-body text-muted-foreground mb-2">
                                    Emergency Contact Phone <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="tel"
                                    value={formData.emergencyPhone}
                                    onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                    placeholder="+1 (555) 000-0000"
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
                            <p className="text-xs text-muted-foreground mt-1">Type your full name to serve as your digital signature</p>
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
                                    I understand the risks involved and voluntarily agree to the terms stated above.
                                    <span className="text-destructive">*</span>
                                </span>
                            </label>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button type="submit" variant="hero" size="lg" className="flex-1">
                                Sign & Submit Waiver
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

export default TrialWaiverModal;
