/**
 * TEKLİF HATTI ETKİLEŞİM METİNLERİ — içerik dosyası (kural: metin koda gömülmez).
 * M1 paketi (2026-11-29): gönderim düğmesi, onay kartı, hata kutusu,
 * mobil sabit "Teklif Al" çubuğu.
 *
 * Süre vaadi YENİ DEĞİL: "15 dakika içinde" ifadesi sitenin mevcut
 * vaadidir (step-info.ts, il-sss.ts, bolge-sss.ts, eski onay ekranı).
 * "Sırada ne olacak" adımları ana sayfa süreç metninden ve il/bölge
 * SSS'inden türetildi — yeni taahhüt eklenmedi.
 */

/** Site genelinde kullanılan WhatsApp numarası + onay kartı mesajı */
export const WHATSAPP_ONAY_URL =
  "https://wa.me/905529185864?text=" +
  encodeURIComponent(
    "Merhaba, web sitesinden teklif talebi gönderdim. Eklemek istediğim bir not var."
  );

export const GONDERIM_METNI = {
  gonder: "Talebi Gönder",
  gonderiliyor: "Gönderiliyor...",
};

export const ONAY_KARTI = {
  baslik: "Talebiniz ulaştı",
  aciklama: "Satış uzmanımız mesai saatlerinde 15 dakika içinde, mesai dışında en geç ertesi iş günü sizinle iletişime geçecek.",
  siradaBaslik: "Sırada ne olacak?",
  sirada: [
    "Satış uzmanımız talebinizi inceler ve sizinle iletişime geçer.",
    "Şehir, mecra ve süreye göre lokasyon önerisi hazırlarız.",
    "Lokasyon planı ve teklifi sizinle paylaşırız.",
  ],
  mecralarCta: "Mecraları incele",
  whatsappCta: "WhatsApp ile yaz",
  epostaOnMetin: "Soru ve talepleriniz için:",
  eposta: "satis@objektifkriter.com.tr",
};

export const HATA_KUTUSU = {
  baslik: "Gönderim tamamlanamadı",
  korundu: "Girdiğiniz bilgiler yerinde duruyor, yeniden yazmanız gerekmiyor.",
  tekrarDene: "Tekrar dene",
  baglanti:
    "Bağlantı kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.",
  destekOnMetin: "Sorun devam ederse",
  destekSonMetin: "üzerinden bize ulaşabilirsiniz.",
};

export const MOBIL_CTA = {
  etiket: "Teklif Al",
};
