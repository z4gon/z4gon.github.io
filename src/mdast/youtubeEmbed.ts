import { defineMdastPlugin } from 'satteri'
import { buildYouTubeEmbedUrl, YOUTUBE_IFRAME_PROPS } from '../utils/youtube'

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
        src: buildYouTubeEmbedUrl(videoId),
        ...YOUTUBE_IFRAME_PROPS,
      },
    })
  },
})
