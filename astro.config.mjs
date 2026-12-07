import { defineConfig } from 'astro/config'
import { satteri } from '@astrojs/markdown-satteri'
import preact from '@astrojs/preact'
import youtubeEmbedPlugin from './src/mdast/youtubeEmbed'
import clearFloatsPlugin from './src/mdast/clearFloats'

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
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [
        youtubeEmbedPlugin, // ::youtube[VIDEO_ID] embed
        clearFloatsPlugin, // ::clear stops text wrapping floats
      ],
    }),

    // code syntax highlighting
    shikiConfig: {
      theme: 'one-dark-pro',
    },
  },
})
