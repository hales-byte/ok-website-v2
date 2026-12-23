"use client";

import {
  useReducer,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { formReducer, initialState } from "../state";
import {
  saveFormState,
  loadFormState,
  clearFormState,
  getStoredProgress,
  type StoredProgress,
} from "../storage";
import { isCurrentStepValid, isFormSubmittable } from "../validation";
import { TOTAL_STEPS } from "../types";
import { submitTeklif } from "../submit-action";
import { titleCaseTr } from "@/lib/turkiye-sehirler";
import { getFormatByKey } from "@/lib/formats";
import { getStepInfo } from "../step-info";
import { WizardLayout } from "./WizardLayout";
import { WizardIskelet } from "./WizardIskelet";
import { ResumeBanner } from "./ResumeBanner";
import { Step1Segment } from "./Step1Segment";
import { Step2Sehirler } from "./Step2Sehirler";
import { Step3Formatlar } from "./Step3Formatlar";
import { Step4ButceZaman } from "./Step4ButceZaman";
import { Step5Iletisim } from "./Step5Iletisim";
import { Step6Onay } from "./Step6Onay";
import { OnayKarti } from "./OnayKarti";
import { HataKutusu } from "./HataKutusu";
import { HATA_KUTUSU } from "@/src/data/content/teklif-etkilesim";

/** Ad/e-posta adımı — bu bilgiler tarayıcıda saklanmaz, geri dönüşte tekrar sorulur */
const ILETISIM_ADIMI = 5;

/**
 * Multi-step form wizard'ın ana orchestration bileşeni.
 * UX iyileştirmeleri:
 *   - Resume Banner (yarım kalan formdan haberdar et)
 *   - 7 gün veri sıfırlama (storage'da)
 *   - URL deep linking (?step=N)
 *   - Sıfırla butonu
 */
export function TeklifWizard() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [hydrated, setHydrated] = useState(false);
  const [resumeData, setResumeData] = useState<StoredProgress | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  // Spam koruması: honeypot ref (gizli input controlled value, gerçek kullanıcı
  // dolduramaz) + form mount unix timestamp (server-side <3sn submit'leri reddeder).
  // useState lazy init Date.now()'u sadece mount'ta bir kez çağırır — saf değer
  // sonraki render'larda korunur. (useRef'te initializer impure sayılır.)
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [formStartTime] = useState(() => Date.now());

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // URL update'larında loop oluşmasın diye guard
  const isInternalUpdate = useRef(false);

  // ─── HYDRATE: localStorage + URL'den initial state ───
  useEffect(() => {
    const saved = loadFormState();
    const progress = getStoredProgress();
    const stepFromUrl = parseInt(searchParams?.get("step") || "1", 10);
    const validStepFromUrl =
      !isNaN(stepFromUrl) && stepFromUrl >= 1 && stepFromUrl <= TOTAL_STEPS;

    // Envanter haritasından deep-link: ?sehir=ANKARA gibi parametre form'u
    // o şehirle başlatır. Title case'e dönüştürüp state'e prefill ediyoruz.
    // localStorage'daki eski state varsa bile URL önceliklidir — kullanıcı
    // "Ankara için teklif al" tıkladıysa Ankara'yı görmek istiyor.
    const sehirFromUrl = searchParams?.get("sehir");
    const sehirPrefill = sehirFromUrl ? [titleCaseTr(sehirFromUrl)] : null;

    // FormatShowcase "fiyatı sor" CTA'sı: ?format=billboard gibi parametre
    // form'u o mecrayla başlatır. Ana listede olmayan key'ler atılır.
    const formatFromUrl = searchParams?.get("format");
    const formatPrefill =
      formatFromUrl && getFormatByKey(formatFromUrl) ? [formatFromUrl] : null;

    if (saved && progress && progress.completedSteps > 0) {
      // localStorage'da kayıt var
      // URL'de sehir/format varsa stored seçimleri override et (taze CTA niyeti)
      const mergedSehirler = sehirPrefill ?? saved.sehirler;
      const mergedFormatlar = formatPrefill ?? saved.formatlar;
      if (validStepFromUrl && stepFromUrl > 1) {
        // URL'de spesifik step → direkt ona git (deep link)
        dispatch({
          type: "LOAD_FROM_STORAGE",
          state: {
            ...saved,
            sehirler: mergedSehirler,
            formatlar: mergedFormatlar,
            // İletişim bilgileri KVKK gereği saklanmaz; yenilenen 6. adım
            // eksik kalır → kullanıcı bilgilerini gireceği 5. adıma döner.
            currentStep: Math.min(stepFromUrl, ILETISIM_ADIMI),
          },
        });
      } else {
        // URL'de step yok → state'i yükle ama Adım 1'den başla, banner göster
        dispatch({
          type: "LOAD_FROM_STORAGE",
          state: {
            ...saved,
            sehirler: mergedSehirler,
            formatlar: mergedFormatlar,
            currentStep: 1,
          },
        });
        // sehir/format override varsa banner gösterme (kullanıcı yeni akışta)
        if (!sehirPrefill && !formatPrefill) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot hydration: localStorage + URL'i okuyup başlangıç state'ine sokuyoruz, sürekli senkronizasyon yok
          setResumeData(progress);
          setShowBanner(true);
        }
      }
    } else if (validStepFromUrl && stepFromUrl > 1) {
      // localStorage boş ama URL'de step var → URL geçersiz, Adım 1'e zorla
      isInternalUpdate.current = true;
      router.replace(pathname, { scroll: false });
    } else {
      // localStorage boş; URL'den prefill varsa state'e bas
      if (sehirPrefill) {
        dispatch({ type: "SET_SEHIRLER", sehirler: sehirPrefill });
      }
      if (formatPrefill) {
        dispatch({ type: "SET_FORMATLAR", formatlar: formatPrefill });
      }
    }

    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── PERSISTENCE: state değişiminde localStorage'a yaz ───
  useEffect(() => {
    if (hydrated && !state.submitted) {
      saveFormState(state);
    }
  }, [state, hydrated]);

  // ─── URL SYNC: state.currentStep değişince URL'i güncelle ───
  useEffect(() => {
    if (!hydrated) return;
    if (state.submitted) return;

    isInternalUpdate.current = true;
    const newUrl =
      state.currentStep === 1
        ? pathname
        : `${pathname}?step=${state.currentStep}`;
    router.replace(newUrl, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.currentStep, hydrated, state.submitted]);

  // ─── HANDLERS ───
  const handleBack = useCallback(() => {
    dispatch({ type: "PREV_STEP" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleForward = useCallback(() => {
    if (isCurrentStepValid(state)) {
      dispatch({ type: "NEXT_STEP" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [state]);

  const handleReset = useCallback(() => {
    clearFormState();
    dispatch({ type: "RESET" });
    setShowBanner(false);
    setResumeData(null);
    isInternalUpdate.current = true;
    router.replace(pathname, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleResumeFromBanner = useCallback(() => {
    if (resumeData) {
      dispatch({
        type: "GO_TO_STEP",
        step: Math.min(resumeData.currentStep, ILETISIM_ADIMI),
      });
    }
    setShowBanner(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [resumeData]);

  // Çift gönderim kilidi: dispatch → yeniden çizim arasındaki kısa aralıkta
  // ikinci tık / Enter yeni bir istek açmasın (state kapanışı bayat olabilir).
  const gonderimKilidi = useRef(false);

  const handleSubmit = useCallback(async () => {
    if (gonderimKilidi.current) return;
    // Sessizce dönmek yerine sebebi söyle: sayfa yenilendiğinde PII
    // localStorage'dan bilinçli silindiği için ad soyad/e-posta boşalabiliyor
    // ve buton "ölü" görünüyordu.
    if (!isFormSubmittable(state)) {
      dispatch({
        type: "SUBMIT_ERROR",
        error:
          "İletişim bilgileriniz eksik görünüyor — lütfen bir önceki adıma dönüp ad soyad ve e-posta alanlarını doldurun.",
      });
      return;
    }

    gonderimKilidi.current = true;
    dispatch({ type: "SUBMITTING" });

    try {
      const meta = {
        honeypot: honeypotRef.current?.value ?? "",
        formStartTime,
      };
      const result = await submitTeklif(state, meta);

      if (result.success) {
        dispatch({ type: "SUBMITTED" });
        clearFormState();
      } else {
        dispatch({ type: "SUBMIT_ERROR", error: result.error });
      }
    } catch {
      // Ağ kopması vb. — tarayıcının İngilizce hata metni ("Failed to fetch")
      // kullanıcıya gösterilmez; sakin Türkçe açıklama verilir.
      dispatch({ type: "SUBMIT_ERROR", error: HATA_KUTUSU.baglanti });
    } finally {
      gonderimKilidi.current = false;
    }
  }, [state, formStartTime]);

  // ─── KLAVYE ───
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;

      if (target.tagName === "TEXTAREA") return;

      if (e.key === "Enter" && !e.shiftKey) {
        // Basılı tutulan Enter adımları zincirleme geçmesin.
        if (e.repeat) return;
        // Odak bir düğme/link/form alanındaysa Enter o öğenin kendi işidir.
        // (Aksi halde aynı tuş hem adımı ilerletip hem yeni adımın düğmesine
        // basıyor, "Geri"/"Düzenle"/KVKK linkinde bile form gönderiliyordu.)
        if (target.closest("a, button, input, select, textarea, [role='button']")) return;
        // Son adımda klavye kısayolu YOK: gönderim yalnız "Talebi Gönder"
        // düğmesiyle, özet ve KVKK metni görüldükten sonra yapılır.
        if (state.currentStep < TOTAL_STEPS && isCurrentStepValid(state)) {
          handleForward();
        }
      } else if (e.key === "Escape" && state.currentStep > 1) {
        dispatch({ type: "PREV_STEP" });
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [state, handleForward]);

  // ─── RENDER ───
  // Sunucu HTML'iyle aynı iskelet — hydration sırasında görünüm sıçramaz.
  if (!hydrated) {
    return <WizardIskelet />;
  }

  if (state.submitted) {
    return <OnayKarti />;
  }

  const stepInfo = getStepInfo(state.currentStep);

  return (
    <>
      {/* RESUME BANNER — yarım kalan formdan haber */}
      {showBanner && resumeData && (
        <ResumeBanner
          step={Math.min(resumeData.currentStep, ILETISIM_ADIMI)}
          ageHours={resumeData.ageHours}
          completedSteps={resumeData.completedSteps}
          totalSteps={TOTAL_STEPS}
          onResume={handleResumeFromBanner}
          onReset={handleReset}
        />
      )}

      <WizardLayout
        currentStep={state.currentStep}
        stepTitle={stepInfo.title}
        stepSubtitle={stepInfo.subtitle}
        canGoBack={state.currentStep > 1}
        canGoForward={isCurrentStepValid(state)}
        isLastStep={state.currentStep === TOTAL_STEPS}
        isSubmitting={state.submitting}
        onBack={handleBack}
        onForward={handleForward}
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        {state.currentStep === 1 && (
          <Step1Segment state={state} dispatch={dispatch} />
        )}
        {state.currentStep === 2 && (
          <Step2Sehirler state={state} dispatch={dispatch} />
        )}
        {state.currentStep === 3 && (
          <Step3Formatlar state={state} dispatch={dispatch} />
        )}
        {state.currentStep === 4 && (
          <Step4ButceZaman state={state} dispatch={dispatch} />
        )}
        {state.currentStep === 5 && (
          <Step5Iletisim state={state} dispatch={dispatch} />
        )}
        {state.currentStep === 6 && (
          <Step6Onay state={state} dispatch={dispatch} />
        )}

        {/*
         * Honeypot input — bot spam koruması.
         * Görünmez (left:-9999px), klavye odaklanamaz (tabIndex=-1),
         * screen reader gizli (aria-hidden), şifre yöneticisi doldurmasın
         * diye autoComplete=off + name="website" (klişe alan).
         * Gerçek kullanıcı dolduramaz; bot otomatik form doldurma yaparken
         * bu alanı dolduracaktır → server-side reject.
         */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-9999px",
            top: "-9999px",
            width: 1,
            height: 1,
            overflow: "hidden",
          }}
        >
          <label htmlFor="hp-website">Website (boş bırakın)</label>
          <input
            ref={honeypotRef}
            id="hp-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>

        {/* Hata: sakin kutu + veriler korunur + "Tekrar dene" (yalnız form
            gönderilebilir durumdaysa — eksik alan hatasında geri dönmek gerekir) */}
        <HataKutusu
          mesaj={state.error}
          tekrarDeneniyor={state.submitting}
          onTekrarDene={isFormSubmittable(state) ? handleSubmit : undefined}
        />
      </WizardLayout>
    </>
  );
}
