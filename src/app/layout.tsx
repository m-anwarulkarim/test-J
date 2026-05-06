import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { NotificationListener } from "@/components/notifications/notification-listener";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jovio",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  description:
    "Jovio is a knowledge graph management system built with Next.js and TypeScript. It provides a user-friendly interface for creating, editing, and visualizing knowledge graphs. With features like real-time collaboration, version control, and integration with external data sources, Jovio makes it easy to manage complex information and derive insights from your data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}

      data-arp=""
                        suppressHydrationWarning={true}
                      data-lt-installed="true"
    >
      <body className={`min-h-full flex flex-col  `}>
        <TooltipProvider>
          <NotificationListener />
          {/* <SidebarProvider> */}
          {children}
          {/* </SidebarProvider> */}

          <Toaster richColors position="top-right" />
        </TooltipProvider>
      </body>
    </html>
  );
}
