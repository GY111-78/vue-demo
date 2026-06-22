import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RegisterView from '../views/RegisterView.vue'
import QiYe02 from '../views/QiYe02.vue'
import ConnectWork from '../views/ConnectWork.vue'
import DataWork from '../views/DataWork.vue'
import RobotWok from '../views/RobotWok.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/register', name: 'register', component: RegisterView },
    { path: '/qiyev2', name: 'qiyev2', component: QiYe02 },
    { path: '/connectwork', name: 'connectwork', component: ConnectWork },
    { path: '/datawork', name: 'datawork', component: DataWork },
    { path: '/robotwok', name: 'robotwok', component: RobotWok },
  ],
})

export default router
