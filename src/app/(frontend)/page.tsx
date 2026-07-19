import { getPayload } from "payload"
import config from "@/payload.config"
import { RenderBlocks } from "@/components/RenderBlocks"
import { buildBreadcrumbs } from "@/lib/breadcrumbs"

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
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">
          No home page found. Create a page with slug &quot;home&quot; in the{" "}
          <a href="/admin" className="text-primary underline">
            admin panel
          </a>
          .
        </p>
      </main>
    )
  }

  const breadcrumbs = await buildBreadcrumbs(payload, data)

  return (
    <main>
      <RenderBlocks blocks={data.layout} breadcrumbs={breadcrumbs} />
    </main>
  )
}
