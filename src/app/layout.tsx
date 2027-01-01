import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anek-tamil";
import "@fontsource/mukta-malar/400.css";
import "@fontsource/mukta-malar/600.css";
import "./globals.css";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Pesalaam: speak English, explained in Tamil", description: "Free spoken English practice for Tamil speakers. Lessons, role-plays and review, with every feature open." };
export const viewport: Viewport = { themeColor: "#0b4f55" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ta"><body><Shell>{children}</Shell></body></html>;
}
