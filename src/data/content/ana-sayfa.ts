/**
 * ANA SAYFA (G13, 2026-12-23) — içerik dosyası (kural: metin koda gömülmez).
 *
 * Hakan (23.12): "hâlâ yapay zekâ üretimi ve amatör görünüyor". Yeni sayfa
 * şablon kalıbı yerine gerçek malzemeyle kurulur:
 *   Giriş (harita kalır) → Sahadan (gerçek saha fotoğrafları) → Mecralar
 *   (envanter listesi, gerçek adetler) → il dizini (arama) → Referanslar
 *   (sabit logo ızgarası) → Kapanış (somut süreç + Satış ekibi).
 * Rakamlar ASLA burada yazılmaz — sayfa envanter.json'dan türetip yerleştirir.
 * Kaldırılanlar: sayma animasyonlu rakam şeridi (giriş metniyle aynı rakamları
 * tekrar ediyordu), yapay zekâ görselli 4-6 ekranlık mecra vitrini, akan logo
 * şeridi, "4 adımda yayında" kartları, süs okları ve renk geçişli başlıklar.
 */

/** Giriş bandı. {il} {unite} {mecra} {erisim} yer tutucularını sayfa doldurur. */
export const AS_GIRIS = {
  /** Marka cümlesi — Plan 2'de korunması istenen ifade; artık küçük üst satır */
  slogan: "Doğru lokasyonda, doğru zamanda, doğru kitleye.",
  baslikOnce: "{il} ilde",
  baslikVurgu: "{unite}",
  baslikSonra: "açıkhava reklam ünitesi",
  altMetin:
    "Billboard, raket, pole banner, megalight ve LED ekran. İl il gerçek envanter; mesai saatlerinde 15 dakikada lokasyon önerisi.",
  birincilCta: "Teklif Al",
  ikincilCta: "Envanteri Gör",
  olgular: "{mecra} mecra türü · aylık {erisim} erişim*",
  dipnot:
    "* Aylık erişim; il nüfusları (TÜİK ADNKS 2025) ve günlük şehir ziyaretçileri üzerinden envantere bağlı hesaplanır.",
};

/**
 * Sahadan — sitede zaten yayında olan saha arşivinden (sehir-fotolar.ts) 8 kare.
 * Seçim: her ilden bir kare, mecra karışık. Dışarıda bırakılanlar: siyasi
 * aday afişi olan kare (mersin-giantboard-01) ve V7'den beri manifestte
 * olmayan Ordu kareleri. Değiştirmek için yalnız bu listeyi düzenle.
 */
export const AS_SAHADAN = {
  baslik: "Sahadan",
  altMetin:
    "Stok görsel değil: ekibimizin sahada yayına aldığı kampanyalardan kareler.",
  kareler: [
    { il: "gaziantep", dosya: "gaziantep-giantboard-01.webp" },
    { il: "diyarbakir", dosya: "diyarbakir-clp-01.webp" },
    { il: "batman", dosya: "batman-megalight-01.webp" },
    { il: "samsun", dosya: "samsun-billboard-01.webp" },
    { il: "trabzon", dosya: "trabzon-giantboard-01.webp" },
    { il: "erzurum", dosya: "erzurum-giantboard-01.webp" },
    { il: "tekirdag", dosya: "tekirdag-billboard-01.webp" },
    { il: "hatay", dosya: "hatay-clp-02.webp" },
  ],
};

/** Mecralar — 6 ana mecra; adet ve il sayısı envanterden. */
export const AS_MECRALAR = {
  baslik: "Mecralar",
  altMetin:
    "Altı ana mecra Türkiye genelindeki envanterin büyük bölümünü oluşturur. Adetler güncel envanterden gelir.",
  /** {sayi} = ana 6 dışında kalan mecra türü sayısı */
  digerLink: "Diğer {sayi} mecra türü ve ayrıntılar",
  ilEki: "ilde",
};

/** İl dizini — arama + liste. */
export const AS_ILLER = {
  /** {il} yer tutucusu */
  baslik: "{il} ilde envanter",
  altMetin:
    "İller envanter büyüklüğüne göre sıralı. İlinizi arayın, o ildeki mecraları il sayfasında görün.",
  aramaEtiketi: "İl ara",
  aramaYerTutucu: "Örn. Gaziantep",
  sonucYok: "Bu adla bir il yok. Envanter dışındaki iller için de bize yazabilirsiniz.",
  /** {il} yer tutucusu (rakam elle yazılmaz) */
  tumunuGoster: "{il} ilin tamamını göster",
  haritaLink: "Haritada gör",
};

/** Referanslar — KPI'lar is-birlikleri.ts'ten (Hakan 23.12: belgelenebilir). */
export const AS_REFERANSLAR = {
  baslik: "Birlikte çalıştığımız markalar",
  /** {ajans} {marka} yer tutucuları IS_BIRLIKLERI_KPI'dan dolar */
  altMetin: "{ajans} ajans ve {marka} markayla kampanyalar yürüttük. Aşağıda bir bölümü.",
};

/**
 * Kapanış — süreç + Satış ekibi (Hakan 23.12: "Satış olsun").
 * Süreç cümleleri sitede zaten verilen sözlerden derlendi (SSS rezervasyon
 * önerisi, D2 yanıt sözü, eski "4 adımda yayında" metinleri) — yeni vaat yok.
 */
export const AS_KAPANIS = {
  surecBaslik: "Nasıl çalışıyoruz",
  surec: [
    { baslik: "Brief", metin: "Şehir, mecra, tarih ve bütçenizi paylaşın; brief'iniz yoksa birlikte çıkaralım." },
    { baslik: "Lokasyon önerisi", metin: "Mesai saatlerinde 15 dakikada, mesai dışında en geç ertesi iş günü." },
    { baslik: "Rezervasyon", metin: "Normal dönemde 7–10 gün, yoğun dönemde 2–3 hafta önceden önerilir." },
    { baslik: "Baskı ve montaj", metin: "Asım, montaj ve lojistiği biz yönetiyoruz; baskıda doğru merkeze yönlendiriyoruz." },
    { baslik: "Yayın ve rapor", metin: "Yayın takibi ve fotoğraflı rapor." },
  ],
  ekipBaslik: "Satış ekibi",
  ekipMetin: "Kampanyanız için lokasyon planını birlikte çıkaralım.",
  teklifCta: "Teklif Al",
  eposta: "satis@objektifkriter.com.tr",
  telefonGorunen: "+90 552 918 58 64",
  telefonHref: "tel:+905529185864",
  whatsappEtiket: "WhatsApp ile yazın",
  whatsappHref:
    "https://wa.me/905529185864?text=Merhaba%2C%20Objektif%20Kriter%20web%20sitesi%20%C3%BCzerinden%20yaz%C4%B1yorum.",
};
