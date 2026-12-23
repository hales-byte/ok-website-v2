import Link from "next/link";
import { TOPLAM, sayiTr } from "@/src/data/envanter";
import {
  ArrowRight,
  Briefcase,
  BarChart3,
  ShieldCheck,
  Layers,
  MapPin,
  Check,
  X,
} from "lucide-react";
import type { Metadata } from "next";
import { sayfaMeta } from "@/lib/seo";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CountUp } from "@/components/CountUp";
import { CustomerProof } from "@/components/CustomerProof";
import { SectionHeader } from "@/components/SectionHeader";
import { LogoWall } from "@/components/LogoWall";
import {
  IS_BIRLIKLERI,
  MARKA_LOGOLARI,
  KAMU_SIYASI_LOGOLARI,
  KAMU_SIYASI_METIN,
} from "@/src/data/content/is-birlikleri";

export const metadata: Metadata = sayfaMeta({
  title: "Markalar İçin OOH Reklam Çözümleri",
  description:
    `Kurumsal markalar için Türkiye geneli OOH planlama. Stratejik medya, raporlanabilir kampanyalar, sektörel deneyim. ${TOPLAM.il} ilde ${sayiTr(TOPLAM.unite)} reklam ünitesi.`,
  path: "/markalar",
});

function getStats() {
  // TEK doğruluk kaynağı: src/data/envanter.json (Supabase kaldırıldı)
  return { sehirSayisi: TOPLAM.il, yuzSayisi: TOPLAM.unite };
}

const valueProps = [
  {
    icon: MapPin,
    title: "Türkiye geneli kapsam",
    desc: `Marmara'dan Doğu Anadolu'ya ${TOPLAM.il} ilde aktif lokasyon. Tier-1 illerin yanında tier-2 ve tier-3 şehirlerde de varız — markanızın izi metropolün dışına da çıkar.`,
  },
  {
    icon: Layers,
    title: "Stratejik medya planlaması",
    desc: "Mecra kombinasyonu (billboard + CLP + LED) ile farklı temas noktalarında frekans kuruyoruz. Tek mecra yerine optimal karışım.",
  },
  {
    icon: ShieldCheck,
    title: "Kurumsal disiplin",
    desc: "KVKK uyumlu süreçler, sözleşme şeffaflığı, vade ve ödeme esnekliği. Satınalma ekibinizle pürüzsüz çalışırız.",
  },
];

const sureclar = [
  {
    num: "01",
    title: "Brief & strateji",
    desc: "Marka pozisyonunuz, hedef kitleniz ve kampanya hedefiniz üzerinden başlıyoruz. KPI'lar netleşiyor.",
  },
  {
    num: "02",
    title: "Lokasyon planı",
    desc: "Demografik veri, trafik yoğunluğu ve sektörel deneyimle birleşen şehir-mecra kombinasyonu. Tahmin değil, kanıtlanabilir öneri.",
  },
  {
    num: "03",
    title: "Üretim & yayın",
    desc: "Tasarım onayından baskıya, lojistikten asıma kadar süreç bizde. Pazarlama ekibinizin tek temas noktası.",
  },
];

