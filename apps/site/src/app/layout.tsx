import type { Metadata } from "next";
import "./globals.css";
import "../styles/index.scss";
import { ThemeProvider } from "@/providers/ThemeProvider";
import NavBar from "@/components/NavBar";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/product-config";

export const metadata: Metadata = {
  title: siteConfig.metadataTitle,
  description: siteConfig.metadataDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans")} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.theme!=='light')}catch(e){document.documentElement.classList.add('dark')}",
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <a
            className="fixed left-4 top-4 z-50 -translate-y-24 rounded-md bg-forest px-4 py-2 text-sm font-semibold text-cream transition-transform focus:translate-y-0"
            href="#main-content"
          >
            Skip to content
          </a>
          <NavBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
