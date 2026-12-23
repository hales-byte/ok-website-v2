"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";

/**
 * G13 — Ana sayfa il dizini (envanterdeki tüm iller).
 * Veri sunucuda envanter.json'dan hazırlanıp prop olarak gelir (rakam elle
 * yazılmaz); bileşen yalnız arama ve telefonda kısaltma yapar.
 * - Arama Türkçe harf duyarlı (İ/ı, Ş/ş…) ve büyük-küçük harfe duyarsız.
 * - Telefonda (md altı) ilk TELEFON_SINIRI il görünür, gerisi "tamamını göster"
 *   ile açılır; arama yapılınca sınır kalkar. Masaüstünde hepsi görünür.
 * - Bağlantılar sunucuda HTML'e basılır (arama motoru tüm illeri görür).
 */

export interface DizinIl {
  ad: string;
  href: string;
  toplam: number;
  /** "39.674" gibi Türkçe biçimli adet */
  toplamMetin: string;
}

const TELEFON_SINIRI = 16;

function normal(s: string): string {
  return s.toLocaleLowerCase("tr-TR").trim();
}

export function IlDizini({
  iller,
  aramaEtiketi,
  aramaYerTutucu,
  sonucYok,
  tumunuGoster,
}: {
  iller: DizinIl[];
  aramaEtiketi: string;
  aramaYerTutucu: string;
  sonucYok: string;
  tumunuGoster: string;
}) {
  const [sorgu, setSorgu] = useState("");
  const [acik, setAcik] = useState(false);
  const aramaId = useId();

  const q = normal(sorgu);
  const gorunen = useMemo(
    () => (q ? iller.filter((il) => normal(il.ad).includes(q)) : iller),
    [iller, q]
  );
  // Sınır yalnız arama yokken ve liste kapalıyken uygulanır
  const sinirli = !q && !acik;

  return (
    <div className="space-y-6">
      <div className="relative max-w-sm">
        <label htmlFor={aramaId} className="sr-only">
          {aramaEtiketi}
        </label>
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
        />
        <input
          id={aramaId}
          type="search"
          value={sorgu}
          onChange={(e) => setSorgu(e.target.value)}
          placeholder={aramaYerTutucu}
          autoComplete="off"
          className="h-12 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg)] pl-10 pr-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
        />
      </div>

      {gorunen.length === 0 ? (
        <p className="text-[var(--color-text-secondary)]">{sonucYok}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-10">
          {gorunen.map((il, i) => (
            <li
              key={il.href + il.ad}
              className={
                sinirli && i >= TELEFON_SINIRI ? "hidden md:block" : undefined
              }
            >
              <Link
                href={il.href}
                className="group flex min-h-11 items-baseline justify-between gap-3 border-b border-[var(--color-border-subtle)] py-2.5 text-[15px] transition-colors hover:border-[var(--color-primary)]"
              >
                <span className="truncate font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)]">
                  {il.ad}
                </span>
                <span className="shrink-0 tabular-nums text-sm text-[var(--color-text-muted)]">
                  {il.toplamMetin}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {sinirli && gorunen.length > TELEFON_SINIRI && (
        <button
          type="button"
          onClick={() => setAcik(true)}
          className="btn-secondary w-full md:hidden"
        >
          {tumunuGoster}
        </button>
      )}
    </div>
  );
}
