import type { CollectionConfig } from "payload"

import { HeroBlock } from "@/blocks/Hero"
import { SectionBlock } from "@/blocks/Section"
import { CardGridBlock } from "@/blocks/CardGrid"
import { BannerBlock } from "@/blocks/Banner"
import { SplitFeatureBlock } from "@/blocks/SplitFeature"
import { ImageCardGridBlock } from "@/blocks/ImageCardGrid"

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "updatedAt"],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "parent",
      type: "relationship",
      relationTo: "pages",
      admin: {
        position: "sidebar",
        description: "Parent page for breadcrumb navigation",
      },
    },
    {
      name: "breadcrumbLabel",
      type: "text",
      admin: {
        position: "sidebar",
        description: "Label shown in breadcrumbs (defaults to page title)",
      },
    },
    {
      name: "layout",
      type: "blocks",
      required: true,
      blocks: [
        HeroBlock,
        SectionBlock,
        CardGridBlock,
        BannerBlock,
        SplitFeatureBlock,
        ImageCardGridBlock,
      ],
    },
    {
      name: "meta",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "description", type: "textarea" },
      ],
    },
  ],
}
