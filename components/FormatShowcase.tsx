"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, LayoutGrid } from "lucide-react";
import { ANA_MECRALAR } from "@/lib/formats";
import { TOPLAM, getFormatToplam, sayiTr } from "@/src/data/envanter";
import { DIGER_MECRALAR } from "@/src/data/content/diger-mecralar";
import { DIGER_MECRA_SLIDE } from "@/src/data/content/mecralar";

/**
 * Apple-tarzı sticky scroll showcase.
 * Desktop: ekrana yapışan blok, scroll ile mecra değişir.
 * Mobile: vertical liste fallback.
 * Yapı (Hakan kararı, 2026-07-12): 6 ana mecra + 7. kart "Diğer mecralarımız"
 * → /mecralar sayfasına gider. Eski "+12 mecra" akordeonu kaldırıldı.
 */

/** Tanıtılan diğer mecralar — adet>0 olanlar, envanterden */
const DIGER_TANITILAN = DIGER_MECRALAR.map((m) => ({
  ...m,
  adet: getFormatToplam(m.envanterAd),
})).filter((m) => m.adet > 0);

const TOPLAM_SLIDE = ANA_MECRALAR.length + 1; // 6 ana + Diğer kartı

export function FormatShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;

      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const containerHeight = containerRef.current.offsetHeight;
        const windowHeight = window.innerHeight;

        const scrolledIntoSection = -rect.top;
        const totalScrollableLength = containerHeight - windowHeight;

        if (totalScrollableLength <= 0) return;

        const progress = Math.max(
          0,
          Math.min(1, scrolledIntoSection / totalScrollableLength)
        );
        const newIndex = Math.min(
          TOPLAM_SLIDE - 1,
          Math.floor(progress * TOPLAM_SLIDE)
        );

        setActiveIndex(newIndex);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const isDigerActive = activeIndex >= ANA_MECRALAR.length;
  const active = isDigerActive ? null : ANA_MECRALAR[activeIndex];
  const ActiveIcon = active?.icon ?? LayoutGrid;
  const digerOrnekler = DIGER_TANITILAN.slice(0, 3);

  return (
    <>
      {/* DESKTOP — Sticky scroll showcase */}
      <section
        ref={containerRef}
        className="relative hidden lg:block bg-[var(--color-surface)]/40 border-t border-b border-[var(--color-border-subtle)]"
        style={{ height: `${TOPLAM_SLIDE * 55}vh` }}
        aria-label="Reklam üniteleri showcase"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-12">
          <div className="container-narrow w-full">
            {/* Üst başlık + progress dots */}
            <div className="text-center mb-12">
              <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                Reklam Üniteleri
              </div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
                Marka bilinirliğinden lokal trafiğe —{" "}
                <span className="text-gradient">{TOPLAM.mecra} mecra türü</span>,
                tek envanter
              </h2>
              {/* Progress dots */}
              <div className="flex justify-center gap-1.5">
                {Array.from({ length: TOPLAM_SLIDE }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === activeIndex
                        ? "w-12 bg-[var(--color-primary)]"
                        : i < activeIndex
                        ? "w-4 bg-[var(--color-primary)]/40"
                        : "w-4 bg-[var(--color-border-subtle)]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Ana içerik — image + text */}
            <div className="grid grid-cols-2 gap-12 xl:gap-16 items-center">
              {/* IMAGE - left, crossfade */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border-subtle)] shadow-2xl">
                {ANA_MECRALAR.map((format, i) => {
                  const Icon = format.icon;
                  return (
                    <div
                      key={format.key}
                      className="absolute inset-0 transition-opacity duration-300 ease-in-out"
                      style={{ opacity: i === activeIndex ? 1 : 0 }}
                    >
                      {format.image ? (
                        <Image
                          src={`/images/formats/${format.image}.jpg`}
                          alt={format.name}
                          fill
                          sizes="50vw"
                          className="object-cover"
                          priority={i < 2}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[var(--color-primary)]/15 to-[var(--color-surface)] flex items-center justify-center">
                          <div className="text-center space-y-4">
                            <div className="w-20 h-20 mx-auto rounded-2xl bg-[var(--color-primary)]/15 flex items-center justify-center">
                              <Icon
                                size={40}
                                className="text-[var(--color-primary)]"
                              />
                            </div>
                            <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
                              {format.name}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                {/* Diğer mecralar kartı — görsel taraf */}
                <div
                  className="absolute inset-0 transition-opacity duration-300 ease-in-out"
                  style={{ opacity: isDigerActive ? 1 : 0 }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-[var(--color-primary)]/15 to-[var(--color-surface)] flex items-center justify-center">
                    <div className="text-center space-y-5 p-8">
                      <div className="w-20 h-20 mx-auto rounded-2xl bg-[var(--color-primary)]/15 flex items-center justify-center">
                        <LayoutGrid
                          size={40}
                          className="text-[var(--color-primary)]"
                        />
                      </div>
                      <div className="text-5xl font-bold text-gradient">
                        +{DIGER_TANITILAN.length}
                      </div>
                      <div className="flex flex-wrap justify-center gap-2 max-w-sm mx-auto">
                        {DIGER_TANITILAN.map((m) => (
                          <span
                            key={m.envanterAd}
                            className="rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg)]/70 px-3 py-1 text-xs text-[var(--color-text-secondary)]"
                          >
                            {m.ad}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TEXT - right. NOT: key vermiyoruz — key değişince panel
                  remount olup bir an opacity:0'a düşüyordu (boş panel). Key'siz
                  içerik yerinde güncellenir, panel HEP DOLU kalır; geçiş hissini
                  soldaki görsel crossfade + üstteki progress dot'lar verir.
                  animate-textReveal yalnız ilk yüklemede oynar. */}
              <div className="space-y-5 animate-textReveal">
                <div className="flex items-center gap-4">
                  <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] font-mono">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(TOPLAM_SLIDE).padStart(2, "0")}
                  </div>
                  <div className="h-px w-12 bg-[var(--color-border-subtle)]" />
                </div>

                <div className="w-14 h-14 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center">
                  <ActiveIcon
                    size={28}
                    className="text-[var(--color-primary)]"
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">
                    {active ? active.name : DIGER_MECRA_SLIDE.ad}
                  </h3>
                  <p className="text-lg text-[var(--color-primary-deep)] font-medium">
                    {active ? active.tagline : DIGER_MECRA_SLIDE.tagline}
                  </p>
                </div>

                <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {active ? active.description : DIGER_MECRA_SLIDE.aciklama}
                </p>

                {/* Tipik kullanım — kim için uygun, mecra-segment eşleşmesi.
                 * Veri lib/formats.ts useCases. */}
                {active && (
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Tipik kullanım:{" "}
                    <span className="text-[var(--color-text-secondary)]">
                      {active.useCases}
                    </span>
                  </p>
                )}

                <ul className="space-y-2 pt-1">
                  {(active
                    ? active.benefits.slice(0, 3)
                    : digerOrnekler.map(
                        (m) => `${m.ad} — ${sayiTr(m.adet)} ünite`
                      )
                  ).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-[var(--color-primary)]/15 flex items-center justify-center shrink-0">
                        <Check
                          size={12}
                          className="text-[var(--color-primary)]"
                        />
                      </div>
                      <span className="text-sm text-[var(--color-text-primary)] leading-relaxed">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA + 15 dakika sözü — fiyat bandı kaldırıldı, yerine
                 * mecra-spesifik teklif yolu + hız sözü. Fade+Lift belirme
                 * animasyonu, panel textReveal'in üzerine 250ms/400ms gecikmeli.
                 * Reduced-motion globals.css'te override ediliyor. */}
                <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 animate-ctaReveal">
                  {active ? (
                    <>
                      <Link
                        href={`/teklif-al?format=${active.key}`}
                        className="btn-primary text-sm py-2.5 px-5"
                      >
                        {active.name} fiyatı sor
                        <ArrowRight size={16} />
                      </Link>
                      <Link
                        href={`/hizmetler#${active.key}`}
                        className="text-sm text-[var(--color-primary-deep)] hover:text-[var(--color-primary-darker)] font-medium inline-flex items-center gap-2 group"
                      >
                        Detayları gör
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/mecralar"
                        className="btn-secondary text-sm py-2.5 px-5"
                      >
                        {DIGER_MECRA_SLIDE.cta}
                        <ArrowRight size={16} />
                      </Link>
                      <Link
                        href="/teklif-al"
                        className="text-sm text-[var(--color-primary-deep)] hover:text-[var(--color-primary-darker)] font-medium inline-flex items-center gap-2 group"
                      >
                        Teklif Al
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                    </>
                  )}
                </div>
                <p className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] animate-ctaRevealLate">
                  <Clock size={11} aria-hidden="true" />
                  Mesai içinde 15 dakikada yanıt
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE — Vertical fallback (no sticky) */}
      <section className="lg:hidden bg-[var(--color-surface)]/40 border-t border-b border-[var(--color-border-subtle)] py-16">
        <div className="container-narrow space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
              Reklam Üniteleri
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Marka bilinirliğinden lokal trafiğe —{" "}
              <span className="text-gradient">{TOPLAM.mecra} mecra türü</span>,
              tek envanter
            </h2>
          </div>

          {ANA_MECRALAR.map((format, i) => {
            const Icon = format.icon;
            return (
              <div key={format.key} className="space-y-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border-subtle)]">
                  {format.image ? (
                    <Image
                      src={`/images/formats/${format.image}.jpg`}
                      alt={format.name}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[var(--color-primary)]/15 to-[var(--color-surface)] flex items-center justify-center">
                      <Icon size={40} className="text-[var(--color-primary)]" />
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Icon size={20} className="text-[var(--color-primary)]" />
                    <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] font-mono">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(TOPLAM_SLIDE).padStart(2, "0")}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold">{format.name}</h3>
                  <p className="text-sm text-[var(--color-primary-deep)] font-medium">
                    {format.tagline}
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {format.description}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Tipik kullanım:{" "}
                    <span className="text-[var(--color-text-secondary)]">
                      {format.useCases}
                    </span>
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                      href={`/teklif-al?format=${format.key}`}
                      className="btn-primary text-sm py-2.5 px-5"
                    >
                      {format.name} fiyatı sor
                      <ArrowRight size={16} />
                    </Link>
                    <Link
                      href={`/hizmetler#${format.key}`}
                      className="text-sm text-[var(--color-primary-deep)] hover:text-[var(--color-primary-darker)] font-medium inline-flex items-center gap-2 group"
                    >
                      Detayları gör
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                    <Clock size={11} aria-hidden="true" />
                    Mesai içinde 15 dakikada yanıt
                  </p>
                </div>
              </div>
            );
          })}

          {/* 7. kart — Diğer mecralarımız */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--color-primary)]/15 to-[var(--color-surface)] border border-[var(--color-border-subtle)] flex items-center justify-center">
              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--color-primary)]/15 flex items-center justify-center">
                  <LayoutGrid size={32} className="text-[var(--color-primary)]" />
                </div>
                <div className="text-4xl font-bold text-gradient">
                  +{DIGER_TANITILAN.length}
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {DIGER_TANITILAN.slice(0, 6).map((m) => (
                    <span
                      key={m.envanterAd}
                      className="rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg)]/70 px-2.5 py-0.5 text-[11px] text-[var(--color-text-secondary)]"
                    >
                      {m.ad}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <LayoutGrid size={20} className="text-[var(--color-primary)]" />
                <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] font-mono">
                  {String(TOPLAM_SLIDE).padStart(2, "0")} /{" "}
                  {String(TOPLAM_SLIDE).padStart(2, "0")}
                </div>
              </div>
              <h3 className="text-2xl font-bold">{DIGER_MECRA_SLIDE.ad}</h3>
              <p className="text-sm text-[var(--color-primary-deep)] font-medium">
                {DIGER_MECRA_SLIDE.tagline}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {DIGER_MECRA_SLIDE.aciklama}
              </p>
              <div className="pt-2">
                <Link href="/mecralar" className="btn-secondary text-sm py-2.5 px-5">
                  {DIGER_MECRA_SLIDE.cta}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS animation for text fade-in on key change */}
      <style jsx>{`
        @keyframes textReveal {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        :global(.animate-textReveal) {
          animation: textReveal 500ms cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </>
  );
}
