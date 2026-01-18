'use client'

import { ReactNode } from 'react'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <title>Trading Dashboard</title>
        <meta name="description" content="Professional trading analysis dashboard" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-secondary">
        {children}
      </body>
    </html>
  )
}
