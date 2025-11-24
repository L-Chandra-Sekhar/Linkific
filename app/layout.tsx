import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Linkific | Digital Solutions & Design",
  description:
    "Transform your business with innovative digital solutions combining strategic design and technical excellence.",
  generator: "v0.app",
  keywords: ["web design", "web development", "digital solutions", "consulting", "technology"],
  authors: [{ name: "Linkific" }],
  creator: "Linkific",
  publisher: "Linkific",
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://Linkific.com",
    siteName: "Linkific",
    title: "Linkific | Digital Solutions & Design",
    description:
      "Transform your business with innovative digital solutions combining strategic design and technical excellence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Linkific | Digital Solutions & Design",
    description:
      "Transform your business with innovative digital solutions combining strategic design and technical excellence.",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#2a1f5a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
