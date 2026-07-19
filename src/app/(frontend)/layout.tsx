import type { ReactNode } from "react"
import { getPayload } from "payload"
import config from "@/payload.config"
import { ThemeProvider } from "@haigis/component-library"

import "./globals.css"

export const metadata = {
  title: "Payload Site",
  description: "Built with Payload CMS and Haigis Component Library",
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const payload = await getPayload({ config })
  const siteTheme = await payload.findGlobal({ slug: "site-theme" })

  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <ThemeProvider
          theme={siteTheme.colorTheme}
          mode={siteTheme.colorMode}
          className="flex min-h-screen flex-col"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
