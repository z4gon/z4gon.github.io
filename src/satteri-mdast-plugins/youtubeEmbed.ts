import { defineMdastPlugin } from 'satteri'

// ::youtube[VIDEO_ID]
// Renders the same iframe as src/components/project-details/YouTubeEmbed
export default defineMdastPlugin({
  name: 'youtube-embed',
  leafDirective: (node, ctx) => {
    if (node.name !== 'youtube') {
      return
    }

    const videoId = ctx.textContent(node).trim()
    if (!videoId) {
      ctx.report({
        node,
        message:
          '::youtube directive requires a video id, e.g. ::youtube[VIDEO_ID]',
        severity: 'error',
      })
      return
    }

    // mdast -> hast: Sätteri turns this node into the iframe via hName/hProperties
    ctx.setProperty(node, 'data', {
      hName: 'iframe',
      hProperties: {
        className: 'youtube-embed',
        src: `https://www.youtube-nocookie.com/embed/${videoId}`,
        title: 'YouTube video',
        loading: 'lazy',
        allow: 'autoplay; encrypted-media;',
        allowFullScreen: true,
        referrerPolicy: 'strict-origin-when-cross-origin',
      },
    })
  },
})
