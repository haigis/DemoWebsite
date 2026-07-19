import { notFound } from "next/navigation"
import { getPayload } from "payload"
import config from "@/payload.config"
import { RenderBlocks } from "@/components/RenderBlocks"
import { PageTheme } from "@/components/PageTheme"
import { SiteHeaderBlock, SiteFooterBlock } from "@/components/SiteChrome"
import { buildBreadcrumbs } from "@/lib/breadcrumbs"

type Props = {
  params: Promise<{ slug: string }>
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const page = result.docs[0]
  if (!page) notFound()

  const breadcrumbs = await buildBreadcrumbs(payload, page)

  return (
    <PageTheme theme={page.colorTheme} mode={page.colorMode}>
      <SiteHeaderBlock />
      <main className="flex-1">
        <RenderBlocks blocks={page.layout} breadcrumbs={breadcrumbs} />
      </main>
      <SiteFooterBlock />
    </PageTheme>
  )
}

export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const pages = await payload.find({ collection: "pages", limit: 100 })

  return pages.docs
    .filter((page) => page.slug !== "home")
    .map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const page = result.docs[0]
  if (!page) return {}

  return {
    title: page.meta?.title || page.title,
    description: page.meta?.description,
  }
}
