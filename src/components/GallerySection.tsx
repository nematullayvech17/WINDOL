import gallery1 from "@/assets/work-1.jpg";
import gallery2 from "@/assets/work-4.jpg";
import gallery3 from "@/assets/work-3.jpg";
import gallery4 from "@/assets/work-10.jpg";
import gallery5 from "@/assets/work-12.jpg";
import gallery6 from "@/assets/work-6.jpg";
import gallery7 from "@/assets/work-11.jpg";
import gallery8 from "@/assets/work-9.jpg";

const GallerySection = () => {
  const galleryItems = [
    {
      image: gallery1,
      title: "Uy uchun plastik derazalar",
      category: "Uy-joy",
    },
    {
      image: gallery2,
      title: "Engelber material",
      category: "Uy-joy",
    },
    {
      image: gallery3,
      title: "MUstahkam eshik romlar",
      category: "Uy-joy",
    },
    {
      image: gallery4,
      title: "Termo material",
      category: "Uy-joy",
    },
      {
      image: gallery5,
      title: "Sifatli oynalar",
      category: "Uy-joy",
    },
      {
      image: gallery6,
      title: "Eshik romlar",
      category: "Uy-joy",
    },
      {
      image: gallery7,
      title: "Alyuminiy fasad sistemasi",
      category: "Uy-joy",
    },
      {
      image: gallery8,
      title: "Alyuminiy fasad sistemasi",
      category: "Uy-joy",
    }
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Ishlarimiz
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bajarilgan loyihalarimiz
          </h2>
          <p className="text-muted-foreground text-lg">
            Yuzlab mamnun mijozlarimiz uchun bajargan ishlarimizdan namunalar
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block text-xs font-medium text-primary-foreground bg-primary px-2 py-1 rounded mb-2">
                  {item.category}
                </span>
                <h3 className="text-lg font-semibold text-background">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
