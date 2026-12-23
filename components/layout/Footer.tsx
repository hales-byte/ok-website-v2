import Link from "next/link";
import { RAKAM_METNI } from "@/src/data/envanter";
import { BOLGELER } from "@/src/data/bolgeler";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { COZUMLER_MENU, KURUMSAL_MENU } from "@/src/data/content/menu";

// Üst menüyle aynı sıra (2026-11-24): Hizmetler · Envanter · Çözümler'in üç
// sayfası · Kurumsal'ın üç sayfası. Ana sayfadaki "Kim için biz?" kartları
// kalkınca üç çözüm sayfasının sunucuda basılan tek kalıcı bağlantısı burası
// (üst menüdeki açılır paneller yalnız tıklanınca çizilir).
const navLinks = [
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Envanter", href: "/envanter" },
  ...COZUMLER_MENU.ogeler.map(({ label, href }) => ({ label, href })),
  ...KURUMSAL_MENU.ogeler.map(({ label, href }) => ({ label, href })),
];

const mecraLinks = [
  { label: "CLP / Raket", href: "/hizmetler#clp" },
  { label: "Billboard", href: "/hizmetler#billboard" },
  { label: "Pole Banner", href: "/hizmetler#pole-banner" },
  { label: "Megalight", href: "/hizmetler#megalight" },
  { label: "LED & Dijital", href: "/hizmetler#led" },
  { label: "Giantboard", href: "/hizmetler#giantboard" },
  { label: "Tüm Mecralar", href: "/mecralar" },
];

const legalLinks = [
  { label: "KVKK Aydınlatma", href: "/kvkk-aydinlatma" },
  { label: "Gizlilik", href: "/gizlilik-politikasi" },
  { label: "Çerez", href: "/cerez-politikasi" },
  { label: "İlgili Kişi Başvuru Formu", href: "/kvkk-basvuru-formu" },
  { label: "Kullanım Koşulları", href: "/kullanim-kosullari" },
];

// Bu projedeki lucide-react sürümü brand ikonlarını export etmiyor; inline SVG kullanıyoruz.
function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="band-dark mobil-cta-bosluk border-t border-[var(--color-border-subtle)] mt-24">
      <div className="container-narrow py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Sol: Logo + tanıtım */}
          <div className="lg:col-span-3 space-y-6">
            {/* Koyu bant → marka kiti negatif varyantı (beyaz yazı, cyan oklar) */}
            <Logo size="sm" href={null} negatif />
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-sm">
              Türkiye genelinde {RAKAM_METNI.ozet} ile
              outdoor reklam çözümleri. Markanızı doğru yerde, doğru zamanda
              gösterin.
            </p>
            <div className="flex gap-1 md:gap-4">
              <a
                href="https://wa.me/905529185864?text=Merhaba%2C%20Objektif%20Kriter%20web%20sitesi%20%C3%BCzerinden%20yaz%C4%B1yorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-11 h-11 md:w-auto md:h-auto text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/objektifkriter/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-11 h-11 md:w-auto md:h-auto text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href="https://www.instagram.com/objektifkriter/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-11 h-11 md:w-auto md:h-auto text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={20} />
              </a>
            </div>
          </div>

          {/* Orta: Sayfalar */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider">
              Sayfalar
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-3 md:py-0 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Orta: Mecralar */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider">
              Mecralar
            </h4>
            <ul className="space-y-2">
              {mecraLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-3 md:py-0 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Orta: Bölgeler — 7 bölge sayfasının tek kalıcı giriş noktası
              (hub-spoke: buradan bölge → il sayfalarına iniliyor). Liste
              src/data/bolge-config.json'dan gelir; il linki eklenmez. */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider">
              Bölgeler
            </h4>
            <ul className="space-y-2">
              {BOLGELER.map((bolge) => (
                <li key={bolge.slug}>
                  <Link
                    href={`/bolge/${bolge.slug}`}
                    className="block py-3 md:py-0 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {bolge.ad}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sağ: İletişim */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider">
              İletişim
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:satis@objektifkriter.com.tr"
                  className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">satis@objektifkriter.com.tr</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+905529185864"
                  className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                >
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  <span>+90 552 918 58 64</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>
                  Gümüşsuyu Mah. İnönü Cad. Zampak Apt. No: 7/5,
                  Beyoğlu / İstanbul
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt çizgi: Yasal linkler + Copyright */}
        <div className="mt-12 pt-8 border-t border-[var(--color-border-subtle)] space-y-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center min-h-11 md:min-h-0 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} Objektif Kriter. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}