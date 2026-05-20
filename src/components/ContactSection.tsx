import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Iltimos, barcha maydonlarni to'ldiring");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast.success("Murojaatingiz qabul qilindi! Tez orada bog'lanamiz.");
    setFormData({ name: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      value: "+998 97-428-66-55",
      href: "tel:+999-97-428-66-55",
    },
    {
      icon: MapPin,
      title: "Manzil",
      value: "Toshkent viloyati., Olmaliq shahar",
      href: "#",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Aloqa
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Biz bilan bog'laning
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Savollaringiz bormi? Bepul konsultatsiya olish yoki buyurtma qoldirish uchun biz bilan bog'laning.
            </p>

            {/* Contact Cards */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary hover:bg-accent transition-colors"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                    <p className="font-semibold text-foreground">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Buttons */}
            <div className="flex gap-4">
              <a
                href="https://t.me/windolakfa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#0088cc] hover:bg-[#0077b5] text-background font-semibold py-4 rounded-xl transition-colors"
              >
                <Send className="w-5 h-5" />
                Telegram
              </a>
              <a
                href="https://wa.me/998 97-428-66-55"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-background font-semibold py-4 rounded-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-secondary rounded-3xl p-6 md:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Buyurtma qoldirish
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Ismingiz *
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Ismingizni kiriting"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Telefon raqam *
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+998 97-428-66-55"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-background"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Xabar (ixtiyoriy)
                </label>
                <Textarea
                  id="message"
                  placeholder="Qo'shimcha ma'lumot yoki savollaringiz"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background resize-none"
                />
              </div>
              <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Yuborilmoqda..." : "Buyurtma yuborish"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Murojaatingizga 30 daqiqa ichida javob beramiz
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
