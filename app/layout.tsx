import type { Metadata, Viewport } from "next";
import "@fontsource/mynerve";
import "./globals.css";
import { paper, site } from "@/lib/config";
import { paperScript } from "@/components/paper-switch";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.shortName}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#263c34", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // paperScript may change data-paper from the default before React loads.
    <html lang="en" data-paper={paper} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: paperScript }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
