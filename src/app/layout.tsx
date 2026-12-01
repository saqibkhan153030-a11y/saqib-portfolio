import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Saqib Khan | Software Developer", description: "Portfolio of Saqib Khan — Computer Science student and software developer exploring web, mobile and AI.", openGraph: { title: "Saqib Khan | Software Developer", description: "Selected work across web, mobile and AI.", type: "website" } };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
