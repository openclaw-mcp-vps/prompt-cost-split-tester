import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Cost Split Tester — A/B Test AI Prompts by Cost-Per-Output',
  description: 'Run A/B tests on AI prompts, track token costs and output quality metrics across different prompt variations. Built for AI product teams and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0d1cb02c-6cda-426b-a654-c6e78b6ff667"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
