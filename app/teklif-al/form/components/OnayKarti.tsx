"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ONAY_KARTI, WHATSAPP_ONAY_URL } from "@/src/data/content/teklif-etkilesim";

/**
 * Başarılı gönderim sonrası onay kartı (M1 · Peak-End).
 * Formun yerini alır: cyan daire içinde çizilerek gelen onay işareti,
 * başlık + açıklama + "sırada ne olacak" listesi, iki ikincil aksiyon.
 * Kart girişi: opacity + translateY(8px→0), 300ms ease-out (globals.css "M1").
 * Klavye odağı başlığa taşınır; ekran okuyucu başlığı okur.
 */
export function OnayKarti() {
  const baslikRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Gönder düğmesi kaybolduğu için odak boşa düşmesin: başlığa taşı
    baslikRef.current?.focus();
  }, []);

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-16">
      <div className="container-narrow w-full max-w-2xl">
        <div
          role="status"
          aria-live="polite"
          className="animate-onayGiris rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg)] p-6 shadow-sm md:p-10"
        >
          {/* Onay işareti — çizgi stroke-dashoffset ile çizilir (~400ms) */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-cyan)]">
            <svg
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="onay-isaret"
                d="M6 12.5l4 4L18 8.5"
                pathLength={1}
                stroke="#06121F"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="space-y-3 text-center">
            <h2
              ref={baslikRef}
              tabIndex={-1}
              className="text-3xl font-bold leading-tight outline-none md:text-4xl"
            >
              {ONAY_KARTI.baslik}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--color-text-secondary)]">
              {ONAY_KARTI.aciklama}
            </p>
          </div>

          {/* Sırada ne olacak */}
          <div className="mt-8 rounded-xl bg-[var(--color-surface)] p-5 md:p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
              {ONAY_KARTI.siradaBaslik}
            </h3>
            <ol className="space-y-3">
              {ONAY_KARTI.sirada.map((madde, i) => (
                <li key={madde} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-primary)] font-mono text-xs text-[var(--color-primary)]"
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
                    {madde}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* İkincil aksiyonlar — sayfada dolgulu birincil düğme yok (Von Restorff) */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/mecralar" className="btn-secondary">
              {ONAY_KARTI.mecralarCta}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={WHATSAPP_ONAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <WhatsAppIcon size={18} />
              {ONAY_KARTI.whatsappCta}
            </a>
          </div>

          <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
            {ONAY_KARTI.epostaOnMetin}{" "}
            <a
              href={`mailto:${ONAY_KARTI.eposta}`}
              className="inline-flex min-h-11 items-center font-medium text-[var(--color-primary)] hover:underline"
            >
              {ONAY_KARTI.eposta}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
