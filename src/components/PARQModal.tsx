import { useState } from "react";
import { X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface PARQModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const PARQModal = ({ isOpen, onClose }: PARQModalProps) => {
    const { toast } = useToast();
    const [answers, setAnswers] = useState<{ [key: number]: string }>({});

    if (!isOpen) return null;

    const questions = [
        "Has your doctor ever said that you have a heart condition and that you should only do physical activity recommended by a doctor?",
        "Do you feel pain in your chest when you do physical activity?",
        "In the past month, have you had chest pain when you were not doing physical activity?",
        "Do you lose your balance because of dizziness or do you ever lose consciousness?",
        "Do you have a bone or joint problem that could be made worse by a change in your physical activity?",
        "Is your doctor currently prescribing drugs for your blood pressure or heart condition?",
        "Do you know of any other reason why you should not do physical activity?",
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (Object.keys(answers).length < questions.length) {
            toast({
                title: "Incomplete Form",
                description: "Please answer all questions before submitting.",
                variant: "destructive",
            });
            return;
        }

        const hasYes = Object.values(answers).some(answer => answer === "yes");

        if (hasYes) {
            toast({
                title: "Consultation Recommended",
                description: "Based on your answers, we recommend consulting with a physician before starting an exercise program.",
                variant: "default",
            });
        } else {
            toast({
                title: "PAR-Q Submitted!",
                description: "Thank you! You're cleared to begin your fitness journey.",
            });
        }

        setAnswers({});
        setTimeout(onClose, 2000);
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
                            PAR-Q <span className="text-gradient-secondary">QUESTIONNAIRE</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-2">Physical Activity Readiness Questionnaire</p>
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
                    {/* Disclaimer */}
                    <div className="card-glass bg-primary/10 border-primary/30 p-6 rounded-xl">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="text-primary flex-shrink-0 mt-1" size={24} />
                            <div>
                                <h3 className="font-display text-lg text-foreground mb-2">Important Information</h3>
                                <p className="text-sm text-muted-foreground font-body">
                                    This questionnaire is designed to help us understand your readiness for physical activity.
                                    Please answer each question honestly. If you answer YES to any question, consult with your
                                    physician before starting an exercise program.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {questions.map((question, index) => (
                            <div key={index} className="card-glass p-6 rounded-xl">
                                <p className="text-foreground font-body mb-4">
                                    <span className="font-display text-primary mr-2">{index + 1}.</span>
                                    {question}
                                </p>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name={`question-${index}`}
                                            value="yes"
                                            checked={answers[index] === "yes"}
                                            onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                                            className="w-4 h-4 text-primary focus:ring-primary"
                                            required
                                        />
                                        <span className="text-foreground font-body">Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name={`question-${index}`}
                                            value="no"
                                            checked={answers[index] === "no"}
                                            onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                                            className="w-4 h-4 text-primary focus:ring-primary"
                                            required
                                        />
                                        <span className="text-foreground font-body">No</span>
                                    </label>
                                </div>
                            </div>
                        ))}

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button type="submit" variant="hero" size="lg" className="flex-1">
                                Submit Questionnaire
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

export default PARQModal;
