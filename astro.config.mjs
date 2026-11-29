import { defineConfig } from 'astro/config'
import { satteri } from '@astrojs/markdown-satteri'
import preact from '@astrojs/preact'
import youtubeEmbedPlugin from './src/satteri-mdast-plugins/youtubeEmbed'

// https://astro.build/config
export default defineConfig({
  site: 'https://z4gon.github.io',
  integrations: [
    preact({
      // render React components
      compat: true,
    }),
  ],
  markdown: {
    // ::youtube[VIDEO_ID] embeds
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [youtubeEmbedPlugin],
    }),

    // code syntax highlighting
    shikiConfig: {
      theme: 'one-dark-pro',
    },
  },
})
