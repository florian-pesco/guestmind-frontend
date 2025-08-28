import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css"; // Tailwind reset & globals
import { Analytics } from "@vercel/analytics/react";

// Define SEO metadata globally
export const metadata: Metadata = {
    title: "Hotel Concierge AI",
    description: "Ask your AI concierge anything about the hotel and surroundings.",
};

// Root layout component
export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className="h-full bg-background text-foreground">
            <body
                className={`
          antialiased min-h-[100dvh] flex flex-col
          overscroll-none
        `}
            >
                {/* Providers wrapper for themes, contexts, auth, etc. */}
                <Providers>
                    {/* Main app container */}
                    <div className="flex-1 flex flex-col h-full">
                        {children}
                    </div>
                </Providers>

                {/* Analytics script (not part of main content) */}
                <Analytics />
            </body>
        </html>
    );
}

// Example placeholder for global contexts
function Providers({ children }: { children: ReactNode }) {
    return <>{children}</>; // later: ThemeProvider, QueryClientProvider, etc.
}
