import { X, Gift, Tag, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OffersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const OffersModal = ({ isOpen, onClose }: OffersModalProps) => {
  if (!isOpen) return null;

  const offers = [
    {
      title: "New Year Special",
      discount: "50% OFF",
      description: "Get 50% off on your first month membership. Limited time offer!",
      validUntil: "January 31, 2026",
      icon: Gift,
      color: "bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/50",
    },
    {
      title: "Refer a Friend",
      discount: "1 Month Free",
      description: "Refer a friend and get 1 month of membership absolutely free when they sign up.",
      validUntil: "Ongoing",
      icon: Users,
      color: "bg-gradient-to-br from-secondary/20 to-tertiary/20 border-secondary/50",
    },
    {
      title: "Student Discount",
      discount: "30% OFF",
      description: "Valid student ID required. Applicable on all membership plans.",
      validUntil: "Ongoing",
      icon: Tag,
      color: "bg-gradient-to-br from-tertiary/20 to-primary/20 border-tertiary/50",
    },
  ];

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
              LATEST <span className="text-gradient-primary">OFFERS</span>
            </h2>
            <p className="text-muted-foreground font-body mt-2">Don't miss out on these amazing deals!</p>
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
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <div
                key={index}
                className={`card-glass ${offer.color} p-6 rounded-xl transition-all duration-300 hover:scale-105`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-background/50 rounded-lg">
                    <Icon size={32} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-display text-2xl text-foreground">{offer.title}</h3>
                      <span className="font-display text-3xl text-primary whitespace-nowrap">{offer.discount}</span>
                    </div>
                    <p className="text-muted-foreground font-body mb-3">{offer.description}</p>
                    <p className="text-sm text-muted-foreground font-body">
                      Valid until: <span className="text-primary">{offer.validUntil}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-background/95 backdrop-blur-md border-t border-border p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="flex-1">
              Claim Offer
            </Button>
            <Button variant="outline" size="lg" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffersModal;
