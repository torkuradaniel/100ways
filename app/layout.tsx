import type { Metadata, Viewport } from "next";
import "@fontsource-variable/caveat";
import "@fontsource/patrick-hand";
import "./globals.css";
import { NotebookHeader } from "@/components/notebook-header";
import { paper, site } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.shortName}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#263c34", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-paper={paper}>
      <body>
        <NotebookHeader />
        {children}
      </body>
    </html>
  );
}
