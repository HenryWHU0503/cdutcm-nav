import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import { useDialogStore } from './stores/dialog'
import './assets/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// 暴露给 v-html 内的 inline onclick（如 navData 中的 dialog.showMsg('联系方式')）使用
;(window as any).dialog = useDialogStore()
