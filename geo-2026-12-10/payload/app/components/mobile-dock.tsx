"use client";

import { ClipboardList, Layers3, MapPin, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { localizedHref } from "../localized-routes";
import { whatsAppHref } from "../lib/contact-links";

const copy = {
  tr: ["Yüzeyler", "Showroomlar", "Teklif", "WhatsApp"],
  en: ["Surfaces", "Showrooms", "Quote", "WhatsApp"],
  es: ["Superficies", "Showrooms", "Cotizar", "WhatsApp"],
  de: ["Oberflächen", "Showrooms", "Angebot", "WhatsApp"],
  ar: ["الأسطح", "المعارض", "عرض سعر", "واتساب"],
  it: ["Superfici", "Showroom", "Preventivo", "WhatsApp"],
} as const;

export default function MobileDock() {
  const pathname = usePathname() || "/";
  const first = pathname.split("/").filter(Boolean)[0];
  const locale = (["en", "es", "de", "ar", "it"] as const).find(item => item === first);
  const language = locale || "tr";
  const labels = copy[language];
  const en = language !== "tr";
  const catalogHref = locale ? localizedHref(locale, "koleksiyonlar") : "/koleksiyonlar";
  const contactHref = locale ? localizedHref(locale, "iletisim") : "/iletisim";
  const enquiryHref = en ? "/en/enquiry" : "/talep";

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start", behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? "instant" : "smooth" });
      }));
    };
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [pathname]);

  const items = [
    { label: labels[0], href: catalogHref, icon: Layers3, active: pathname === catalogHref || pathname.startsWith('/urunler/') || pathname.startsWith('/en/products/'), external: false },
    { label: labels[1], href: `${contactHref}#showrooms`, icon: MapPin, active: pathname === contactHref, external: false },
    { label: labels[2], href: `${enquiryHref}?intent=quote&source=${encodeURIComponent(pathname)}`, icon: ClipboardList, active: pathname === enquiryHref, external: false },
    { label: labels[3], href: whatsAppHref(en), icon: MessageCircle, active: false, external: true },
  ];
  return <nav className="zp-mobile-dock" aria-label={{tr:"Hızlı erişim",en:"Quick navigation",de:"Schnellnavigation",es:"Navegación rápida",it:"Navigazione rapida",ar:"التنقل السريع"}[language]}>
    {items.map(({ label, href, icon: Icon, active, external }) => <a
      key={label} href={href}
      className={[active ? "is-active" : "", external ? "dock-whatsapp" : ""].filter(Boolean).join(" ") || undefined}
      aria-current={active ? "page" : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    ><Icon size={24} strokeWidth={1.8} aria-hidden="true"/><span>{label}</span></a>)}
  </nav>;
}
