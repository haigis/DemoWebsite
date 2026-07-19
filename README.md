# DemoWebsite

A SaaS template site built with [Payload CMS](https://payloadcms.com/) 3 and [Next.js](https://nextjs.org/) 15, using [`@haigis/component-library`](https://github.com/haigis/component-library) for all UI components.

## Stack

- **CMS**: Payload CMS 3 (MongoDB)
- **Framework**: Next.js 15 (App Router)
- **UI**: @haigis/component-library (React, Tailwind CSS v4)
- **Language**: TypeScript

## Getting Started

```bash
npm install
npm run dev
```

The dev server starts at [http://localhost:3000](http://localhost:3000). The admin panel is at [http://localhost:3000/admin](http://localhost:3000/admin).

## Block System

Pages are authored with composable blocks:

- **Hero** — page header with chip, title, body, and CTA buttons
- **CardGrid** — unified grid supporting 1–4 columns, optional images/icons, and configurable media/link positions (also handles banner-style 1-column layouts)
- **SplitFeature** — two-column feature card with icon list
- **Section** — rich text content section

Each block includes a **spacing control** (default / compact / none) for fine-grained vertical rhythm.

## Dependencies

Requires [`@haigis/component-library`](https://github.com/haigis/component-library) cloned as a sibling directory:

```
G:\Websites\
├── component-library/   # @haigis/component-library
└── payload-site/        # this repo (DemoWebsite)
```
