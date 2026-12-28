import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MOTORA — Made for the miles ahead", description: "Precision-fit automotive mats, liners and protection accessories." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
