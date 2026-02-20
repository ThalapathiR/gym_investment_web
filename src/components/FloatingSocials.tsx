
import { Instagram } from "lucide-react";

export const FloatingSocials = () => {
    // WhatsApp SVG Icon (since it's not in Lucide)
    const WhatsAppIcon = () => (
        <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white fill-white"
        >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
    );

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 animate-fade-in-up delay-600">
            {/* Instagram */}
            <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f09433] via-[#bc1888] to-[#2cc6cd] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl"
                aria-label="Visit our Instagram"
            >
                <Instagram className="text-white w-6 h-6" />
            </a>

            {/* WhatsApp */}
            <a
                href="https://wa.me/911234567890" // Placeholder number
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl"
                aria-label="Chat on WhatsApp"
            >
                <WhatsAppIcon />
            </a>
        </div>
    );
};
