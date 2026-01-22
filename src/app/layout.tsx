import React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import ThemeProvider from "../presentation/components/providers/ThemeProvider"
import { Toaster } from "@/presentation/components/ui/sonner"
import { AuthProvider } from "@/presentation/components/providers/AuthProvider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "OO Link",
  description: "OO Link is a modern notepad-like app for organizing your thoughts and linking them together.",
  icons: {
    icon: [
      {
        rel: "favicon",
        url: "/favicon.ico",
      },
      {
        rel: "icon",
        url: "/android-chrome-192x192.png", //Android 用
      },
      {
        rel: "icon",
        url: "/android-chrome-512x512.png", //Android 用
      },
      {
        rel: "apple-touch-icon",
        url: "/apple-touch-icon.png", //Apple デバイス用
      },
  ],
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <ThemeProvider>
            {children}
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
