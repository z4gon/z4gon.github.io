import { defineConfig } from 'astro/config'
import { satteri } from '@astrojs/markdown-satteri'
import preact from '@astrojs/preact'
import youtubeEmbedPlugin from './src/satteri-mdast-plugins/youtubeEmbed'
import clearFloatsPlugin from './src/satteri-mdast-plugins/clearFloats'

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
    // ::youtube[VIDEO_ID] embeds, ::clear stops text wrapping floats
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [youtubeEmbedPlugin, clearFloatsPlugin],
    }),

    // code syntax highlighting
    shikiConfig: {
      theme: 'one-dark-pro',
    },
  },
})
