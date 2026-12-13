import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "HYDROGUARD | Laboratorium Banjir Perkotaan",
  description: "Platform edukasi untuk simulasi banjir perkotaan dan eksplorasi rute yang lebih aman."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><AppShell>{children}</AppShell></body></html>;
}