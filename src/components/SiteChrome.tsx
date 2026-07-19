import { getPayload } from "payload"
import config from "@/payload.config"
import { SiteHeader, SiteFooter } from "@haigis/component-library"
import { cache } from "react"

const getSiteChrome = cache(async () => {
  const payload = await getPayload({ config })

  const [header, footer] = await Promise.all([
    payload.findGlobal({ slug: "header" }),
    payload.findGlobal({ slug: "footer" }),
  ])

  return { header, footer }
})

export async function SiteHeaderBlock() {
  const { header } = await getSiteChrome()

  const items = (header.items || []).map((item: any) => ({
    id: item.id,
    label: item.label,
    href: item.href,
  }))

  return (
    <SiteHeader
      brand={header.brand}
      brandHref={header.brandHref || "/"}
      items={items}
    />
  )
}

export async function SiteFooterBlock() {
  const { footer } = await getSiteChrome()

  const items = (footer.items || []).map((item: any) => ({
    id: item.id,
    label: item.label,
    href: item.href,
  }))

  return (
    <SiteFooter
      brand={footer.brand}
      tagline={footer.tagline || undefined}
      items={items}
    />
  )
}
