import { dom } from 'quasar'
const { style } = dom
export default {
  data () {
    return {
      widthDOMElement: null,
      heightDOMElement: null
    }
  },
  methods: {
    updateWidthDOMElement () {
      this.widthDOMElement = style(this.refDOMElement, 'width')
    },
    updateHeightDOMElement () {
      this.heightDOMElement = (style(this.refDOMElement, 'height'))
    }
  }
}
