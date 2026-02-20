import { useState } from "react";
import { X, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface PTContractModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const PTContractModal = ({ isOpen, onClose }: PTContractModalProps) => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        date: new Date().toISOString().split('T')[0],
        signature: "",
    });

    if (!isOpen) return null;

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
                            PERSONAL TRAINING <span className="text-gradient-primary">CONTRACT</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-2">Terms and conditions for PT services</p>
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
                    <div className="card-glass p-6 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <FileText className="text-primary" size={24} />
                            <h3 className="font-display text-xl text-foreground">Contract Terms</h3>
                        </div>

                        <div className="space-y-4 text-muted-foreground font-body text-sm">
                            <p>
                                This Personal Training Agreement ("Agreement") is entered into between GYM ("Trainer")
                                and the undersigned client ("Client").
                            </p>

                            <div className="space-y-2">
                                <h4 className="text-foreground font-semibold">1. Services Provided</h4>
                                <p>
                                    The Trainer agrees to provide personalized fitness training sessions, including workout planning,
                                    exercise instruction, and general fitness guidance.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-foreground font-semibold">2. Client Responsibilities</h4>
                                <ul className="list-disc list-inside space-y-1 ml-2">
                                    <li>Arrive on time for scheduled sessions</li>
                                    <li>Follow trainer's instructions and safety guidelines</li>
                                    <li>Inform trainer of any health conditions or injuries</li>
                                    <li>Maintain appropriate gym attire and hygiene</li>
                                </ul>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-foreground font-semibold">3. Payment Terms</h4>
                                <p>
                                    Payment is due at the beginning of each month for monthly packages or per session for
                                    individual training sessions. Cancellations must be made 24 hours in advance.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-foreground font-semibold">4. Liability</h4>
                                <p>
                                    Client acknowledges that physical exercise involves risk of injury. Client agrees to assume
                                    all risks and release GYM from any liability for injuries sustained during training.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-foreground font-semibold">5. Termination</h4>
                                <p>
                                    Either party may terminate this agreement with 7 days written notice. No refunds will be
                                    provided for unused sessions in monthly packages.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="card-glass p-6 rounded-xl space-y-4">
                        <h3 className="font-display text-xl text-foreground mb-4">Digital Agreement</h3>

                        <div>
                            <label className="block text-sm font-body text-muted-foreground mb-2">
                                Full Name <span className="text-destructive">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                placeholder="Enter your full name"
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

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button type="submit" variant="hero" size="lg" className="flex-1">
                                Sign & Submit
                            </Button>
                            <Button type="button" variant="outline" size="lg" onClick={onClose}>
                                Cancel
                            </Button>
                        </div>
                    </form>

                    {/* Download Option */}
                    <div className="text-center">
                        <Button variant="ghost" size="sm" className="gap-2">
                            <Download size={16} />
                            Download PDF Version
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PTContractModal;
