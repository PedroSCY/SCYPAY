import type { Metadata } from "next"
import { Geist_Mono, Nunito } from "next/font/google"
import Providers from "./providers"
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import "./globals.css"

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "SCYPay",
  description: "Gerenciamento Financeiro",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-br" className={`${nunito.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Providers>
            {children}
        </Providers>
      </body>
    </html>
  )
}
