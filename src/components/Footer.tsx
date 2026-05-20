import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Biz haqimizda", href: "#about" },
    { label: "Xizmatlar", href: "#services" },
    { label: "Afzalliklar", href: "#why-us" },
    { label: "Ishlarimiz", href: "#gallery" },
    { label: "Aloqa", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">W</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-background leading-tight">WINDOL</span>
                <span className="text-xs text-primary font-semibold -mt-1">AKFA</span>
              </div>
            </div>
            <p className="text-background/70 mb-4 max-w-sm">
              Sifat va ishonch kafolati. AKFA plastik deraza va eshiklar — zamonaviy dizayn va uzoq xizmat.
            </p>
            <div className="flex gap-3">
              <a
                href="https://t.me/windolakfa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors"
              >
                <Send className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/998 97-428-66-55"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-background mb-4">Sahifalar</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-background/70 hover:text-primary transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-background mb-4">Aloqa</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+998 97-428-66-55" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4" />
                  +998 97-428-66-55
                </a>
              </li>
              <li>
                <a href="mailto:info@windolakfa.uz" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                  <Mail className="w-4 h-4" />
                  info@windolakfa.uz
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-background/70">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  Toshkent viloyati., Olmaliq shahar
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {currentYear} WINDOL AKFA. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-background/50 text-sm">
            AKFA rasmiy hamkori
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
