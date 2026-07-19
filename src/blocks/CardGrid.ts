import type { Block } from "payload"
import { iconOptions } from "./iconOptions"
import { spacingField } from "./spacingField"

export const CardGridBlock: Block = {
  slug: "cardGrid",
  labels: { singular: "Card Grid", plural: "Card Grids" },
  fields: [
    spacingField,
    {
      name: "sectionTitle",
      type: "text",
      admin: { description: "Optional heading shown above the grid" },
    },
    {
      name: "sectionDescription",
      type: "textarea",
    },
    {
      name: "columns",
      type: "select",
      defaultValue: "3",
      options: [
        { label: "1 Column (Banner)", value: "1" },
        { label: "2 Columns", value: "2" },
        { label: "3 Columns", value: "3" },
        { label: "4 Columns", value: "4" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "showImages",
      type: "checkbox",
      defaultValue: true,
      admin: {
        position: "sidebar",
        description: "Show uploaded images; multi-column cards without an image or icon use a placeholder",
      },
    },
    {
      name: "imagePosition",
      label: "Image position",
      type: "select",
      defaultValue: "top",
      options: [
        { label: "Top (above content)", value: "top" },
        { label: "Left", value: "left" },
        { label: "Right", value: "right" },
      ],
      admin: {
        position: "sidebar",
        description: "Used by images in one-column cards",
        condition: (_, siblingData) => siblingData?.columns === "1",
      },
    },
    {
      name: "iconPosition",
      label: "Icon position",
      type: "select",
      defaultValue: "top",
      options: [
        { label: "Top (above title, aligned left)", value: "top" },
        { label: "Left of content", value: "left" },
        { label: "Right of content", value: "right" },
      ],
      admin: {
        position: "sidebar",
        description: "Where selected icons appear relative to the card text",
      },
    },
    {
      name: "linkPosition",
      label: "Action position",
      type: "select",
      defaultValue: "below",
      options: [
        { label: "Below content", value: "below" },
        { label: "Left", value: "left" },
        { label: "Right", value: "right" },
      ],
      admin: {
        position: "sidebar",
        description: "Used by actions in one-column cards",
        condition: (_, siblingData) => siblingData?.columns === "1",
      },
    },
    {
      name: "cards",
      type: "array",
      required: true,
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          admin: { description: "Optional card image" },
        },
        {
          name: "icon",
          type: "select",
          options: iconOptions,
          admin: { description: "Optional supporting icon; may be used with or without an image" },
        },
        {
          name: "eyebrow",
          type: "text",
          admin: { description: "Tag shown as a chip (overlaps image when present)" },
        },
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        { name: "linkLabel", type: "text" },
        { name: "linkHref", type: "text" },
      ],
    },
  ],
}
