import type { CollectionConfig } from "payload"

import { HeroBlock } from "@/blocks/Hero"
import { SectionBlock } from "@/blocks/Section"
import { CardGridBlock } from "@/blocks/CardGrid"
import { SplitFeatureBlock } from "@/blocks/SplitFeature"
import { SplitPanelBlock } from "@/blocks/SplitPanel"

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
      name: "colorTheme",
      label: "Page colour theme",
      type: "select",
      defaultValue: "inherit",
      options: [
        { label: "Use site theme", value: "inherit" },
        { label: "Indigo", value: "indigo" },
        { label: "Ocean", value: "ocean" },
        { label: "Forest", value: "forest" },
        { label: "Coral", value: "coral" },
      ],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "colorMode",
      label: "Page colour mode",
      type: "select",
      defaultValue: "system",
      options: [
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
        { label: "System", value: "system" },
      ],
      admin: {
        position: "sidebar",
        condition: (_, siblingData) => siblingData?.colorTheme !== "inherit",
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
        SplitFeatureBlock,
        SplitPanelBlock,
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
