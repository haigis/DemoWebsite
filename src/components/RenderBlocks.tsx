import {
  Hero,
  Section,
  SectionIntro,
  CardGrid,
  Banner,
  SplitFeatureCard,
  SplitPanel,
  ImageCard,
  Icon,
  PageLane,
  Text,
  type LaneWidth,
  type IconName,
  type HeroVariant,
  type HeroAction,
} from "@haigis/component-library"
import type { BreadcrumbItem } from "@haigis/component-library"
import type { Media as MediaType } from "@/payload-types"

type Block = {
  blockType: string
  [key: string]: unknown
}

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

function parseHeadingLevel(value: unknown, fallback: HeadingLevel): HeadingLevel {
  if (typeof value === "string" && /^h[1-6]$/.test(value)) return value as HeadingLevel
  return fallback
}

type RenderBlocksProps = {
  blocks: Block[]
  breadcrumbs?: BreadcrumbItem[]
}

const spacingClasses = {
  default: "mt-16 lg:mt-20",
  half: "mt-8 lg:mt-10",
  medium: "mt-8",
  compact: "mt-5",
  none: "",
}

export function RenderBlocks({ blocks, breadcrumbs }: RenderBlocksProps) {
  return (
    <div className="pb-16 lg:pb-20">
      {blocks.map((block, i) => {
        const spacing = (block.spacing as keyof typeof spacingClasses) || "default"
        const mt = i === 0 ? "" : spacingClasses[spacing]
        return (
          <div key={i} className={mt}>
            <RenderBlock block={block} breadcrumbs={breadcrumbs} />
          </div>
        )
      })}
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
    case "imageCardGrid":
    case "banner":
      return <CardGridRenderer block={block} />
    case "splitFeature":
      return <SplitFeatureRenderer block={block} />
    case "splitPanel":
      return <SplitPanelRenderer block={block} />
    default:
      return null
  }
}

function HeroRenderer({ block, breadcrumbs }: { block: Block; breadcrumbs?: BreadcrumbItem[] }) {
  const heroImage = block.image as MediaType | undefined
  const rawActions = (block.actions as Array<{
    label: string
    href?: string
    style?: "link" | "button"
    variant?: "primary" | "secondary"
  }>) || []

  const actions: HeroAction[] = rawActions.map(a => ({
    label: a.label,
    href: a.href,
    style: a.style || "button",
    variant: a.variant || "primary",
  }))

  return (
    <Hero
      variant={(block.variant as HeroVariant) || "default"}
      breadcrumbs={breadcrumbs?.length ? breadcrumbs : undefined}
      chip={block.chip as string | undefined}
      title={block.title as string}
      body={block.body as string | undefined}
      width={Number(block.width || 10) as LaneWidth}
      headingLevel={parseHeadingLevel(block.headingLevel, "h1")}
      imagePosition={(block.imagePosition as "left" | "right") || "right"}
      image={
        heroImage?.url
          ? <img src={heroImage.url} alt={heroImage.alt || ""} className="h-full w-full object-cover" />
          : undefined
      }
      actions={actions}
    />
  )
}

function SectionRenderer({ block }: { block: Block }) {
  return (
    <PageLane>
      <Section
        title={block.title as string | undefined}
        description={block.description as string | undefined}
        headingLevel={parseHeadingLevel(block.headingLevel, "h2")}
      >
        {block.content ? (
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <Text tone="muted">{block.content as string}</Text>
          </div>
        ) : null}
      </Section>
    </PageLane>
  )
}

type MediaValue = string | MediaType | null | undefined

function getMediaSource(value: MediaValue, preferCardSize = false) {
  const media = typeof value === "object" && value ? value : undefined
  const preferred = preferCardSize ? media?.sizes?.card : undefined

  return {
    url: preferred?.url || media?.url || undefined,
    width: preferred?.width || media?.width || undefined,
    height: preferred?.height || media?.height || undefined,
    alt: media?.alt || "",
  }
}

