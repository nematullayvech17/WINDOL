import { CheckCircle2 } from "lucide-react";

const AboutSection = () => {
  const features = [
    "AKFA profillari asosida ishlab chiqarish",
    "Professional o'rnatish xizmati",
    "5 yillik kafolat",
    "Bepul o'lchov olish",
    "5000+  mijozlar",
    "Zamonaviy uskunalar",
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Biz haqimizda
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              WINDOL AKFA — Sifat va ishonch kafolati
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              WINDOL AKFA kompaniyasi O'zbekistonda AKFA profillari asosida yuqori sifatli plastik deraza va eshiklar ishlab chiqarish hamda professional o'rnatish xizmati bilan shug'ullanadi.
            </p>
            <p className="text-muted-foreground mb-8">
              20 yildan ortiq tajribaga ega jamoamiz minglab uy, ofis va do'konlarni zamonaviy, issiqlik va shovqindan himoya qiladigan oynalar bilan ta'minlagan. Biz har bir mijozimizga individual yondashuv va eng yuqori sifat standartlarini taklif etamiz.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-accent rounded-2xl p-6 text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">20+</p>
                <p className="text-muted-foreground">Yillik tajriba</p>
              </div>
              <div className="bg-accent rounded-2xl p-6 text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">10000+</p>
                <p className="text-muted-foreground">Mamnun mijozlar</p>
              </div>
              <div className="bg-accent rounded-2xl p-6 text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">15000+</p>
                <p className="text-muted-foreground">O'rnatilgan eshik romlar</p>
              </div>
              <div className="bg-primary rounded-2xl p-6 text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">5</p>
                <p className="text-primary-foreground/80">Yillik kafolat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
