"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useAltCubukYuksekligi } from "@/lib/alt-cubuk";
import { MOBIL_CTA } from "@/src/data/content/teklif-etkilesim";

// Klavye açık sayılması için görünür alanın bu kadar px küçülmesi gerekir
const KLAVYE_ESIGI = 150;

/**
 * Mobil sabit "Teklif Al" çubuğu (M1 · Fitts) — yalnız <768px.
 * - Sayfa ~1 ekran kaydırılınca görünür (yukarıdan aşağı akışta hedef
 *   başparmağın altında kalsın).
 * - /teklif-al sayfasında ve klavye açıkken gizli.
 * - Alt güvenli alana (safe-area-inset-bottom) uyar.
 * - Görünürken yüksekliğini `--alt-cubuk-h`'ye yazar → WhatsApp düğmesi
 *   üstüne kayar, üst üste binmez.
 * - Sabit konumlu ve yalnız transform/opacity ile girer-çıkar → CLS yok.
 * Footer'ın son satırını örtmemesi için footer'a mobilde alt boşluk
 * eklendi (globals.css "M1" bloğu, .mobil-cta-bosluk).
 */
export function MobilTeklifCubugu() {
  const pathname = usePathname();
  const teklifSayfasi = pathname?.startsWith("/teklif-al") ?? false;

  const [kaydirildi, setKaydirildi] = useState(false);
  const [klavyeAcik, setKlavyeAcik] = useState(false);
  const [mobil, setMobil] = useState(false);
  const cubukRef = useRef<HTMLDivElement>(null);

  // Mobil genişlik (<768px) takibi
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const guncelle = () => setMobil(mql.matches);
    guncelle();
    mql.addEventListener("change", guncelle);
    return () => mql.removeEventListener("change", guncelle);
  }, []);

  // ~1 ekran kaydırma eşiği
  useEffect(() => {
    let kare = 0;
    const kontrol = () => {
      kare = 0;
      setKaydirildi(window.scrollY > window.innerHeight * 0.9);
    };
    const kaydir = () => {
      if (!kare) kare = requestAnimationFrame(kontrol);
    };
    kontrol();
    window.addEventListener("scroll", kaydir, { passive: true });
    return () => {
      window.removeEventListener("scroll", kaydir);
      if (kare) cancelAnimationFrame(kare);
    };
  }, []);

  // Klavye açık mı? (görünür alan küçülmesi + metin alanına odak)
  useEffect(() => {
    const vv = window.visualViewport;
    const metinAlani = (el: Element | null) =>
      !!el &&
      (el.tagName === "TEXTAREA" ||
        el.tagName === "SELECT" ||
        (el.tagName === "INPUT" &&
          !["checkbox", "radio", "button", "submit", "range"].includes(
            (el as HTMLInputElement).type
          )) ||
        (el as HTMLElement).isContentEditable);
    // Odaktaki öğe olaydan okunur: focusin'de hedef, focusout'ta odağın
    // gideceği öğe (relatedTarget) — activeElement o anda güvenilir değil.
    let odakta: Element | null = null;
    const guncelle = () => {
      // Yakınlaştırma (pinch-zoom) görünür alanı da küçültür; ölçekle düzelt
      const kuculme = vv ? window.innerHeight - vv.height * vv.scale : 0;
      setKlavyeAcik(kuculme > KLAVYE_ESIGI || metinAlani(odakta));
    };
    const odakGirdi = (e: FocusEvent) => {
      odakta = e.target as Element | null;
      guncelle();
    };
    const odakCikti = (e: FocusEvent) => {
      odakta = e.relatedTarget as Element | null;
      guncelle();
    };
    vv?.addEventListener("resize", guncelle);
    document.addEventListener("focusin", odakGirdi);
    document.addEventListener("focusout", odakCikti);
    return () => {
      vv?.removeEventListener("resize", guncelle);
      document.removeEventListener("focusin", odakGirdi);
      document.removeEventListener("focusout", odakCikti);
    };
  }, []);

  const gorunur = mobil && kaydirildi && !klavyeAcik && !teklifSayfasi;
  useAltCubukYuksekligi(cubukRef, gorunur);

  if (teklifSayfasi) return null;

  return (
    <div
      ref={cubukRef}
      aria-hidden={!gorunur}
      inert={!gorunur}
      className={`mobil-cta-cubuk fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg)]/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden ${
        gorunur ? "mobil-cta-acik" : ""
      }`}
    >
      <Link href="/teklif-al" className="btn-primary w-full min-h-12 text-base">
        {MOBIL_CTA.etiket}
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
