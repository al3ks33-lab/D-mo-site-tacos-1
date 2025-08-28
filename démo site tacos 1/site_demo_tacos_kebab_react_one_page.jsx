import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Star, ShoppingBag, ChevronRight, Instagram, Facebook, UtensilsCrossed, MessageCircle } from "lucide-react";

// === Simple theming / easy customization ===
const RESTO_NAME = "Tacos Lausanne Démo";
const CITY = "Lausanne";
const PHONE = "+41 79 000 00 00";
const WHATSAPP = "+41790000000"; // international format, no spaces
const ADDRESS = "Rue de la Démo 12, 1000 Lausanne";
const OPENING_HOURS = [
  { day: "Lun-Jeu", hours: "11:00 – 23:00" },
  { day: "Ven-Sam", hours: "11:00 – 01:00" },
  { day: "Dim", hours: "12:00 – 22:00" },
];

const MENU = [
  { name: "Tacos Classique", desc: "Poulet, frites, sauce au choix", price: 12.5 },
  { name: "Tacos XL", desc: "Bœuf + poulet, cheddar, double frites", price: 16.0 },
  { name: "Kebab Assiette", desc: "Veau, riz ou frites, salade", price: 17.0 },
  { name: "Kebab Sandwich", desc: "Pain frais, sauce maison", price: 11.5 },
  { name: "Burger Maison", desc: "Steak 150g, fromage, sauce spéciale", price: 14.0 },
  { name: "Tenders (6)", desc: "Poulet croustillant + sauce", price: 9.5 },
  { name: "Frites Maison", desc: "Portion généreuse", price: 5.0 },
  { name: "Baklava", desc: "Pâtisserie orientale", price: 4.0 },
  { name: "Boisson 33cl", desc: "Canette au choix", price: 3.5 },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1604908813218-eda3d8ce2d0f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop",
];

