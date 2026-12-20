import { defineMdastPlugin } from 'satteri'

// ::youtube[VIDEO_ID]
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
        message: `::${node.name} requires a video id, e.g. ::${node.name}[VIDEO_ID]`,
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
        allow: 'encrypted-media; fullscreen;',
        allowFullScreen: true,
        referrerPolicy: 'strict-origin-when-cross-origin',
      },
    })
  },
})