export default async function MarkalarPage() {
  const stats = getStats();

  return (
    <>
      {/* HERO */}
      <section className="pt-24 pb-20 border-b border-[var(--color-border-subtle)]">
        <div className="container-narrow">
          <ScrollReveal direction="up" duration={1000} priority>
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-[var(--color-primary)] font-medium">
                <Briefcase size={16} />
                Markalar
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                Markanızın izi{" "}
                <span className="text-gradient">{stats.sehirSayisi}+ şehirde</span>,
                doğru sokakta.
              </h1>
              <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">
                Stratejik medya planlaması, raporlanabilir kampanya yönetimi ve
                sektörel deneyimle desteklenen lokasyon önerileri — kurumsal
                markaların açıkhava operasyonunda aradığı disipline buluşalım.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-4">
                <Link href="/teklif-al" className="btn-primary">
                  Teklif Al
                  <ArrowRight size={18} />
                </Link>
                <Link href="/envanter" className="btn-secondary">
                  Envanteri İnceleyin
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SAYAÇ */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="container-narrow py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <ScrollReveal direction="up" delay={0}>
              <div>
                <div className="text-4xl lg:text-6xl font-bold text-gradient">
                  <CountUp end={stats.sehirSayisi} duration={1800} />
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
                  Aktif Şehir
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={120}>
              <div>
                <div className="text-4xl lg:text-6xl font-bold text-gradient">
                  <CountUp
                    end={stats.yuzSayisi}
                    formatTr
                    duration={2200}
                  />
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
                  Reklam Ünitesi
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={240}>
              <div>
                <div className="text-4xl lg:text-6xl font-bold text-gradient">
                  <CountUp end={TOPLAM.mecra} duration={1600} />
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
                  Mecra Türü
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* DEĞER ÖNERİLERİ */}
      <section className="py-24">
        <div className="container-narrow">
          <ScrollReveal direction="up">
            <div className="max-w-2xl mb-16">
              <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                Markalar için neden biz?
              </div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Kurumsal disiplinle çalışan bir partner
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {valueProps.map((vp, i) => {
              const Icon = vp.icon;
              return (
                <ScrollReveal
                  key={vp.title}
                  direction="up"
                  delay={i * 100}
                  duration={700}
                >
                  <div className="h-full p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border-subtle)] hover:border-[var(--color-primary)]/40 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center mb-5">
                      <Icon size={24} className="text-[var(--color-primary)]" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{vp.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {vp.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* KARŞILAŞTIRMA TABLOSU — Tipik OOH ajansı vs. Objektif Kriter */}
      <section className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="container-narrow">
          <ScrollReveal direction="up">
            <div className="max-w-2xl mb-12">
              <div className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                Şeffaflık karşılaştırması
              </div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Tipik OOH ajansı vs. Objektif Kriter
              </h2>
              <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
                Sektördeki tipik bir tedarikçinin sunduğu görünürlüğü
                karşılaştırın — neyin değiştiğini somut görün.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={120}>
            <div className="overflow-x-auto rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
              <table className="w-full text-sm md:text-base">
                <thead>
                  <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg)]/50">
                    <th className="text-left p-4 md:p-5 font-semibold text-[var(--color-text-muted)]">
                      Kriter
                    </th>
                    <th className="text-left p-4 md:p-5 font-semibold text-[var(--color-text-muted)]">
                      Tipik OOH ajansı
                    </th>
                    <th className="text-left p-4 md:p-5 font-semibold text-[var(--color-primary)]">
                      Objektif Kriter
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      kriter: "Şehir kapsamı",
                      tipik: "&ldquo;Türkiye geneli&rdquo; lafı, sayı yok",
                      ok: `${TOPLAM.il} il, canlı sayım`,
                      okIyi: true,
                    },
                    {
                      kriter: "Reklam yüzü envanteri",
                      tipik: "Genelde teklif sırasında PDF",
                      ok: `${sayiTr(TOPLAM.unite)} ünite, public görünür`,
                      okIyi: true,
                    },
                    {
                      kriter: "Şehir-bazlı detay sayfası",
                      tipik: "Yok",
                      ok: `${TOPLAM.il} ilin tamamı için şehir/bölge sayfası, mecra dağılımı dahil`,
                      okIyi: true,
                    },
                    {
                      kriter: "Yanıt süresi taahhüdü",
                      tipik: "&ldquo;Hızlı dönüş&rdquo; lafı",
                      ok: "Mesai içinde 15 dakika",
                      okIyi: true,
                    },
                    {
                      kriter: "Teklif netliği",
                      tipik: "Sözleşme sonrasına kalır",
                      ok: "Briefe özel net teklif — mesai içinde 15 dakikada",
                      okIyi: true,
                    },
                    {
                      kriter: "Mecra çeşitliliği",
                      tipik: "Genelde 3-5 mecra",
                      ok: `${TOPLAM.mecra} mecra türü (klasik + dijital + havalimanı)`,
                      okIyi: true,
                    },
                    {
                      kriter: "Raporlama",
                      tipik: "Özet PDF, kampanya sonu",
                      ok: "Yayın takibi + fotoğraflı kontrol + kapsama metriği",
                      okIyi: true,
                    },
                    {
                      kriter: "İletişim kanalı",
                      tipik: "E-posta + tel; 1-2 gün cevap",
                      ok: "WhatsApp + form + e-posta; mesai içinde 15 dk",
                      okIyi: true,
                    },
                  ].map((row, i) => (
                    <tr
                      key={row.kriter}
                      className={`border-b border-[var(--color-border-subtle)] ${
                        i % 2 === 0 ? "bg-transparent" : "bg-[var(--color-bg)]/30"
                      } last:border-b-0`}
                    >
                      <td className="p-4 md:p-5 font-medium align-top">
                        {row.kriter}
                      </td>
                      <td className="p-4 md:p-5 text-[var(--color-text-secondary)] align-top">
                        <span className="inline-flex items-start gap-2">
                          <X
                            size={16}
                            className="text-[var(--color-text-muted)] shrink-0 mt-0.5"
                          />
                          <span
                            dangerouslySetInnerHTML={{ __html: row.tipik }}
                          />
                        </span>
                      </td>
                      <td className="p-4 md:p-5 align-top">
                        <span className="inline-flex items-start gap-2">
                          {row.okIyi ? (
                            <Check
                              size={16}
                              className="text-[var(--color-primary)] shrink-0 mt-0.5"
                              strokeWidth={2.5}
                            />
                          ) : null}
                          <span className="font-medium">{row.ok}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[var(--color-text-muted)] mt-3 text-center">
              Karşılaştırma sektördeki yaygın uygulamaları temsil eder;
              her ajansın hizmet seviyesi farklılık gösterebilir.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SÜREÇ */}
      <section className="py-24 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface)]/40">
        <div className="container-narrow">
          <ScrollReveal direction="up">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Brief&apos;inizi alıyoruz, kampanyayı bitiriyoruz
              </h2>
              <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
                Tek temas noktası, sözleşme şeffaflığı, raporla bitiş — büyük
                marka süreçlerine alışmış disiplinle.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sureclar.map((adim, i) => (
              <ScrollReveal
                key={adim.num}
                direction="up"
                delay={i * 120}
                duration={700}
              >
                <div className="space-y-3">
                  <div className="text-sm font-mono text-[var(--color-primary)]">
                    {adim.num}
                  </div>
                  <h3 className="text-xl font-bold">{adim.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {adim.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* GÜÇLÜ İŞ BİRLİKLERİ — logo duvarı, 30'un tamamı (G3) */}
      <section className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="container-narrow space-y-12">
          <ScrollReveal direction="up">
            <SectionHeader
              eyebrow={IS_BIRLIKLERI.eyebrow}
              title={IS_BIRLIKLERI.baslik}
              subtitle={IS_BIRLIKLERI.altMetin}
            />
          </ScrollReveal>
          <LogoWall logolar={MARKA_LOGOLARI} />

          {/* G13 (2026-12-23, Hakan onayı): kamu kurumu ve siyasi parti
              logoları ayrı başlık altında — ana sayfadan çıkarıldılar. */}
          <div className="space-y-6 pt-6 border-t border-[var(--color-border-subtle)]">
            <div className="max-w-2xl space-y-2">
              <h3 className="text-xl md:text-2xl font-bold">
                {KAMU_SIYASI_METIN.baslik}
              </h3>
              <p className="text-[var(--color-text-secondary)]">
                {KAMU_SIYASI_METIN.altMetin}
              </p>
            </div>
            <LogoWall logolar={KAMU_SIYASI_LOGOLARI} />
          </div>
        </div>
      </section>

      {/* SOSYAL KANIT (varsa) */}
      <CustomerProof />

      {/* ALT CTA */}
      <section className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="container-narrow">
          <ScrollReveal direction="up">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Markanızın bir sonraki kampanyasını birlikte planlayalım
              </h2>
              <p className="text-lg text-[var(--color-text-secondary)]">
                Sektörünüzü, hedefinizi ve bütçenizi paylaşın. Mesai saatlerinde 15 dakika içinde
                stratejik bir öneriyle dönelim.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-2 text-left">
                {[
                  "Stratejik medya planı",
                  "Raporlanabilir sonuç",
                  "Mesai içinde 15 dakika yanıt",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]"
                  >
                    <Check size={16} className="text-[var(--color-primary)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link href="/teklif-al" className="btn-primary">
                  Teklif Al
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