export default function RestoLanding() {
  const [_, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-2xl bg-neutral-900 text-white grid place-items-center shadow">
              <UtensilsCrossed className="size-5" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-lg">{RESTO_NAME}</div>
              <div className="text-xs text-neutral-500">Tacos & Kebab – {CITY}</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <button onClick={() => scrollTo("menu")} className="hover:text-neutral-600">Menu</button>
            <button onClick={() => scrollTo("about")} className="hover:text-neutral-600">À propos</button>
            <button onClick={() => scrollTo("gallery")} className="hover:text-neutral-600">Galerie</button>
            <button onClick={() => scrollTo("contact")} className="hover:text-neutral-600">Contact</button>
          </nav>
          <a
            href={`https://wa.me/${WHATSAPP.replace(/\s|\+/g, "")}`}
            target="_blank"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-2xl shadow bg-neutral-900 text-white hover:opacity-90"
          >
            <MessageCircle className="size-4" /> Commander WhatsApp
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-200 via-transparent to-transparent pointer-events-none" />
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-24 grid md:grid-cols-2 items-center gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Tacos généreux & kebabs savoureux à {CITY}
            </h1>
            <p className="mt-4 text-neutral-600 md:text-lg">
              Livraison rapide, à emporter ou sur place. Portions XL, sauces maison, ouvert tard.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button onClick={() => scrollTo("menu")} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-neutral-900 text-white shadow">
                <ShoppingBag className="size-4" /> Voir le menu
              </button>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border">
                <Phone className="size-4" /> {PHONE}
              </a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-1"><Star className="size-4" /> 4.8/5 (démo)</span>
              <span className="inline-flex items-center gap-1"><Clock className="size-4" /> Ouvert aujourd’hui</span>
              <span className="inline-flex items-center gap-1"><MapPin className="size-4" /> {ADDRESS}</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1600&auto=format&fit=crop"
                alt="Tacos appétissants"
                className="w-full h-[320px] md:h-[440px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/70 to-transparent text-white">
                <p className="font-medium">Commandez maintenant – prêt en 10 minutes (démo)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Menu</h2>
            <p className="text-neutral-600 mt-1">Classiques, portions généreuses, sauces maison.</p>
          </div>
          <button onClick={() => setMenuOpen(true)} className="hidden md:inline-flex items-center gap-1 text-sm hover:opacity-70">
            Carte PDF (démo) <ChevronRight className="size-4" />
          </button>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {MENU.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className="rounded-2xl border bg-white p-4 md:p-5 shadow-sm hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-lg leading-tight">{item.name}</h3>
                  <p className="text-sm text-neutral-600 mt-1">{item.desc}</p>
                </div>
                <div className="font-semibold">CHF {item.price.toFixed(2)}</div>
              </div>
              <button className="mt-4 inline-flex items-center gap-2 text-sm rounded-xl border px-3 py-2 hover:bg-neutral-50">
                <ShoppingBag className="size-4" /> Ajouter (démo)
              </button>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 text-sm text-neutral-500">* Les prix et produits ci-dessus sont fictifs pour la démo.</div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="text-2xl md:text-3xl font-bold">À propos</h2>
            <p className="mt-3 text-neutral-700 leading-relaxed">
              Depuis 2018, {RESTO_NAME} prépare des tacos généreux et kebabs savoureux au cœur de {CITY}. Nous misons
              sur des ingrédients frais, des sauces maison et un service rapide pour régaler les étudiants, familles et
              noctambules. Ouvert tard, sur place, à emporter et livraison.
            </p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-sm">
              <li className="rounded-2xl bg-white border p-3">✅ Portions XL</li>
              <li className="rounded-2xl bg-white border p-3">✅ Ouvert tard</li>
              <li className="rounded-2xl bg-white border p-3">✅ Sauces maison</li>
              <li className="rounded-2xl bg-white border p-3">✅ Livraison rapide</li>
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="grid grid-cols-2 gap-3">
              {GALLERY.slice(0,4).map((src, i) => (
                <img key={i} src={src} alt={`photo-${i}`} className={`h-36 md:h-44 w-full object-cover rounded-2xl ${i%2===0?"mt-6":""}`} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold">Galerie</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY.map((src, i) => (
            <img key={i} src={src} alt={`gal-${i}`} className="h-36 md:h-48 w-full object-cover rounded-2xl" />
          ))}
        </div>
      </section>

      {/* Contact / Location */}
      <section id="contact" className="mx-auto max-w-6xl px-4 pb-16 pt-14">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Contact & Accès</h2>
            <ul className="mt-4 space-y-3 text-neutral-700">
              <li className="flex items-center gap-2"><Phone className="size-4" /> <a className="hover:underline" href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a></li>
              <li className="flex items-center gap-2"><MapPin className="size-4" /> {ADDRESS}</li>
            </ul>
            <div className="mt-5">
              <h3 className="font-semibold">Horaires</h3>
              <ul className="mt-2 text-sm text-neutral-700 grid grid-cols-2 gap-x-6 gap-y-1">
                {OPENING_HOURS.map((h, i) => (
                  <li key={i} className="flex items-center justify-between bg-white border rounded-xl px-3 py-2">
                    <span>{h.day}</span>
                    <span>{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href={`https://wa.me/${WHATSAPP.replace(/\s|\+/g, "")}`}
                target="_blank"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl shadow bg-neutral-900 text-white hover:opacity-90"
              >
                <MessageCircle className="size-4" /> Commander via WhatsApp
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border">
                <ShoppingBag className="size-4" /> Commande en ligne (démo)
              </a>
            </div>
            <div className="mt-4 flex gap-4 text-neutral-600">
              <a href="#" className="inline-flex items-center gap-2 hover:text-neutral-900"><Instagram className="size-4" /> Instagram</a>
              <a href="#" className="inline-flex items-center gap-2 hover:text-neutral-900"><Facebook className="size-4" /> Facebook</a>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow border bg-white">
            <iframe
              title="map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
              className="w-full h-[320px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-600 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 justify-between">
          <div>© {new Date().getFullYear()} {RESTO_NAME}. Tous droits réservés.</div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="hover:underline">Mentions légales</a>
            <a href="#" className="hover:underline">Politique de confidentialité</a>
            <a href="#" className="hover:underline">Allergènes (démo)</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
