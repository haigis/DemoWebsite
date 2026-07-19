import type { Block } from "payload"

export const BannerBlock: Block = {
  slug: "banner",
  labels: { singular: "Banner", plural: "Banners" },
  fields: [
    {
      name: "sectionTitle",
      type: "text",
      admin: { description: "Optional heading shown above the banner" },
    },
    {
      name: "sectionDescription",
      type: "textarea",
    },
    {
      name: "eyebrow",
      type: "text",
    },
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "body",
      type: "textarea",
    },
    {
      name: "tone",
      type: "select",
      defaultValue: "default",
      options: [
        { label: "Default", value: "default" },
        { label: "Alt", value: "alt" },
        { label: "Muted", value: "muted" },
        { label: "Elevated", value: "elevated" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "actionLabel",
      type: "text",
    },
    {
      name: "actionHref",
      type: "text",
    },
    {
      name: "actionVariant",
      type: "select",
      defaultValue: "primary",
      options: [
        { label: "Primary", value: "primary" },
        { label: "Secondary", value: "secondary" },
        { label: "Outline", value: "outline" },
      ],
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
  ],
}
