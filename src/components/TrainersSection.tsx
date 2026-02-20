import { Instagram, Linkedin } from "lucide-react";
import { RevealSection } from "@/hooks/useScrollReveal";
import EditableImage from "./EditableImage";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const TrainersSection = () => {
  const trainers = [
    {
      name: "Marcus Steel",
      role: "Head Strength Coach",
      image: trainer1,
      bio: "15+ years of experience in competitive powerlifting and functional training.",
      specialty: "Strength & Power",
      instagram: "#",
      linkedin: "#",
    },
    {
      name: "Sarah Jenkins",
      role: "Fitness Director",
      image: trainer2,
      bio: "Former Olympic athlete turned fitness innovator, specializing in performance training.",
      specialty: "Athletic Performance",
      instagram: "#",
      linkedin: "#",
    },
    {
      name: "Jake Torres",
      role: "HIIT Specialist",
      image: trainer3,
      bio: "CrossFit Games competitor and certified nutrition coach with a passion for transformation.",
      specialty: "CrossFit & HIIT",
      instagram: "#",
      linkedin: "#",
    },
  ];

  return (
    <section
      id="trainers"
      className="section-padding bg-background"
      aria-labelledby="trainers-heading"
    >
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block">
            Meet Your Coaches
          </span>
          <h2
            id="trainers-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6"
          >
            ELITE <span className="text-gradient-tertiary">TRAINERS</span>
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Our certified coaches bring decades of combined experience to help you reach your peak potential.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <article
              key={trainer.name}
              className="group relative overflow-hidden rounded-2xl card-glass"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <EditableImage src={trainer.image} alt={`${trainer.name} - ${trainer.role} at GYM`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                {/* Specialty Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-body uppercase tracking-wider">
                    {trainer.specialty}
                  </span>
                </div>

                {/* Social Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
              <div className="absolute bottom-0 left-0 right-0 p-6">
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
      </div>
    </section>
  );
};

export default TrainersSection;
