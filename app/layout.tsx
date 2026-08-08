import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import QueryProvider from "../providers/QueryProvider";
import { RegistrationFlowProvider } from "@/auth/context/registrationFlow";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TeoriBox",
  description: "TeoriBox — learn, practice, and prepare for your driving test.",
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
    >
      <body>
        <QueryProvider>
          <RegistrationFlowProvider>
            {children}
          </RegistrationFlowProvider>
        </QueryProvider>
      </body>
    </html>
  );
}