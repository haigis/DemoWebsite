import { getPayload } from "payload"
import config from "@/payload.config"
import { RenderBlocks } from "@/components/RenderBlocks"
import { PageTheme } from "@/components/PageTheme"
import { SiteHeaderBlock, SiteFooterBlock } from "@/components/SiteChrome"
import { buildBreadcrumbs } from "@/lib/breadcrumbs"
import { Text } from "@haigis/component-library"

export default async function HomePage() {
  const payload = await getPayload({ config })

  const page = await payload.find({
    collection: "pages",
    where: { slug: { equals: "home" } },
    limit: 1,
  })

  const data = page.docs[0]

  if (!data) {
    return (
      <>
        <SiteHeaderBlock />
        <main className="flex flex-1 items-center justify-center">
          <Text tone="muted">
            No home page found. Create a page with slug &quot;home&quot; in the{" "}
            <a href="/admin" className="text-primary underline">
              admin panel
            </a>
            .
          </Text>
        </main>
        <SiteFooterBlock />
      </>
    )
  }

  const breadcrumbs = await buildBreadcrumbs(payload, data)

  return (
    <PageTheme theme={data.colorTheme} mode={data.colorMode}>
      <SiteHeaderBlock />
      <main className="flex-1">
        <RenderBlocks blocks={data.layout} breadcrumbs={breadcrumbs} />
      </main>
      <SiteFooterBlock />
    </PageTheme>
  )
}
