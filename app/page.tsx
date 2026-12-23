import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { sayfaMeta } from "@/lib/seo";
import { ANA_MECRALAR } from "@/lib/formats";
import {
  TOPLAM,
  sayiTr,
  erisimEtiketi,
  getIl,
  getIller,
  getIllerByFormat,
  slugifyTr,
} from "@/src/data/envanter";
import { isStandalone, bolgeOfIl } from "@/src/data/bolgeler";
import { getSehirFotolar } from "@/src/data/content/sehir-fotolar";
import { HeroHarita } from "@/components/HeroHarita";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { IlDizini, type DizinIl } from "@/components/anasayfa/IlDizini";
import { SSS_KISA_YOL } from "@/src/data/content/sss";
import {
  ANA_SAYFA_LOGOLARI,
  IS_BIRLIKLERI_KPI,
} from "@/src/data/content/is-birlikleri";
import {
  AS_GIRIS,
  AS_SAHADAN,
  AS_MECRALAR,
  AS_ILLER,
  AS_REFERANSLAR,
  AS_KAPANIS,
} from "@/src/data/content/ana-sayfa";

// Ana sayfa: layout default'unun template'ine düşmemesi için title.absolute kullan.
// Layout'un title.template'i "%s | Objektif Kriter" — homepage'te çift "Objektif Kriter"
// olmaması için absolute ile override.
export const metadata: Metadata = sayfaMeta({
  title: `Objektif Kriter — Türkiye OOH Reklam | ${TOPLAM.il} İl, ${sayiTr(TOPLAM.unite)} Reklam Ünitesi`,
  absolute: true,
  description:
    `Doğru lokasyonda, doğru zamanda, doğru kitleye. Türkiye'nin ${TOPLAM.il} ilinde ${sayiTr(TOPLAM.unite)} reklam ünitesi ile billboard, CLP, megalight ve dijital OOH reklam çözümleri. Mesai saatlerinde 15 dakikada teklif.`,
  path: "/",
});

/** "{il}" gibi yer tutucuları doldurur — metinler içerik dosyasında, rakamlar envanterden */
function doldur(metin: string, degerler: Record<string, string | number>): string {
  return metin.replace(/\{(\w+)\}/g, (_, k: string) => String(degerler[k] ?? `{${k}}`));
}

/** İl bağlantısı: standalone il → kendi sayfası, taşınan il → bölge sayfası (/envanter ile aynı kural) */
function ilHref(slug: string): string {
  if (isStandalone(slug)) return `/sehir/${slug}`;
  const b = bolgeOfIl(slug);
  return b ? `/bolge/${b.slug}` : `/sehir/${slug}`;
}

