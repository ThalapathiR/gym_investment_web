import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const PARQPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [answers, setAnswers] = useState<{ [key: number]: string }>({});

    const questions = [
        "Has your doctor ever said that you have a heart condition?",
        "Do you feel pain in your chest when you do physical activity?",
        "In the past month, have you had chest pain when not doing physical activity?",
        "Do you lose your balance because of dizziness?",
        "Do you have a bone or joint problem that could be made worse by physical activity?",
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

        toast({
            title: hasYes ? "Consultation Recommended" : "PAR-Q Submitted!",
            description: hasYes
                ? "Based on your answers, we recommend consult ing with a physician before starting."
                : "Thank you! You're cleared to begin your fitness journey.",
        });

        setAnswers({});
        setTimeout(() => navigate('/'), 2000);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="container-max mx-auto px-4 md:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                            PAR-Q <span className="text-gradient-secondary">QUESTIONNAIRE</span>
                        </h1>
                        <p className="text-lg text-muted-foreground font-body">
                            Physical Activity Readiness Questionnaire
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-6">
                        <div className="card-glass bg-primary/10 border-primary/30 p-6 rounded-xl animate-fade-in-up delay-100">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="text-primary flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <h2 className="font-display text-lg text-foreground mb-2">Important Information</h2>
                                    <p className="text-sm text-muted-foreground font-body">
                                        Answer each question honestly. If you answer YES to any question, consult with your physician before starting.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {questions.map((question, index) => (
                                <div key={index} className="card-glass p-6 rounded-xl animate-fade-in-up" style={{ animationDelay: `${(index + 2) * 100}ms` }}>
                                    <p className="text-foreground font-body mb-4">
                                        <span className="font-display text-primary mr-2">{index + 1}.</span>
                                        {question}
                                    </p>
                                    <div className="flex gap-6">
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

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Button type="submit" variant="hero" size="lg" className="flex-1">
                                    Submit Questionnaire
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

export default PARQPage;
