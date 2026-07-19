import type { BreadcrumbItem } from "@haigis/component-library"
import type { Payload } from "payload"
import type { Page } from "@/payload-types"

export async function buildBreadcrumbs(
  payload: Payload,
  page: Page,
): Promise<BreadcrumbItem[]> {
  const crumbs: BreadcrumbItem[] = []
  let current: Page | null = page

  while (current) {
    crumbs.unshift({
      label: current.breadcrumbLabel || current.title,
      href: current.slug === "home" ? "/" : `/${current.slug}`,
    })

    if (current.parent) {
      const parentId: string = typeof current.parent === "string"
        ? current.parent
        : current.parent.id

      const parentDoc = await payload.findByID({
        collection: "pages",
        id: parentId,
      })
      current = parentDoc || null
    } else {
      current = null
    }
  }

  // Add Home at the start if not already there
  if (crumbs.length > 0 && crumbs[0].href !== "/") {
    crumbs.unshift({ label: "Home", href: "/" })
  }

  // Last item is current page — remove its href
  if (crumbs.length > 0) {
    delete crumbs[crumbs.length - 1].href
  }

  return crumbs
}