const placeholderGradients = [
  "linear-gradient(135deg, #c084fc 0%, #38bdf8 50%, #34d399 100%)",
  "linear-gradient(135deg, #34d399 0%, #38bdf8 50%, #a78bfa 100%)",
  "linear-gradient(135deg, #fbbf24 0%, #f472b6 50%, #a78bfa 100%)",
  "linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%)",
  "linear-gradient(135deg, #fb923c 0%, #f472b6 50%, #818cf8 100%)",
  "linear-gradient(135deg, #4ade80 0%, #22d3ee 50%, #818cf8 100%)",
]

type CardData = {
  icon?: IconName
  eyebrow?: string
  title: string
  description?: string
  body?: string
  actionLabel?: string
  actionHref?: string
  actionStyle?: "link" | "button"
  actionVariant?: "primary" | "secondary" | "outline"
  image?: string | MediaType
  tone?: "default" | "alt" | "muted" | "elevated"
}

function CardGridRenderer({ block }: { block: Block }) {
  const isBanner = block.blockType === "banner"
  const columns = isBanner ? 1 : Number(block.columns || 3)
  const showImages = block.showImages !== false
  const imagePosition = (block.imagePosition as "top" | "left" | "right") || "top"
  const iconPosition =
    (block.iconPosition as "top" | "left" | "right") || imagePosition
  const cardHl = parseHeadingLevel(block.cardHeadingLevel, "h3")

  if (isBanner || columns === 1) {
    return <BannerCardRenderer block={block} showImages={showImages} />
  }

  const cards = (block.cards as CardData[]) || []

  return (
    <PageLane>
      <div className="space-y-8">
        {block.sectionTitle ? (
          <SectionIntro
            title={block.sectionTitle as string}
            description={block.sectionDescription as string | undefined}
            headingLevel={parseHeadingLevel(block.headingLevel, "h2")}
          />
        ) : null}
        <CardGrid columns={columns as 2 | 3 | 4}>
          {cards.map((card, i) => {
            const imageSource = getMediaSource(card.image, true)
            const image = !showImages
              ? undefined
              : imageSource.url
                ? (
                  <img
                    src={imageSource.url}
                    alt={imageSource.alt}
                    width={imageSource.width}
                    height={imageSource.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                )
                : card.icon
                  ? undefined
                  : (
                    <div
                      className="h-full w-full"
                      style={{ background: placeholderGradients[i % placeholderGradients.length] }}
                    />
                  )

            return (
              <ImageCard
                key={i}
                icon={card.icon}
                iconPosition={iconPosition}
                eyebrow={card.eyebrow}
                title={card.title}
                body={card.description || card.body || ""}
                actionLabel={card.actionLabel}
                actionHref={card.actionHref}
                actionStyle={card.actionStyle || "link"}
                actionVariant={card.actionVariant || "primary"}
                headingLevel={cardHl}
                image={image}
              />
            )
          })}
        </CardGrid>
      </div>
    </PageLane>
  )
}

function BannerCardRenderer({ block, showImages }: { block: Block; showImages: boolean }) {
  const hl = parseHeadingLevel(block.cardHeadingLevel ?? block.headingLevel, "h2")
  const isBanner = block.blockType === "banner"
  const imagePosition = (block.imagePosition as "top" | "left" | "right") || "left"
  const iconPosition =
    (block.iconPosition as "top" | "left" | "right") || imagePosition
  const linkPosition = (block.linkPosition as "below" | "left" | "right") || "right"

  const legacyMediaPosition = isBanner
    ? (block.mediaPosition as "top" | "left" | "right") || "left"
    : undefined
  const actionPos = isBanner
    ? (block.actionPosition as "below" | "left" | "right") || "right"
    : linkPosition

  const cards: CardData[] = isBanner
    ? [{
        icon: block.icon as IconName | undefined,
        eyebrow: block.eyebrow as string | undefined,
        title: block.title as string,
        description: block.body as string | undefined,
        actionLabel: block.actionLabel as string | undefined,
        actionHref: block.actionHref as string | undefined,
        actionStyle: (block.actionStyle as "link" | "button") || "button",
        actionVariant: (block.actionVariant as "primary" | "secondary" | "outline") || "primary",
        image: block.image as MediaType | undefined,
        tone: (block.tone as "default" | "alt" | "muted" | "elevated") || "default",
      }]
    : (block.cards as CardData[]) || []

  return (
    <PageLane>
      <div className="space-y-8">
        {block.sectionTitle ? (
          <SectionIntro
            title={block.sectionTitle as string}
            description={block.sectionDescription as string | undefined}
            headingLevel={parseHeadingLevel(block.headingLevel, "h2")}
          />
        ) : null}
        <div className="space-y-5">
          {cards.map((card, i) => {
            const imageSource = getMediaSource(card.image)
            const imageUrl = imageSource.url
            const imageAlt = imageSource.alt
            const action = card.actionLabel
              ? {
                  label: card.actionLabel,
                  href: card.actionHref,
                  variant: card.actionVariant || ("primary" as const),
                }
              : undefined

            const hasImage = showImages && !!imageUrl
            const media = hasImage
              ? (
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  width={imageSource.width}
                  height={imageSource.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              )
              : undefined

            const mediaPos = isBanner ? legacyMediaPosition : imagePosition
            const resolvedIconPosition = isBanner ? legacyMediaPosition : iconPosition

            return (
              <Banner
                key={i}
                eyebrow={card.eyebrow}
                title={card.title}
                body={card.description || card.body}
                tone={card.tone}
                action={action}
                actionPosition={actionPos}
                icon={card.icon}
                iconPosition={resolvedIconPosition}
                headingLevel={hl}
                mediaPosition={mediaPos}
                media={media}
              />
            )
          })}
        </div>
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
        actionLabel={block.actionLabel as string | undefined}
        actionHref={block.actionHref as string | undefined}
        actionStyle={(block.actionStyle as "link" | "button") || "link"}
        actionVariant={(block.actionVariant as "primary" | "secondary" | "outline") || "primary"}
        headingLevel={parseHeadingLevel(block.headingLevel, "h2")}
        items={items}
      />
    </PageLane>
  )
}

function SplitPanelRenderer({ block }: { block: Block }) {
  type ChecklistItem = { icon: IconName; label: string }
  const items = (block.items as ChecklistItem[]) || []
  const cardItems = (block.cardItems as ChecklistItem[]) || []
  const panelImage = block.image as MediaType | undefined

  return (
    <PageLane>
      <SplitPanel
        title={block.title as string}
        description={block.description as string | undefined}
        items={items}
        actionLabel={block.actionLabel as string | undefined}
        actionHref={block.actionHref as string | undefined}
        actionStyle={(block.actionStyle as "link" | "button") || "link"}
        actionVariant={(block.actionVariant as "primary" | "secondary" | "outline") || "primary"}
        image={
          panelImage?.url
            ? <img src={panelImage.url} alt={panelImage.alt || ""} className="h-full w-full object-cover" />
            : undefined
        }
        cardTitle={block.cardTitle as string | undefined}
        cardDescription={block.cardDescription as string | undefined}
        cardItems={cardItems}
        cardActionLabel={block.cardActionLabel as string | undefined}
        cardActionHref={block.cardActionHref as string | undefined}
        cardActionStyle={(block.cardActionStyle as "link" | "button") || "button"}
        cardActionVariant={(block.cardActionVariant as "primary" | "secondary" | "outline") || "primary"}
        tone={(block.tone as "default" | "dark" | "primary") || "default"}
        listLayout={(block.listLayout as "below" | "beside") || "below"}
        headingLevel={parseHeadingLevel(block.headingLevel, "h2")}
        cardHeadingLevel={parseHeadingLevel(block.cardHeadingLevel, "h3")}
      />
    </PageLane>
  )
}
