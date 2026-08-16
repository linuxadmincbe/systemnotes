import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;
  const description = "Cem Burak Engin'in sistem yönetimi, sunucular ve veritabanları üzerine teknik not arşivi.";
  return { title: { default: "Bir dakika ara.", template: "%s · Bir dakika ara." }, description, openGraph: { title: "Bir dakika ara.", description, images: [image] }, twitter: { card: "summary_large_image", title: "Bir dakika ara.", description, images: [image] } };
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="tr"><body>{children}</body></html>; }
