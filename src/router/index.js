import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Layout from '../views/Layout.vue'
import Dashboard from '../views/Dashboard.vue'
import ProductList from '../views/ProductList.vue'
import ProductEdit from '../views/ProductEdit.vue'
import TutorialList from '../views/TutorialList.vue'
import TutorialEdit from '../views/TutorialEdit.vue'
import OrderList from '../views/OrderList.vue'

const routes = [
  { path: '/login', name: 'Login', component: Login },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      { path: 'dashboard', name: 'Dashboard', component: Dashboard },
      { path: 'products', name: 'ProductList', component: ProductList },
      { path: 'product/add', name: 'ProductAdd', component: ProductEdit },
      { path: 'product/edit/:id', name: 'ProductEdit', component: ProductEdit },
      { path: 'tutorials', name: 'TutorialList', component: TutorialList },
      { path: 'tutorial/add', name: 'TutorialAdd', component: TutorialEdit },
      { path: 'tutorial/edit/:id', name: 'TutorialEdit', component: TutorialEdit },
      { path: 'orders', name: 'OrderList', component: OrderList }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('adminToken')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
