import {
  Hero,
  Section,
  SectionIntro,
  CardGrid,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  Banner,
  SplitFeatureCard,
  ImageCard,
  PageLane,
  Button,
  type LaneWidth,
  type IconName,
} from "@haigis/component-library"
import type { BreadcrumbItem } from "@haigis/component-library"
import type { Media as MediaType } from "@/payload-types"

type Block = {
  blockType: string
  [key: string]: unknown
}

type RenderBlocksProps = {
  blocks: Block[]
  breadcrumbs?: BreadcrumbItem[]
}

export function RenderBlocks({ blocks, breadcrumbs }: RenderBlocksProps) {
  return (
    <div className="space-y-16 pb-16 lg:space-y-20 lg:pb-20">
      {blocks.map((block, i) => (
        <RenderBlock key={i} block={block} breadcrumbs={breadcrumbs} />
      ))}
    </div>
  )
}

function RenderBlock({ block, breadcrumbs }: { block: Block; breadcrumbs?: BreadcrumbItem[] }) {
  switch (block.blockType) {
    case "hero":
      return <HeroRenderer block={block} breadcrumbs={breadcrumbs} />
    case "section":
      return <SectionRenderer block={block} />
    case "cardGrid":
      return <CardGridRenderer block={block} />
    case "banner":
      return <BannerRenderer block={block} />
    case "splitFeature":
      return <SplitFeatureRenderer block={block} />
    case "imageCardGrid":
      return <ImageCardGridRenderer block={block} />
    default:
      return null
  }
}

function HeroRenderer({ block, breadcrumbs }: { block: Block; breadcrumbs?: BreadcrumbItem[] }) {
  return (
    <Hero
      breadcrumbs={breadcrumbs?.length ? breadcrumbs : undefined}
      chip={block.chip as string | undefined}
      title={block.title as string}
      body={block.body as string | undefined}
      width={Number(block.width || 10) as LaneWidth}
      actions={
        (block.actions as Array<{ label: string; href?: string; variant?: "primary" | "secondary" }>) || []
      }
    />
  )
}

function SectionRenderer({ block }: { block: Block }) {
  return (
    <PageLane>
      <Section
        title={block.title as string | undefined}
        description={block.description as string | undefined}
      >
        {block.content ? (
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-muted-foreground">Rich text content renders here.</p>
          </div>
        ) : null}
      </Section>
    </PageLane>
  )
}

function CardGridRenderer({ block }: { block: Block }) {
  const cards = (block.cards as Array<{
    eyebrow?: string
    title: string
    description: string
    tone?: "default" | "alt" | "muted" | "elevated"
    linkLabel?: string
    linkHref?: string
  }>) || []

  return (
    <PageLane>
      <div className="space-y-8">
        {block.sectionTitle ? (
          <SectionIntro
            title={block.sectionTitle as string}
            description={block.sectionDescription as string | undefined}
          />
        ) : null}
        <CardGrid columns={Number(block.columns || 3) as 2 | 3}>
          {cards.map((card, i) => (
            <Card key={i} tone={card.tone || "default"}>
              <CardHeader>
                {card.eyebrow ? (
                  <p className="col-span-full text-sm font-medium text-primary">{card.eyebrow}</p>
                ) : null}
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
              {card.linkLabel && card.linkHref ? (
                <CardFooter>
                  <Button variant="link" className="h-auto px-0" asChild>
                    <a href={card.linkHref}>{card.linkLabel}</a>
                  </Button>
                </CardFooter>
              ) : null}
            </Card>
          ))}
        </CardGrid>
      </div>
    </PageLane>
  )
}

function BannerRenderer({ block }: { block: Block }) {
  const image = block.image as MediaType | undefined
  const action = block.actionLabel
    ? {
        label: block.actionLabel as string,
        href: block.actionHref as string | undefined,
        variant: (block.actionVariant as "primary" | "secondary" | "outline") || "primary",
      }
    : undefined

  return (
    <PageLane>
      <div className="space-y-8">
        {block.sectionTitle ? (
          <SectionIntro
            title={block.sectionTitle as string}
            description={block.sectionDescription as string | undefined}
          />
        ) : null}
        <Banner
          eyebrow={block.eyebrow as string | undefined}
          title={block.title as string}
          body={block.body as string | undefined}
          tone={(block.tone as "default" | "alt" | "muted" | "elevated") || "default"}
          action={action}
          media={
            image?.url ? (
              <img
                src={image.url}
                alt={image.alt || ""}
                className="h-full w-full object-cover"
              />
            ) : undefined
          }
        />
      </div>
    </PageLane>
  )
}

function SplitFeatureRenderer({ block }: { block: Block }) {
  const items = (block.items as Array<{
    icon: IconName
    label: string
    body: string
    href?: string
  }>) || []

  return (
    <PageLane>
      <SplitFeatureCard
        title={block.title as string}
        description={block.description as string}
        linkLabel={block.linkLabel as string | undefined}
        linkHref={block.linkHref as string | undefined}
        items={items}
      />
    </PageLane>
  )
}

const placeholderGradients = [
  "linear-gradient(135deg, #c084fc 0%, #38bdf8 50%, #34d399 100%)",
  "linear-gradient(135deg, #34d399 0%, #38bdf8 50%, #a78bfa 100%)",
  "linear-gradient(135deg, #fbbf24 0%, #f472b6 50%, #a78bfa 100%)",
  "linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%)",
  "linear-gradient(135deg, #fb923c 0%, #f472b6 50%, #818cf8 100%)",
  "linear-gradient(135deg, #4ade80 0%, #22d3ee 50%, #818cf8 100%)",
]

function ImageCardGridRenderer({ block }: { block: Block }) {
  const cards = (block.cards as Array<{
    eyebrow?: string
    title: string
    body: string
    actionLabel?: string
    actionHref?: string
    image?: MediaType
  }>) || []

  return (
    <PageLane>
      <div className="space-y-8">
        {block.sectionTitle ? (
          <SectionIntro
            title={block.sectionTitle as string}
            description={block.sectionDescription as string | undefined}
          />
        ) : null}
        <CardGrid columns={Number(block.columns || 3) as 2 | 3}>
          {cards.map((card, i) => (
            <ImageCard
              key={i}
              eyebrow={card.eyebrow}
              title={card.title}
              body={card.body}
              actionLabel={card.actionLabel}
              actionHref={card.actionHref}
              image={
                card.image?.url ? (
                  <img
                    src={card.image.url}
                    alt={card.image.alt || ""}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{ background: placeholderGradients[i % placeholderGradients.length] }}
                  />
                )
              }
            />
          ))}
        </CardGrid>
      </div>
    </PageLane>
  )
}
