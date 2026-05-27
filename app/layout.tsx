import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MeetingCost — Track & Optimize Team Meeting Costs',
  description: 'Calculate the real cost of your meetings based on attendee salaries and get actionable optimization insights for your team.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="404436bc-5685-4c4e-8540-e1a3d5e8d91f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
