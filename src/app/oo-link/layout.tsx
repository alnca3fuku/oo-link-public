import React from "react"
import ClientWrapper from "@/presentation/components/layouts/ClientWrapper"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClientWrapper>
      {children}
    </ClientWrapper>
  )
}