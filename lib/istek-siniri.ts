/**
 * IP başına istek sınırı (kayan pencere) — teklif formu koruması.
 *
 * SINIRI: sayaç sunucu örneğinin belleğindedir; Vercel birden çok örnek
 * açarsa her biri ayrı sayar ve örnek kapanınca sıfırlanır. Tek kaynaktan gelen
 * seri gönderimi keser, dağıtık saldırıyı KESMEZ (onun yeri güvenlik duvarı).
 * Yeni dış servis eklememek için bilerek böyle (CLAUDE.md, Yasaklar 1).
 */
export const PENCERE_MS = 10 * 60 * 1000;
export const PENCEREDE_EN_FAZLA = 5;
/** Bellek şişmesin: bu kadar farklı anahtardan sonra süresi geçenler atılır */
const EN_FAZLA_ANAHTAR = 5000;

const kayitlar = new Map<string, number[]>();

/** true → istek kabul edildi ve sayıldı; false → sınır aşıldı */
export function istekIzni(anahtar: string, simdi: number = Date.now()): boolean {
  const gecerli = (kayitlar.get(anahtar) ?? []).filter((t) => simdi - t < PENCERE_MS);
  if (gecerli.length >= PENCEREDE_EN_FAZLA) {
    kayitlar.set(anahtar, gecerli);
    return false;
  }
  gecerli.push(simdi);
  // Sona al: Map ekleme sırasını korur, en eski kullanılan başta kalır.
  kayitlar.delete(anahtar);
  kayitlar.set(anahtar, gecerli);

  if (kayitlar.size > EN_FAZLA_ANAHTAR) {
    for (const [k, zamanlar] of kayitlar) {
      if (zamanlar.every((t) => simdi - t >= PENCERE_MS)) kayitlar.delete(k);
    }
    // Hepsi tazeyse en eski kullanılanları at.
    for (const k of kayitlar.keys()) {
      if (kayitlar.size <= EN_FAZLA_ANAHTAR) break;
      kayitlar.delete(k);
    }
  }
  return true;
}
