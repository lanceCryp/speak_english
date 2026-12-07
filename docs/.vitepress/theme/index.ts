import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './custom.css'
import FontSizeControl from './components/FontSizeControl.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('FontSizeControl', FontSizeControl)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(FontSizeControl)
    })
  }
}
