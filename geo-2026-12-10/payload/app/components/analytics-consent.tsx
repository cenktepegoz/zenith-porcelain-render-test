"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { enableAnalytics, readConsent, saveConsent, trackPage } from "../lib/analytics";
import "./analytics-consent.css";

const notices = {
  tr:{settings:'Çerez tercihleri',region:'Analiz çerezleri tercihi',text:'İzninizle ziyaret ve etkileşim istatistiklerini Google Analytics ile ölçüyoruz. Formdaki ad, telefon ve proje notları Analytics’e gönderilmez. Tercihinizi daha sonra değiştirebilirsiniz. ',policy:'Çerez politikası',reject:'Reddet',accept:'Kabul et'},
  en:{settings:'Cookie preferences',region:'Analytics cookie preferences',text:'With your permission, we measure visits and interactions using Google Analytics. Form names, phone numbers and project notes are not sent to Analytics. You can change your choice later. ',policy:'Cookie policy (Turkish)',reject:'Reject',accept:'Accept'},
  de:{settings:'Cookie-Einstellungen',region:'Einwilligung für Analyse-Cookies',text:'Mit Ihrer Einwilligung messen wir Besuche und Interaktionen mit Google Analytics. Namen, Telefonnummern und Projektnotizen aus Formularen werden nicht an Analytics übermittelt. Sie können Ihre Entscheidung später ändern. ',policy:'Cookie-Richtlinie (Türkisch)',reject:'Ablehnen',accept:'Akzeptieren'},
  es:{settings:'Preferencias de cookies',region:'Preferencias de cookies de análisis',text:'Con su permiso, medimos las visitas y las interacciones con Google Analytics. No enviamos a Analytics nombres, teléfonos ni notas de proyecto de los formularios. Puede cambiar su elección más adelante. ',policy:'Política de cookies (turco)',reject:'Rechazar',accept:'Aceptar'},
  it:{settings:'Preferenze cookie',region:'Preferenze per i cookie di analisi',text:'Con il tuo consenso misuriamo visite e interazioni con Google Analytics. Nomi, numeri di telefono e note di progetto dei moduli non vengono inviati ad Analytics. Puoi modificare la scelta in seguito. ',policy:'Informativa sui cookie (turco)',reject:'Rifiuta',accept:'Accetta'},
  ar:{settings:'تفضيلات ملفات تعريف الارتباط',region:'تفضيلات ملفات تعريف الارتباط التحليلية',text:'بموافقتك، نقيس الزيارات والتفاعلات باستخدام Google Analytics. لا نرسل الأسماء أو أرقام الهواتف أو ملاحظات المشاريع الواردة في النماذج إلى Analytics. يمكنك تغيير اختيارك لاحقًا. ',policy:'سياسة ملفات تعريف الارتباط (بالتركية)',reject:'رفض',accept:'قبول'},
};

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const language=pathname.split('/')[1] as keyof typeof notices;
  const t=notices[language]||notices.tr;
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  useEffect(() => {
    const choice = readConsent();
    setAccepted(choice === "accepted");
    setOpen(choice === null);
    setReady(true);
    const sync = () => {const choice=readConsent();setAccepted(choice==='accepted');setOpen(choice===null);};
    window.addEventListener('zenith:consent-change',sync);
    return () => window.removeEventListener('zenith:consent-change',sync);
  }, []);
  useEffect(() => {
    if (accepted) {
      enableAnalytics();
      trackPage(pathname);
    }
  }, [accepted, pathname]);
  function choose(value: "accepted" | "rejected") {
    saveConsent(value);
    setAccepted(value === "accepted");
    setOpen(false);
  }
  if (!ready) return null;
  return <>
    <button type="button" className="zp-cookie-settings" onClick={() => {setOpen(true);setTimeout(()=>{const region=document.getElementById("cookie-preferences");region?.scrollIntoView({block:"center",behavior:"instant"});region?.focus();},0)}} aria-expanded={open}>{t.settings}</button>
    {open && <section id="cookie-preferences" tabIndex={-1} className="zp-cookie-banner" role="region" aria-label={t.region}>
      <p>{t.text}<a href="/hukuki/cerez-politikasi" hrefLang="tr">{t.policy}</a></p>
      <div><button type="button" onClick={() => choose("rejected")}>{t.reject}</button><button type="button" onClick={() => choose("accepted")}>{t.accept}</button></div>
    </section>}
  </>;
}
