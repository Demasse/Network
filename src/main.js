import { createApp } from 'vue'
import App from './App.vue'
import './style.css'   // ✅ ajout pour charger Tailwind
import router from './router'  // ✅ ajout pour le routeur

createApp(App).use(router).mount('#app')

