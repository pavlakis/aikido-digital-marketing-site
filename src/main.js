import { createApp, createSSRApp, nextTick } from 'vue'
import App from './App.vue'
import { makeRouter } from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/theme.css'
const router = makeRouter()
const app = (document.getElementById('app').hasChildNodes() ? createSSRApp : createApp)(App)
app.use(router)
router.isReady().then(() => {
  app.mount('#app')
  router.afterEach(async to => {
    await nextTick()
    const section = document.getElementById(to.hash.slice(1))
    const target = section || document.getElementById('main')
    target?.focus({ preventScroll: true })
  })
})
