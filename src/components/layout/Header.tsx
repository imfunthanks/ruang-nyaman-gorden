import { WHATSAPP_LINK } from "@/data/content";

function CurtainsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary"
      aria-hidden="true"
    >
      <path d="M3 3h18v18H3z" />
      <path d="M12 3v18" />
      <path d="M3 9c3 0 6 2 9 2s6-2 9-2" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function Header() {
  return (
    <header>
      <a href="#main-content" className="skip-link focus-visible">
        Langsung ke konten utama
      </a>
      <nav className="sticky top-0 z-40 bg-background-cream/95 backdrop-blur-sm border-b border-primary/10 px-4 py-4 md:px-8" aria-label="Navigasi utama">
        <div className="max-w-[1024px] mx-auto flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 focus-visible rounded-md"
            aria-label="Ruang Nyaman - Beranda"
          >
            <CurtainsIcon />
            <span className="font-heading font-bold text-lg text-text-main">
              Ruang Nyaman
            </span>
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 text-primary px-4 py-2 rounded-full transition-colors text-sm font-bold focus-visible"
            aria-label="Konsultasi via WhatsApp (buka di tab baru)"
          >
            <ChatIcon />
            <span className="hidden xs:inline">Konsultasi</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
