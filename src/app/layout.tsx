// app/layout.tsx

// CHANGE 1: Import the 'Viewport' type from Next.js
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// CHANGE 2: Remove the 'viewport' property from the metadata object
export const metadata: Metadata = {
    title: "Guestmind",
    description: "Get all the infos about and around your hotel.",
};

// CHANGE 3: Add a new, dedicated 'viewport' export
// This is the modern, correct way to configure the viewport in Next.js
export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1.0,
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="h-full">
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased h-full bg-background overflow-hidden`}
        >
        <main className="h-full">
            {children}
            <Analytics />
        </main>
        </body>
        </html>
    );
}