import type { ReactNode } from "react"
import { getPayload } from "payload"
import config from "@/payload.config"
import { SiteHeader, SiteFooter } from "@haigis/component-library"

import "./globals.css"

export const metadata = {
  title: "Payload Site",
  description: "Built with Payload CMS and Haigis Component Library",
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const payload = await getPayload({ config })

  const [header, footer] = await Promise.all([
    payload.findGlobal({ slug: "header" }),
    payload.findGlobal({ slug: "footer" }),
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
      <body className="min-h-screen bg-background text-foreground antialiased">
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
      </body>
    </html>
  )
}
