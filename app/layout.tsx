import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@anuj20/void-ui/styles";
import { HeadingWaveTrigger } from "@/components/HeadingWaveTrigger/HeadingWaveTrigger";
import "./globals.css";

export const metadata: Metadata = {
  // Without this, Vercel picks one of the project's domains for og:image, and it picked a dead one.
  metadataBase: new URL("https://www.anujpunekar.com"),
  title: "Anuj Punekar — Portfolio",
  description:
    "Full-stack developer who owns the backend: Go and gRPC APIs in production, with Vue, Svelte and React on the front.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <HeadingWaveTrigger />
        <Analytics />
      </body>
    </html>
  );
}
