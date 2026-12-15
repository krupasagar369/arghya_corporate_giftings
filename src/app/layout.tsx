import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ARGHYA — Premium Corporate Gift Hampers", description: "Corporate gift hampers and custom branding." };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
