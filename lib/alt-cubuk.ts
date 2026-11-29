"use client";

import { useEffect, type RefObject } from "react";

/**
 * Alt kenardaki çubukların (mobil "Teklif Al" çubuğu, form gezinme çubuğu)
 * görünür alanın altından ne kadar yer kapladığını `--alt-cubuk-h` CSS
 * değişkenine yazar. WhatsApp yüzen düğmesi bu değer kadar yukarı kayar →
 * ikisi üst üste binmez (M1 · Fitts).
 *
 * Değer çubuğun GERÇEK konumundan ölçülür (yükseklikten değil): yapışkan
 * (sticky) form çubuğu sayfa sonunda footer'la birlikte yukarı kayınca
 * WhatsApp da onun üstünde kalır. Çubuk ekranın üst yarısına çıkınca kayma
 * sıfırlanır (WhatsApp normal yerine döner, çubukla çakışma kalmaz).
 * Sadece `translate` değişir; sayfa düzeni kaymaz (CLS etkisi yok).
 */
export function useAltCubukYuksekligi(
  ref: RefObject<HTMLElement | null>,
  aktif: boolean
) {
  useEffect(() => {
    const kok = document.documentElement;
    const el = ref.current;
    // Pasif çubuk değişkene dokunmaz — aynı anda başka bir çubuk (ör. form
    // gezinme çubuğu) değeri yazmış olabilir; temizliği yalnız yazan yapar.
    if (!aktif || !el) return;

    const sabit = getComputedStyle(el).position === "fixed";
    let kare = 0;
    let sonDeger = "";
    const yaz = () => {
      kare = 0;
      const h = window.innerHeight;
      // Sabit (fixed) çubuk giriş animasyonundayken transform yüzünden ekran
      // dışında ölçülür; onun için düzen yüksekliği esas alınır.
      const ust = sabit ? h - el.offsetHeight : el.getBoundingClientRect().top;
      const kayma = ust < h && ust > h * 0.5 ? Math.round(h - ust) : 0;
      const deger = `${kayma}px`;
      if (deger !== sonDeger) {
        sonDeger = deger;
        kok.style.setProperty("--alt-cubuk-h", deger);
      }
    };
    const planla = () => {
      if (!kare) kare = requestAnimationFrame(yaz);
    };

    yaz();
    const gozlemci = new ResizeObserver(planla);
    gozlemci.observe(el);
    window.addEventListener("scroll", planla, { passive: true });
    window.addEventListener("resize", planla);
    return () => {
      gozlemci.disconnect();
      window.removeEventListener("scroll", planla);
      window.removeEventListener("resize", planla);
      if (kare) cancelAnimationFrame(kare);
      kok.style.removeProperty("--alt-cubuk-h");
    };
  }, [ref, aktif]);
}
