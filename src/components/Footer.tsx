import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About Us", href: "#about" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Blog", href: "#" },
    ],
    programs: [
      { label: "Personal Training", href: "#services" },
      { label: "Group Classes", href: "#services" },
      { label: "CrossFit", href: "#services" },
      { label: "Nutrition", href: "#services" },
    ],
    support: [
      { label: "Contact Us", href: "#contact" },
      { label: "FAQ", href: "#" },
      { label: "Membership", href: "#pricing" },
      { label: "App Download", href: "#" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-card border-t border-border" role="contentinfo">
      {/* Neon top bar */}
      <div className="h-1 bg-primary w-full" />

      {/* Main Footer */}
      <div className="container-max mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6">
              <span className="font-display text-2xl text-primary tracking-widest">GYM</span>
            </a>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6 max-w-xs">
              Transform your body, ignite your spirit. India's first complete land-based wellness experience.
            </p>

            {/* Newsletter */}
            <div className="flex gap-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-input border border-border text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors"
                aria-label="Email for newsletter"
              />
              <button
                className="px-4 py-3 bg-primary text-primary-foreground hover:bg-primary/85 transition-colors"
                aria-label="Subscribe to newsletter"
              >
                <Mail size={18} />
              </button>
            </div>

            {/* Address */}
            <div className="mt-8 text-muted-foreground font-body text-xs leading-relaxed border-l-2 border-primary/30 pl-4">
              <p>3rd Floor, Srinivasha complex, 94, Avinashi Rd,</p>
              <p>opp. Chennai mobiles, Periyar Nagar,</p>
              <p>Coimbatore, Tamil Nadu 641004</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display text-lg text-foreground mb-4 tracking-wider">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground font-body text-sm hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg text-foreground mb-4 tracking-wider">Programs</h3>
            <ul className="space-y-3">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground font-body text-sm hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg text-foreground mb-4 tracking-wider">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground font-body text-sm hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg text-foreground mb-4 tracking-wider">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground font-body text-sm hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-max mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground font-body text-xs uppercase tracking-widest text-center md:text-left">
              © {currentYear} All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
