"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { TOTAL_STEPS } from "../types";
import { useAltCubukYuksekligi } from "@/lib/alt-cubuk";
import { GONDERIM_METNI } from "@/src/data/content/teklif-etkilesim";

// Birincil düğme: renk geçişi 150ms ease-out, basınca en fazla scale(0.98)
const BIRINCIL_DUGME =
  "flex min-h-12 items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-hover)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 transition-[background-color,opacity,scale] duration-150 ease-out shadow-lg shadow-[var(--color-primary)]/20";

type WizardLayoutProps = {
  currentStep: number;
  stepTitle: string;
  stepSubtitle?: string;
  canGoBack: boolean;
  canGoForward: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  onBack: () => void;
  onForward: () => void;
  onSubmit?: () => void;
  onReset: () => void;
  children: React.ReactNode;
};

/**
 * Wizard formunun sayfa şablonu.
 * Üstte progress + adım başlığı, ortada step content, altta navigation.
 * Progress bar'da "Sıfırla" linki var.
 */
export function WizardLayout({
  currentStep,
  stepTitle,
  stepSubtitle,
  canGoBack,
  canGoForward,
  isLastStep,
  isSubmitting,
  onBack,
  onForward,
  onSubmit,
  onReset,
  children,
}: WizardLayoutProps) {
  const progress = (currentStep / TOTAL_STEPS) * 100;

  // İlk açılışta içerik doğrudan görünür (sunucuda basılan iskeletin yerini
  // sessizce alır); kayarak gelme animasyonu yalnız adım değişince oynar.
  const [ilkAdim] = useState(currentStep);
  const [adimDegisti, setAdimDegisti] = useState(false);
  if (!adimDegisti && currentStep !== ilkAdim) setAdimDegisti(true);

  // Adım değişince odak yeni başlığa taşınır: ekran okuyucu adımı duyurur,
  // klavye odağı eski düğmede kalıp yeni adımın düğmesine basmaz.
  const baslikRef = useRef<HTMLHeadingElement>(null);
  const oncekiAdim = useRef(currentStep);
  useEffect(() => {
    if (oncekiAdim.current === currentStep) return;
    oncekiAdim.current = currentStep;
    baslikRef.current?.focus({ preventScroll: true });
  }, [currentStep]);

  // Alt gezinme çubuğunun yüksekliği → WhatsApp düğmesi üstüne kayar
  const altCubukRef = useRef<HTMLDivElement>(null);
  useAltCubukYuksekligi(altCubukRef, true);

  function handleResetClick() {
    const ok = window.confirm(
      "Tüm bilgileriniz silinecek ve baştan başlayacaksınız. Emin misiniz?"
    );
    if (ok) onReset();
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* PROGRESS BAR — üstte yapışkan */}
      <div className="sticky top-0 z-30 bg-[var(--color-bg)]/85 backdrop-blur-md border-b border-[var(--color-border-subtle)]">
        <div className="container-narrow py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] font-mono">
                Adım {currentStep} / {TOTAL_STEPS}
              </span>
              <span className="text-xs text-[var(--color-text-muted)] hidden sm:inline">
                • {Math.round(progress)}% tamamlandı
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetClick}
              className="-mr-2 flex min-h-11 items-center gap-1.5 px-2 text-xs text-[var(--color-text-muted)] hover:text-red-600 transition-colors duration-150"
              title="Formu sıfırla, baştan başla"
            >
              <RotateCcw size={12} />
              <span>Sıfırla</span>
            </button>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-[var(--color-border-subtle)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-hover)] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step indicators */}
          <div className="flex items-center gap-1.5 mt-3">
            {Array.from({ length: TOTAL_STEPS }, (_, i) => {
              const stepNum = i + 1;
              const isActive = stepNum === currentStep;
              const isCompleted = stepNum < currentStep;

              return (
                <div
                  key={stepNum}
                  className={`flex-1 h-0.5 rounded-full transition-all duration-500 ${
                    isCompleted
                      ? "bg-[var(--color-primary)]"
                      : isActive
                      ? "bg-[var(--color-primary)]"
                      : "bg-[var(--color-border-subtle)]"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* STEP CONTENT */}
      {/* <main> değil: kök yerleşimde zaten bir <main> var */}
      <div className="flex-1 py-12 md:py-20">
        <div className="container-narrow">
          <div className="max-w-2xl mb-12">
            <h1
              ref={baslikRef}
              tabIndex={-1}
              className="text-3xl md:text-5xl font-bold leading-tight tracking-tight outline-none"
            >
              {stepTitle}
            </h1>
            {stepSubtitle && (
              <p className="mt-4 text-lg text-[var(--color-text-secondary)] leading-relaxed">
                {stepSubtitle}
              </p>
            )}
          </div>

          <div key={currentStep} className={adimDegisti ? "animate-slideInRight" : undefined}>
            {children}
          </div>
        </div>
      </div>

      {/* NAVIGATION — altta yapışkan */}
      <div
        ref={altCubukRef}
        className="sticky bottom-0 z-30 bg-[var(--color-bg)]/85 backdrop-blur-md border-t border-[var(--color-border-subtle)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="container-narrow py-4 md:py-5">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              disabled={!canGoBack || isSubmitting}
              className="flex min-h-12 min-w-12 items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] hover:border-[var(--color-border)] active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100 transition-[background-color,border-color,opacity,scale] duration-150 ease-out"
              aria-label="Önceki adım"
            >
              <ChevronLeft size={18} />
              <span className="hidden sm:inline">Geri</span>
            </button>

            <div className="hidden md:flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
              <span className={`flex items-center gap-1 ${isLastStep ? "invisible" : ""}`}>
                <kbd className="px-2 py-0.5 bg-[var(--color-surface)] border border-[var(--color-border-subtle)] rounded font-mono text-[10px]">
                  Enter
                </kbd>
                <span>ile devam et</span>
              </span>
            </div>

            {isLastStep ? (
              <button
                key="gonder"
                type="button"
                onClick={onSubmit}
                disabled={!canGoForward || isSubmitting}
                aria-busy={isSubmitting}
                className={BIRINCIL_DUGME}
              >
                {/* İki etiket aynı ızgara hücresinde üst üste: düğme her zaman
                    en geniş etiket kadar → "Gönderiliyor..." geçişinde genişlik
                    değişmez. Görünmeyen etiket `invisible` ile gizli. */}
                <span className="grid">
                  <span
                    className={`col-start-1 row-start-1 flex items-center justify-center gap-2 ${isSubmitting ? "invisible" : ""}`}
                  >
                    {GONDERIM_METNI.gonder}
                    <ChevronRight size={18} aria-hidden="true" />
                  </span>
                  <span
                    className={`col-start-1 row-start-1 flex items-center justify-center gap-2 ${isSubmitting ? "" : "invisible"}`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    />
                    {GONDERIM_METNI.gonderiliyor}
                  </span>
                </span>
              </button>
            ) : (
              <button
                key="devam"
                type="button"
                onClick={onForward}
                disabled={!canGoForward || isSubmitting}
                className={BIRINCIL_DUGME}
              >
                <span>Devam</span>
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
