import type { ReactNode } from "react"
import { getPayload } from "payload"
import config from "@/payload.config"
import {
  SiteFooter,
  SiteHeader,
  ThemeProvider,
} from "@haigis/component-library"

import "./globals.css"

export const metadata = {
  title: "Payload Site",
  description: "Built with Payload CMS and Haigis Component Library",
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const payload = await getPayload({ config })

  const [header, footer, siteTheme] = await Promise.all([
    payload.findGlobal({ slug: "header" }),
    payload.findGlobal({ slug: "footer" }),
    payload.findGlobal({ slug: "site-theme" }),
  ])

  const headerItems = (header.items || []).map((item: any) => ({
    id: item.id,
    label: item.label,
    href: item.href,
  }))

  const footerItems = (footer.items || []).map((item: any) => ({
    id: item.id,
    label: item.label,
    href: item.href,
  }))

  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <ThemeProvider
          theme={siteTheme.colorTheme}
          mode={siteTheme.colorMode}
          className="min-h-screen"
        >
          <SiteHeader
            brand={header.brand}
            brandHref={header.brandHref || "/"}
            items={headerItems}
          />
          {children}
          <SiteFooter
            brand={footer.brand}
            tagline={footer.tagline || undefined}
            items={footerItems}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