export default function Home() {
  const R = {
    il: TOPLAM.il,
    unite: sayiTr(TOPLAM.unite),
    mecra: TOPLAM.mecra,
    erisim: erisimEtiketi(),
  };

  // Sahadan — manifestteki gerçek kareler (w/h manifestten; mecra etiketi manifestten)
  const kareler = AS_SAHADAN.kareler.flatMap((k) => {
    const foto = getSehirFotolar(k.il).find((f) => f.dosya === k.dosya);
    const il = getIl(k.il);
    // Manifestte olmayan kare derlemeyi durdurur (ızgara eksik kalmasın)
    if (!foto || !il) throw new Error(`AS_SAHADAN: manifestte yok → ${k.il}/${k.dosya}`);
    return [{ ...foto, il: il.il, href: ilHref(k.il), src: `/images/sehir/${k.il}/${foto.dosya}` }];
  });

  // Mecralar — 6 ana mecra, adet ve il sayısı envanterden, büyükten küçüğe
  const mecralar = ANA_MECRALAR.map((m) => {
    const iller = getIllerByFormat(m.key);
    return {
      key: m.key,
      ad: m.name,
      aciklama: m.tagline,
      adet: iller.reduce((s, x) => s + x.adet, 0),
      ilSayisi: iller.length,
    };
  }).sort((a, b) => b.adet - a.adet);
  const digerMecraSayisi = Math.max(0, TOPLAM.mecra - ANA_MECRALAR.length);

  // İl dizini (envanterdeki tüm iller) — büyükten küçüğe; eşitlikte Türkçe alfabetik.
  // Alfabetik sırada yalnız havalimanı ekranı kalan iller (toplam 1-3) araya
  // karışıp göze batıyordu; arama kutusu yine her ili bulur.
  const dizin: DizinIl[] = getIller()
    .map((il) => {
      const slug = slugifyTr(il.il);
      return { ad: il.il, href: ilHref(slug), toplam: il.toplam, toplamMetin: sayiTr(il.toplam) };
    })
    .sort((a, b) => b.toplam - a.toplam || a.ad.localeCompare(b.ad, "tr"));

  const kpi = (i: number) => IS_BIRLIKLERI_KPI[i]?.deger ?? "";

  return (
    <>
      {/*
       * AKIŞ (G13, 2026-12-23 — Hakan: "hâlâ yapay zekâ üretimi ve amatör görünüyor"):
       * Giriş (harita) → Sahadan (gerçek saha fotoğrafları) → Mecralar (envanter
       * listesi) → İl dizini (arama) → Referanslar (sabit ızgara) → Kapanış
       * (süreç + Satış ekibi). Metinler: src/data/content/ana-sayfa.ts.
       * Kaldırılanlar (G12 sırasına göre): sayma animasyonlu rakam şeridi,
       * FormatShowcase (yapay zekâ görselli kaydırmalı vitrin), akan logo
       * şeridi + KPI kutusu, "4 adımda yayında" kartları, süs okları, renk
       * geçişli başlıklar ve kayarak belirme animasyonları. Bileşen dosyaları
       * (FormatShowcase, LogoMarquee, CountUp) silinmedi.
       *
       * NOT: "15 dakikada nasıl" mekanizma bölümü kaldırılmıştı (akıllı süreç +
       * 3 kart). İleride yapay zeka destekli "Hakan K." isimli AI ajan ile
       * mesajlaşma deneyimine evrilecek — Faz 4 kapsamı. Bkz: docs/roadmap.md.
       */}

      {/* GİRİŞ — koyu bant; sol metin, sağ il nabzı haritası (G11) */}
      <section className="band-dark relative overflow-hidden">
        <div className="container-narrow w-full py-16 md:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
            <div className="min-w-0 space-y-8">
              <p className="text-sm md:text-base text-[var(--color-text-muted)]">
                {AS_GIRIS.slogan}
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight text-balance text-white">
                {doldur(AS_GIRIS.baslikOnce, R)}{" "}
                <span className="text-[var(--color-primary)] tabular-nums">
                  {doldur(AS_GIRIS.baslikVurgu, R)}
                </span>{" "}
                {doldur(AS_GIRIS.baslikSonra, R)}
              </h1>
              <p className="max-w-xl text-lg md:text-xl leading-relaxed text-[var(--color-text-secondary)]">
                {AS_GIRIS.altMetin}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/teklif-al" className="btn-primary">
                  {AS_GIRIS.birincilCta}
                  <ArrowRight size={18} />
                </Link>
                <Link href="/envanter" className="btn-secondary">
                  {AS_GIRIS.ikincilCta}
                </Link>
              </div>
              <div className="space-y-1 border-t border-white/10 pt-5">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {doldur(AS_GIRIS.olgular, R)}
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">{AS_GIRIS.dipnot}</p>
              </div>
            </div>
            <div className="min-w-0">
              <HeroHarita />
            </div>
          </div>
        </div>
      </section>

      {/* SAHADAN — gerçek saha fotoğrafları (sehir-fotolar.ts manifesti) */}
      <section className="py-16 md:py-24">
        <div className="container-narrow space-y-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl md:text-4xl font-bold">{AS_SAHADAN.baslik}</h2>
            <p className="max-w-md text-[var(--color-text-secondary)]">{AS_SAHADAN.altMetin}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {kareler.map((k) => (
              <Link key={k.dosya} href={k.href} className="group block">
                <figure className="m-0">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-surface)]">
                    <Image
                      src={k.src}
                      alt={`${k.il} — ${k.mecra} uygulaması`}
                      fill
                      sizes="(min-width: 1024px) 270px, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="pt-2 text-sm text-[var(--color-text-secondary)]">
                    <span className="font-medium text-[var(--color-text-primary)]">{k.il}</span>
                    {" · "}
                    {k.mecra}
                  </figcaption>
                </figure>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MECRALAR — envanter listesi (adet + il sayısı envanterden) */}
      <section className="border-t border-[var(--color-border-subtle)] py-16 md:py-24">
        <div className="container-narrow grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 className="text-3xl md:text-4xl font-bold">{AS_MECRALAR.baslik}</h2>
            <p className="text-[var(--color-text-secondary)]">{AS_MECRALAR.altMetin}</p>
            <Link
              href="/mecralar"
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-[var(--color-primary)] hover:underline underline-offset-4"
            >
              {doldur(AS_MECRALAR.digerLink, { sayi: digerMecraSayisi })}
              <ArrowRight size={16} />
            </Link>
          </div>
          <ul className="lg:col-span-8 border-t border-[var(--color-border-subtle)]">
            {mecralar.map((m) => (
              <li key={m.key} className="border-b border-[var(--color-border-subtle)]">
                <Link
                  href={`/mecralar#${m.key}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)]">
                      {m.ad}
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </span>
                    <span className="mt-0.5 block text-sm text-[var(--color-text-secondary)]">
                      {m.aciklama}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block text-2xl md:text-3xl font-bold tabular-nums text-[var(--color-text-primary)]">
                      {sayiTr(m.adet)}
                    </span>
                    <span className="block text-sm text-[var(--color-text-muted)]">
                      {m.ilSayisi} {AS_MECRALAR.ilEki}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* İL DİZİNİ — envanterdeki tüm iller, arama */}
      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface)] py-16 md:py-24">
        <div className="container-narrow space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold">{doldur(AS_ILLER.baslik, R)}</h2>
              <p className="text-[var(--color-text-secondary)]">{AS_ILLER.altMetin}</p>
            </div>
            <Link
              href="/envanter"
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-[var(--color-primary)] hover:underline underline-offset-4"
            >
              {AS_ILLER.haritaLink}
              <ArrowRight size={16} />
            </Link>
          </div>
          <IlDizini
            iller={dizin}
            aramaEtiketi={AS_ILLER.aramaEtiketi}
            aramaYerTutucu={AS_ILLER.aramaYerTutucu}
            sonucYok={AS_ILLER.sonucYok}
            tumunuGoster={doldur(AS_ILLER.tumunuGoster, R)}
          />
        </div>
      </section>

      {/* REFERANSLAR — sabit logo ızgarası (kamu/siyasi grup /markalar'da) */}
      <section className="border-t border-[var(--color-border-subtle)] py-16 md:py-24">
        <div className="container-narrow space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold">{AS_REFERANSLAR.baslik}</h2>
            <p className="text-[var(--color-text-secondary)]">
              {doldur(AS_REFERANSLAR.altMetin, { ajans: kpi(0), marka: kpi(1) })}
            </p>
          </div>
          <ul className="grid grid-cols-3 border-l border-t border-[var(--color-border-subtle)] md:grid-cols-4 lg:grid-cols-6">
            {ANA_SAYFA_LOGOLARI.map((logo) => (
              <li
                key={logo.dosyaAdi}
                className="flex h-20 items-center justify-center border-b border-r border-[var(--color-border-subtle)] px-3 md:h-24"
                title={logo.markaAdi}
              >
                <div className="relative h-11 w-full max-w-[128px] md:h-14 md:max-w-[148px]">
                  <Image
                    src={`/logos/${logo.dosyaAdi}.png`}
                    alt={logo.markaAdi}
                    fill
                    sizes="148px"
                    className="object-contain"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* KAPANIŞ — süreç (somut) + Satış ekibi */}
      <section className="border-t border-[var(--color-border-subtle)] py-16 md:py-24">
        <div className="container-narrow grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-4xl font-bold">{AS_KAPANIS.surecBaslik}</h2>
            <ol className="mt-8 border-t border-[var(--color-border-subtle)]">
              {AS_KAPANIS.surec.map((adim, i) => (
                <li
                  key={adim.baslik}
                  className="grid grid-cols-[2rem_1fr] gap-x-4 border-b border-[var(--color-border-subtle)] py-4 sm:grid-cols-[2rem_11rem_1fr]"
                >
                  <span className="pt-0.5 text-sm tabular-nums text-[var(--color-text-muted)]">
                    {i + 1}
                  </span>
                  <span className="font-semibold text-[var(--color-text-primary)]">{adim.baslik}</span>
                  <span className="col-start-2 text-sm text-[var(--color-text-secondary)] sm:col-start-3">
                    {adim.metin}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-bold">{AS_KAPANIS.ekipBaslik}</h2>
                <p className="text-[var(--color-text-secondary)]">{AS_KAPANIS.ekipMetin}</p>
              </div>
              <Link href="/teklif-al" className="btn-primary w-full justify-center">
                {AS_KAPANIS.teklifCta}
                <ArrowRight size={18} />
              </Link>
              <ul className="space-y-1 text-[15px]">
                <li>
                  <a
                    href={`mailto:${AS_KAPANIS.eposta}`}
                    className="flex min-h-11 items-center gap-3 text-[var(--color-text-primary)] hover:text-[var(--color-primary)]"
                  >
                    <Mail size={18} aria-hidden="true" className="shrink-0 text-[var(--color-text-muted)]" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{AS_KAPANIS.eposta}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={AS_KAPANIS.telefonHref}
                    className="flex min-h-11 items-center gap-3 text-[var(--color-text-primary)] hover:text-[var(--color-primary)]"
                  >
                    <Phone size={18} aria-hidden="true" className="shrink-0 text-[var(--color-text-muted)]" />
                    {AS_KAPANIS.telefonGorunen}
                  </a>
                </li>
                <li>
                  <a
                    href={AS_KAPANIS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-3 text-[var(--color-text-primary)] hover:text-[var(--color-primary)]"
                  >
                    <WhatsAppIcon size={18} className="shrink-0 text-[var(--color-text-muted)]" />
                    {AS_KAPANIS.whatsappEtiket}
                  </a>
                </li>
              </ul>
              <p className="border-t border-[var(--color-border-subtle)] pt-4 text-sm text-[var(--color-text-muted)]">
                {SSS_KISA_YOL.oncesi}{" "}
                <Link
                  href="/sss"
                  className="font-medium text-[var(--color-primary)] underline-offset-4 hover:underline"
                >
                  {SSS_KISA_YOL.link}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
