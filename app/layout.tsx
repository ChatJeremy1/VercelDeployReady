
/**
 * Root layout component for Grand Junction Truck Repair website
 */
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Grand Junction Truck Repair',
  description: 'Professional truck repair services in Grand Junction, CO',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
