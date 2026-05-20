import { Thermometer, VolumeX, Wrench, BadgeCheck } from "lucide-react";

const WhyUsSection = () => {
  const benefits = [
    {
      icon: BadgeCheck,
      title: "Yuqori sifatli AKFA profillari",
      description: "Original AKFA profillari — O'zbekistonda ishlab chiqarilgan, jahon standartlariga mos.",
    },
    {
      icon: Thermometer,
      title: "Issiqlik himoyasi",
      description: "Ko'p kamerali profil tizimi tufayli issiqlik yo'qotilishini 40% gacha kamaytiradi.",
    },
    {
      icon: VolumeX,
      title: "Shovqindan himoya",
      description: "Ikki va uch qavatli oynalar tashqi shovqinni 35 dB gacha kamaytiradi.",
    },
    {
      icon: Wrench,
      title: "Tez va aniq o'rnatish",
      description: "Professional ustalarimiz 4-7 kun ichida sifatli o'rnatish xizmatini taqdim etadi.",
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Benefits */}
          <div>
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Nega bizni tanlashadi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
              Sifat, ishonch va professional xizmat
            </h2>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-xl hover:bg-accent transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - CTA Card */}
          <div className="bg-primary rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Bepul konsultatsiya oling
            </h3>
            <p className="text-primary-foreground/80 mb-8">
              Mutaxassislarimiz sizga eng mos yechimni tanlashda yordam beradi. Bepul o'lchov va maslahat olish uchun bugun murojaat qiling.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-primary-foreground">
                <div className="w-6 h-6 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                Bepul o'lchov xizmati
              </li>
              <li className="flex items-center gap-3 text-primary-foreground">
                <div className="w-6 h-6 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                Individual narx hisoblash
              </li>
              <li className="flex items-center gap-3 text-primary-foreground">
                <div className="w-6 h-6 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                5 yillik kafolat
              </li>
            </ul>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full bg-primary-foreground text-primary font-semibold py-4 rounded-xl hover:bg-primary-foreground/90 transition-colors"
            >
              Hozir murojaat qiling +998 97-428-66-55
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
