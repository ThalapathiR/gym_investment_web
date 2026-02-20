import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Summary", href: "executive-summary" },
    { label: "Wellness", href: "wellness-services" },
    { label: "Fitness", href: "fitness-services" },
    { label: "Operations", href: "operations" },
    { label: "Revenue", href: "revenue" },
    { label: "Why Invest", href: "why-invest" },
    // { label: "Contact", href: "contact" },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-2" : "bg-transparent py-4"}`}>
      <nav className="container-max mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 group">
            <span className="font-display text-2xl text-primary tracking-widest">GYM</span>
          </button>

          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary transition-all duration-300 font-bold relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button variant="default" className="rounded-full px-8 hover:glow-primary transition-all duration-300" onClick={() => scrollTo("why-invest")}
              style={{ boxShadow: 'var(--shadow-neon)' }}>
              Invest Now
            </Button>
          </div>

          <button className="lg:hidden text-foreground p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 rounded-2xl overflow-hidden bg-background/95 backdrop-blur-xl border border-white/10 animate-scale-in">
            <ul className="flex flex-col py-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="block w-full text-center py-4 px-4 font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors font-bold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="px-8 pt-6">
                <Button variant="default" className="w-full rounded-full" onClick={() => scrollTo("why-invest")}>
                  Invest Now
                </Button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
