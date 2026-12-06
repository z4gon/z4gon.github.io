import { defineMdastPlugin } from 'satteri'

// ::clear
// Stops floated figures from wrapping text past this point.
export default defineMdastPlugin({
  name: 'clear-floats',
  leafDirective: (node, ctx) => {
    if (node.name !== 'clear') {
      return
    }

    // mdast -> hast: Sätteri turns this node into the div via hName/hProperties
    ctx.setProperty(node, 'data', {
      hName: 'div',
      hProperties: {
        className: 'clear-both',
      },
    })
  },
})
