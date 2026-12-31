import { defineMdastPlugin } from 'satteri'
import type { Link, Paragraph, PhrasingContent, Text } from 'mdast'
import {
  FULLSCREEN_IMAGES_ATTR,
  FULLSCREEN_INDEX_ATTR,
} from '../utils/fullscreenImage'

// mdast plugins run before hast (HTML elements) exists; the visitor API only
// accepts mdast nodes, and mdast has no img/video node. data.hName/hProperties
// is the message to the mdast->hast conversion: emit this element instead of
// the default one.
type RetagParagraph = Paragraph & { data: Record<string, unknown> }
type RetagLink = Link & { data: Record<string, unknown> }

const FIGURE_SIZES = ['small', 'medium', 'large', 'full'] as const
const FIGURE_ALIGNS = ['left', 'right'] as const
type FigureSize = (typeof FIGURE_SIZES)[number]
type FigureAlign = (typeof FIGURE_ALIGNS)[number]

// size/align -> figure classes (see markdown.scss)
const SIZE_CLASS: Record<FigureSize, string> = {
  small: 'media-small',
  medium: 'media-medium',
  large: 'media-large',
  full: 'media-full',
}
const ALIGN_CLASS: Record<FigureAlign, string> = {
  left: 'align-left',
  right: 'align-right',
}

// ::image[/res/cat.jpg]{size="medium" align="right" caption="A cat"
// creditUrl="https://unsplash.com/photos/x"} ->
// <figure class="media-medium align-right">
//   <a class="media-fullscreen-link" href="/res/cat.jpg" data-fullscreen-images='["/res/cat.jpg"]' data-fullscreen-index="0"><img src="/res/cat.jpg" alt="A cat" /></a>
//   <figcaption>A cat <a href="https://unsplash.com/photos/x" target="_blank" rel="noopener noreferrer">credit</a></figcaption>
// </figure>
// Clicking the image link opens the viewer through the delegated click handler
// in FullscreenImageCarousel (markdown output is static HTML, not an island).
// ::video[/res/clip.mp4]{size="small" caption="A clip"} is the same with
// <video src controls muted playsinline autoplay loop>. Pass autoplay="false"
// or loop="false" to disable either attribute. figcaption when caption or
// creditUrl is set; the credit link text is always "credit". alt falls back to
// caption.
export default defineMdastPlugin({
  name: 'media-figure',
  leafDirective: (node, ctx) => {
    if (node.name !== 'image' && node.name !== 'video') {
      return
    }

    const src = ctx.textContent(node).trim()
    const attrs = node.attributes ?? {}
    const size = attrs.size as FigureSize | undefined
    const align = attrs.align as FigureAlign | undefined
    const caption = attrs.caption?.trim()
    const creditUrl = attrs.creditUrl?.trim()

    if (!src) {
      ctx.report({
        node,
        message: `::${node.name} requires a media URL, e.g. ::${node.name}[/res/....jpg]{size="medium"}`,
        severity: 'error',
      })
      return
    }
    if (size && !(FIGURE_SIZES as readonly string[]).includes(size)) {
      ctx.report({ node, message: `Invalid size "${size}"`, severity: 'error' })
      return
    }
    if (align && !(FIGURE_ALIGNS as readonly string[]).includes(align)) {
      ctx.report({
        node,
        message: `Invalid align "${align}"`,
        severity: 'error',
      })
      return
    }

    const isImage = node.name === 'image'
    const isAttrFalse = (value: string | null | undefined) =>
      value?.trim().toLowerCase() === 'false'
    const media: RetagParagraph = {
      type: 'paragraph',
      data: {
        hName: isImage ? 'img' : 'video',
        hProperties: isImage
          ? { src, alt: attrs.alt?.trim() || caption || '' }
          : {
              src,
              controls: true,
              muted: true,
              playsInline: true,
              autoplay: !isAttrFalse(attrs.autoplay),
              loop: !isAttrFalse(attrs.loop),
            },
      },
      children: [],
    }

    // image clicks open the viewer; the link is the no-JS fallback
    const figureMedia: RetagParagraph = isImage
      ? {
          type: 'paragraph',
          data: {
            hName: 'a',
            hProperties: {
              href: src,
              className: 'media-fullscreen-link',
              [FULLSCREEN_IMAGES_ATTR]: JSON.stringify([src]),
              [FULLSCREEN_INDEX_ATTR]: '0',
            },
          },
          children: [media as unknown as PhrasingContent],
        }
      : media
    const children: RetagParagraph[] = [figureMedia]

    // build figcaption children
    const figcaptionChildren: (Text | RetagLink)[] = []

    if (caption) {
      figcaptionChildren.push({
        type: 'text',
        value: creditUrl ? `${caption} ` : caption,
      })
    }

    if (creditUrl) {
      figcaptionChildren.push({
        type: 'link',
        url: creditUrl,
        data: { hProperties: { target: '_blank', rel: 'noopener noreferrer' } },
        children: [{ type: 'text', value: 'credit' }],
      })
    }

    // add figcaption sibling to media if needed
    if (figcaptionChildren.length > 0) {
      children.push({
        type: 'paragraph',
        data: { hName: 'figcaption' },
        children: figcaptionChildren,
      })
    }

    ctx.setProperty(node, 'data', {
      hName: 'figure',
      hProperties: {
        className: [size && SIZE_CLASS[size], align && ALIGN_CLASS[align]]
          .filter(Boolean)
          .join(' '),
      },
    })
    ctx.setProperty(node, 'children', children)
  },
})
