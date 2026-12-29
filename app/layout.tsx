import "@wooorm/starry-night/style/both";
import "./globals.css";

import Window from "@/components/Window";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

const nerd = localFont({
  src: [
    { path: "./fonts/JetBrainsMonoNerd-Regular.woff2", weight: "400" },
    { path: "./fonts/JetBrainsMonoNerd-Bold.woff2", weight: "700" },
  ],
  variable: "--font-nerd",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Bob Pham - Portfolio", template: "%s - Bob Pham" },
  description: "Bob Pham is a software engineer who builds reliable, high-performance systems.",
  icons: { icon: "/terminal.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8e8ed" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={nerd.variable}>
      <body>
        <Window>{children}</Window>
      </body>
    </html>
  );
}
