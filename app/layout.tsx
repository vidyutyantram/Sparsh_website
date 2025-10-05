import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SPARSH Smart Touch Switches | Vidyut Yantram - Power to Future",
  description:
    "Experience the future of home automation with SPARSH Smart Touch Switches. Premium quality, Made in India, compatible with Alexa & Google Assistant. 4 Years Warranty.",
  generator: "v0.app",
  icons: {
    icon: "/images/vidyut-yantram-logo.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>

        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
