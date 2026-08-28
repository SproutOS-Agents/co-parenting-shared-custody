import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Co Parenting Shared Custody", description: "Alimentor 2: Custody Tracker records custody time, expenses and schedules for separated parents." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
