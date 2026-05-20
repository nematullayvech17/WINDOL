import { Square, DoorOpen, Building2, Ruler } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ServicesSection = () => {
  const services = [
    {
      icon: Square,
      title: "Yasaladigan materiallarimiz",
      description: "Yuqori sifatli Engelber,Termo,Akfa. Issiqlik saqlash va shovqindan himoya qilish xususiyatlariga ega.",
    },
    {
      icon: DoorOpen,
      title: "AKFA eshiklar",
      description: "Kirish va ichki eshiklar — zamonaviy dizayn, mustahkam konstruksiya va uzoq muddat xizmat qilish kafolati.",
    },
    {
      icon: Building2,
      title: "Alyuminiy vitraj sistemalari",
      description: "Ofislar, do'konlar va zamonaviy binolar uchun alyuminiy vitraj va fasad sistemalari loyihalash va o'rnatish.",
    },
    {
      icon: Ruler,
      title: "O'lchov va o'rnatish",
      description: "Bepul o'lchov olish xizmati va professional o'rnatish. Tez, aniq va kafolatlangan ish bajaramiz.",
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Xizmatlarimiz
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Barcha turdagi deraza va eshik yechimlari
          </h2>
          <p className="text-muted-foreground text-lg">
            Uyingiz yoki biznesingiz uchun eng mos yechimni tanlang
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group bg-card hover:shadow-card-hover transition-all duration-300 border-0 overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
