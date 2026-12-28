import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
export const metadata: Metadata = { title: "MOTORA — Automotive essentials, considered.", description: "Vehicle-fit floor mats, trunk liners, car covers and thoughtful automotive accessories. Made for the miles ahead." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><SiteHeader/><main>{children}</main><SiteFooter/></body></html>; }
