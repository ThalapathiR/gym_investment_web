import { X, Award, Briefcase, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TrainerModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TrainerModal = ({ isOpen, onClose }: TrainerModalProps) => {
    if (!isOpen) return null;

    const trainers = [
        {
            name: "Marcus Rodriguez",
            specialty: "Strength & Conditioning",
            experience: "12 years",
            certifications: ["NASM-CPT", "CSCS", "Olympic Weightlifting Coach"],
            achievements: [
                "Former Professional Athlete",
                "Trained 100+ Athletes",
                "Specialized in Sports Performance",
            ],
        },
        {
            name: "Sarah Chen",
            specialty: "Yoga & Wellness",
            experience: "8 years",
            certifications: ["RYT-500", "Certified Nutrition Coach", "Meditation Instructor"],
            achievements: [
                "International Yoga Alliance Certified",
                "Published Author on Holistic Health",
                "500+ Class Hours Taught",
            ],
        },
        {
            name: "Jake Thompson",
            specialty: "CrossFit & HIIT",
            experience: "10 years",
            certifications: ["CrossFit Level 3", "NSCA-CPT", "TRX Instructor"],
            achievements: [
                "Regional CrossFit Competitor",
                "Functional Fitness Specialist",
                "Injury Prevention Expert",
            ],
        },
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-md rounded-2xl border border-border shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-border p-6 flex items-center justify-between">
                    <div>
                        <h2 className="font-display text-3xl md:text-4xl text-foreground">
                            OUR <span className="text-gradient-secondary">TRAINERS</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-2">Meet our elite coaching team</p>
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
                    {trainers.map((trainer, index) => (
                        <div
                            key={index}
                            className="card-glass p-6 rounded-xl transition-all duration-300 hover:border-primary/50"
                        >
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Avatar Placeholder */}
                                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                                    <span className="font-display text-4xl text-primary-foreground">
                                        {trainer.name.split(' ').map(n => n[0]).join('')}
                                    </span>
                                </div>

                                {/* Trainer Info */}
                                <div className="flex-1">
                                    <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">
                                        {trainer.name}
                                    </h3>
                                    <div className="flex items-center gap-2 mb-4">
                                        <Star size={18} className="text-primary fill-primary" />
                                        <p className="text-lg text-primary font-body">{trainer.specialty}</p>
                                    </div>

                                    {/* Experience */}
                                    <div className="mb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Briefcase size={16} className="text-muted-foreground" />
                                            <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">
                                                Experience: <span className="text-foreground">{trainer.experience}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Certifications */}
                                    <div className="mb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Award size={16} className="text-muted-foreground" />
                                            <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">Certifications</p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {trainer.certifications.map((cert, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-primary/20 border border-primary/50 rounded-full text-xs font-body text-primary"
                                                >
                                                    {cert}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Achievements */}
                                    <div>
                                        <p className="font-body text-sm text-muted-foreground uppercase tracking-wider mb-2">
                                            Key Achievements
                                        </p>
                                        <ul className="space-y-1">
                                            {trainer.achievements.map((achievement, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <span className="text-primary mt-1">•</span>
                                                    <span className="text-muted-foreground font-body text-sm">{achievement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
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

export default TrainerModal;
