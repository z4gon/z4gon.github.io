import { defineMdastPlugin } from 'satteri'
import type { Paragraph } from 'mdast'

// mdast plugins run before hast (HTML elements) exists; the visitor API only
// accepts mdast nodes, and mdast has no img/video node. data.hName/hProperties
// is the message to the mdast->hast conversion: emit this element instead of
// the default one.
type RetagNode = Paragraph & { data: Record<string, unknown> }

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

// ::image[/res/cat.jpg]{size="medium" align="right" caption="A cat"} ->
// <figure class="media-medium align-right">
//   <img src="/res/cat.jpg" alt="A cat" />
//   <figcaption>A cat</figcaption>
// </figure>
// ::video[/res/clip.mp4]{size="small" caption="A clip"} is the same with
// <video src controls muted playsinline>. figcaption only when caption is set;
// alt falls back to caption.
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
    const media: RetagNode = {
      type: 'paragraph',
      data: {
        hName: isImage ? 'img' : 'video',
        hProperties: isImage
          ? { src, alt: attrs.alt?.trim() || caption || '' }
          : { src, controls: true, muted: true, playsInline: true },
      },
      children: [],
    }

    const children: RetagNode[] = [media]
    if (caption) {
      const captionNode: RetagNode = {
        type: 'paragraph',
        data: { hName: 'figcaption' },
        children: [{ type: 'text', value: caption }],
      }
      children.push(captionNode)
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
