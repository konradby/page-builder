import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { BuilderContextProvider } from "./contexts/BuilderContext";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Shopable Builder",
  description: "Interaktywny builder stron Shopable",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} font-sans antialiased`}>
        <BuilderContextProvider>{children}</BuilderContextProvider>
      </body>
    </html>
  );
}
