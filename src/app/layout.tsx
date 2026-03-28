import type {{ Metadata }} from 'next'
import {{ Inter }} from 'next/font/google'
import './globals.css'

const inter = Inter({{ subsets: ['latin'] }})

export const metadata: Metadata = {{
  title: 'Yasin Sarigul - Software Engineer',
  description: 'Software Engineer specializing in AI, Computer Vision, and Cybersecurity',
}}

export default function RootLayout({{ children }}: {{ children: React.ReactNode }}) {{
  return (
    <html lang="en" className="scroll-smooth">
      <body className={{`${{inter.className}} bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}}>
        {{children}}
      </body>
    </html>
  )
}}
