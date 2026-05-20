import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Clock, Award } from "lucide-react";
import heroImage from "@/assets/hero-window.jpg";

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="AKFA plastik derazalar"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AKFA rasmiy hamkori</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            WINDOL AKFA — 
            <span className="text-primary"> Ishonchli va sifatli</span> eshik romlar
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-background/80 mb-8 max-w-2xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
            AKFA plastik deraza va eshiklar — uzoq xizmat, zamonaviy dizayn, issiqlik va shovqindan mukammal himoya.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Button size="lg" onClick={scrollToContact} className="group">
              Bepul konsultatsiya
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="bg-background/10 border-background/30 text-background hover:bg-background/20 hover:text-background">
              Ishlarimizni ko'ring
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-background">5 yillik kafolat</p>
                <p className="text-xs text-background/70">Barcha mahsulotlarga</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-background">Tez o'rnatish</p>
                <p className="text-xs text-background/70">4-7 kun ichida</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-background">20+ yil tajriba</p>
                <p className="text-xs text-background/70">Professional usta</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
