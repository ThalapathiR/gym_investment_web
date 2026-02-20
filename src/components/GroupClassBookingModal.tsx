import { useState } from "react";
import { X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface GroupClassBookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const GroupClassBookingModal = ({ isOpen, onClose }: GroupClassBookingModalProps) => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        classType: "",
        preferredDate: "",
        preferredTime: "",
        notes: "",
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        toast({
            title: "Booking Confirmed!",
            description: `Your ${formData.classType} class has been booked. Check your email for details.`,
        });

        setFormData({
            name: "",
            email: "",
            phone: "",
            classType: "",
            preferredDate: "",
            preferredTime: "",
            notes: "",
        });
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
                            BOOK A <span className="text-gradient-secondary">CLASS</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-2">Reserve your spot in a group class</p>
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
                                Class Type <span className="text-destructive">*</span>
                            </label>
                            <select
                                value={formData.classType}
                                onChange={(e) => setFormData({ ...formData, classType: e.target.value })}
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                required
                            >
                                <option value="">Select a class type</option>
                                <option value="Yoga">Yoga</option>
                                <option value="CrossFit">CrossFit</option>
                                <option value="Boxing">Boxing</option>
                                <option value="HIIT">HIIT (High-Intensity Interval Training)</option>
                                <option value="Spin">Spin / Cycling</option>
                                <option value="Pilates">Pilates</option>
                                <option value="Zumba">Zumba</option>
                                <option value="Strength Training">Strength Training</option>
                            </select>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-body text-muted-foreground mb-2">
                                    Preferred Date <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="date"
                                    value={formData.preferredDate}
                                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                    min={new Date().toISOString().split('T')[0]}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-body text-muted-foreground mb-2">
                                    Preferred Time <span className="text-destructive">*</span>
                                </label>
                                <select
                                    value={formData.preferredTime}
                                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                                    required
                                >
                                    <option value="">Select time</option>
                                    <option value="6:00 AM">6:00 AM - Morning Rise</option>
                                    <option value="8:00 AM">8:00 AM - Early Bird</option>
                                    <option value="10:00 AM">10:00 AM - Mid-Morning</option>
                                    <option value="12:00 PM">12:00 PM - Lunch Hour</option>
                                    <option value="4:00 PM">4:00 PM - Afternoon</option>
                                    <option value="6:00 PM">6:00 PM - Evening Rush</option>
                                    <option value="8:00 PM">8:00 PM - Night Owl</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-body text-muted-foreground mb-2">
                                Additional Notes
                            </label>
                            <textarea
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none"
                                rows={3}
                                placeholder="Any special requirements or questions..."
                            />
                        </div>

                        <div className="card-glass bg-secondary/10 border-secondary/30 p-4 rounded-lg flex items-start gap-3">
                            <Calendar className="text-secondary flex-shrink-0 mt-0.5" size={20} />
                            <p className="text-sm text-muted-foreground font-body">
                                Class capacity is limited. You'll receive a confirmation email once your booking is processed.
                                Cancellations must be made 24 hours in advance.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button type="submit" variant="hero" size="lg" className="flex-1">
                                Book Class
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

export default GroupClassBookingModal;
