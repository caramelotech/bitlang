import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE, THEME_KEY } from "@/lib/site";
import "./globals.css";

// Roda antes da primeira pintura para a página não piscar no tema errado
const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="claro"||t==="escuro")document.documentElement.dataset.tema=t}catch{}`;

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: { default: `${SITE.name} - ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-projeto="bitlang"
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#conteudo"
          className="btn-secondary sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:inline-flex focus:px-[18px] focus:py-3"
        >
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" tabIndex={-1} className="flex-1 outline-none!">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
