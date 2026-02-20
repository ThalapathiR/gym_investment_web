import { Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import EditableImage from "@/components/EditableImage";
import { useState, useEffect } from "react";
import { imageStore } from "@/lib/imageStore";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const TrainerPage = () => {
    const navigate = useNavigate();
    const [trainerImages, setTrainerImages] = useState<{ [key: string]: string }>({});

    const trainers = [
        {
            id: "marcus",
            name: "Marcus Rodriguez",
            role: "Head Coach",
            specialty: "Strength & Conditioning",
            experience: "12 years",
            image: trainer1,
            bio: "Marcus specializes in building raw strength and athletic performance. His holistic approach combines powerlifting techniques with functional movement.",
            instagram: "#",
            linkedin: "#",
            certifications: ["NASM-CPT", "CSCS", "Olympic Weightlifting Coach"],
            achievements: [
                "Former Professional Athlete",
                "Trained 100+ Athletes",
                "Specialized in Sports Performance",
            ],
        },
        {
            id: "sarah",
            name: "Sarah Chen",
            role: "Yoga Instructor",
            specialty: "Yoga & Wellness",
            experience: "8 years",
            image: trainer2,
            bio: "Sarah brings peace and balance to GYM. Her classes focus on mindfulness, flexibility, and recovery for high-intensity athletes.",
            instagram: "#",
            linkedin: "#",
            certifications: ["RYT-500", "Certified Nutrition Coach", "Meditation Instructor"],
            achievements: [
                "International Yoga Alliance Certified",
                "Published Author on Holistic Health",
                "500+ Class Hours Taught",
            ],
        },
        {
            id: "jake",
            name: "Jake Thompson",
            role: "HIIT Specialist",
            specialty: "CrossFit & HIIT",
            experience: "10 years",
            image: trainer3,
            bio: "Jake pushes limits. Known for his high-energy HIIT sessions and CrossFit expertise, he helps members achieve peak metabolic conditioning.",
            instagram: "#",
            linkedin: "#",
            certifications: ["CrossFit Level 3", "NSCA-CPT", "TRX Instructor"],
            achievements: [
                "Regional CrossFit Competitor",
                "Functional Fitness Specialist",
                "Injury Prevention Expert",
            ],
        },
    ];

    // Load trainer images
    useEffect(() => {
        const trainerImgs = imageStore.getImagesByCategory('trainer');
        const imageMap: { [key: string]: string } = {};
        trainers.forEach(trainer => {
            const img = trainerImgs.find(i => i.name.toLowerCase().includes(trainer.id));
            if (img) {
                imageMap[trainer.id] = img.url;
            }
        });
        setTrainerImages(imageMap);
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="container-max mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                            OUR <span className="text-gradient-secondary">TRAINERS</span>
                        </h1>
                        <p className="text-lg text-muted-foreground font-body">
                            Meet our elite coaching team of certified professionals
                        </p>
                    </div>

                    {/* Trainers Grid - New Design */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {trainers.map((trainer, index) => (
                            <article
                                key={trainer.id}
                                className="group relative overflow-hidden rounded-2xl card-glass"
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                {/* Image */}
                                <div className="relative aspect-[3/4] overflow-hidden">
                                    <EditableImage
                                        src={trainer.image}
                                        alt={trainer.name}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Overlay - pointer-events-none to allow clicking the image for editing if needed, 
                                        but typically the overlay is visual. If we want image edit on click, we need the EditableImage to capture it.
                                        Since EditableImage is below this overlay div, we must make this overlay pointer-events-none.
                                    */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent pointer-events-none" />

                                    {/* Specialty Badge */}
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-body uppercase tracking-wider">
                                            {trainer.specialty}
                                        </span>
                                    </div>

                                    {/* Social Links */}
                                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                        <a
                                            href={trainer.instagram}
                                            className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                                            aria-label={`${trainer.name}'s Instagram`}
                                        >
                                            <Instagram size={18} />
                                        </a>
                                        <a
                                            href={trainer.linkedin}
                                            className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                                            aria-label={`${trainer.name}'s LinkedIn`}
                                        >
                                            <Linkedin size={18} />
                                        </a>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
                                    <h3 className="font-display text-2xl text-foreground mb-1">
                                        {trainer.name}
                                    </h3>
                                    <p className="text-primary font-body text-sm uppercase tracking-wider mb-3">
                                        {trainer.role}
                                    </p>
                                    <p className="text-muted-foreground font-body text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        {trainer.bio}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* CTA Section */}
                    <div className="mt-16 text-center animate-fade-in-up delay-300">
                        <Button variant="outline" size="lg" onClick={() => navigate('/')}>
                            Back to Home
                        </Button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default TrainerPage;
