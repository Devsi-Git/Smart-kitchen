import type { Metadata } from "next";
import { Beiruti } from "next/font/google";

import "./globals.css";
import NavBar from "@/components/header/NavBar";

const beiruti = Beiruti({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-beiruti",
});

export const metadata: Metadata = {
  title: "Foodi Moodi | آشپزخانه هوشمند",
  description: "آشپزخانه هوشمند - بگو چی داری؟ تا بگم چی بپزی",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${beiruti.variable} ${beiruti.className}`}
    >
      <body className="min-h-screen  bg-background  text-textDark antialiased">
        <NavBar />
        {children}
        {modal}
      </body>
    </html>
  );
}
