import type { CollectionConfig } from "payload"

export const Customers: CollectionConfig = {
  slug: "customers",
  admin: {
    useAsTitle: "email",
    group: "SaaS",
  },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7, // 7 days
  },
  access: {
    read: ({ req: { user } }) => {
      if (user?.collection === "users") return true
      return { id: { equals: user?.id } }
    },
    update: ({ req: { user } }) => {
      if (user?.collection === "users") return true
      return { id: { equals: user?.id } }
    },
    create: () => true,
    delete: ({ req: { user } }) => user?.collection === "users",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "plan",
      type: "select",
      defaultValue: "free",
      options: [
        { label: "Free", value: "free" },
        { label: "Pro", value: "pro" },
        { label: "Enterprise", value: "enterprise" },
      ],
    },
    {
      name: "stripeCustomerId",
      type: "text",
      admin: {
        position: "sidebar",
        readOnly: true,
      },
    },
  ],
}
