"use client";

import { useEffect, useRef } from "react";
import { Info, RotateCw } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { HATA_KUTUSU, ONAY_KARTI } from "@/src/data/content/teklif-etkilesim";

type HataKutusuProps = {
  mesaj: string | null;
  /** Gönderim tekrar denenebiliyorsa "Tekrar dene" düğmesi görünür */
  onTekrarDene?: () => void;
  tekrarDeneniyor: boolean;
};

/**
 * Gönderim hatası kutusu (M1 · Peak-End).
 * Kırmızı alarm yerine sakin, nötr bir kutu: ne olduğu + verilerin
 * korunduğu + "Tekrar dene". Canlı bölge (role="status") her zaman DOM'da
 * durur; böylece hata metni eklendiğinde ekran okuyucu bunu duyurur.
 */
export function HataKutusu({ mesaj, onTekrarDene, tekrarDeneniyor }: HataKutusuProps) {
  const kutuRef = useRef<HTMLDivElement>(null);
  const azHareket = usePrefersReducedMotion();

  // Mobilde kutu özet listesinin altında, ekran dışında kalabiliyor:
  // hata belirince görünür alanın ortasına getir (alt gezinme çubuğu örtmesin).
  useEffect(() => {
    if (!mesaj) return;
    kutuRef.current?.scrollIntoView({
      block: "center",
      behavior: azHareket ? "auto" : "smooth",
    });
  }, [mesaj, azHareket]);

  return (
    <div ref={kutuRef} role="status" aria-live="polite" aria-atomic="true">
      {mesaj && (
        <div className="animate-onayGiris mt-6 flex items-start gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-4 text-sm md:p-5">
          <Info
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[var(--color-primary)]"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="font-semibold text-[var(--color-text-primary)]">
              {HATA_KUTUSU.baslik}
            </div>
            <p className="text-[var(--color-text-secondary)]">{mesaj}</p>
            {/* Yalnız gerçekten korunduysa söyle (eksik alan uyarısında değil) */}
            {onTekrarDene && (
              <p className="text-[var(--color-text-secondary)]">{HATA_KUTUSU.korundu}</p>
            )}

            {onTekrarDene && (
              <button
                type="button"
                onClick={onTekrarDene}
                disabled={tekrarDeneniyor}
                className="btn-secondary mt-1 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCw size={16} aria-hidden="true" />
                {HATA_KUTUSU.tekrarDene}
              </button>
            )}

            <p className="text-xs text-[var(--color-text-muted)]">
              {HATA_KUTUSU.destekOnMetin}{" "}
              <a
                href={`mailto:${ONAY_KARTI.eposta}`}
                className="font-medium text-[var(--color-primary)] underline"
              >
                {ONAY_KARTI.eposta}
              </a>{" "}
              {HATA_KUTUSU.destekSonMetin}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
