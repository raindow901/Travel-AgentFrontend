import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Login from '../views/Login.vue'
import Index from '../views/Index.vue'
import Suggest from '../views/Suggest.vue'
import Collect from '../views/Collect.vue'
import RoutePlan from '../views/RoutePlan.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      requiresHeader: false,
      requiresFooter: false
    }
  },
  {
    path: '/index',
    name: 'Index',
    component: Index,
    meta: {
    requiresHeader: true,
    requiresFooter: true
  }
  },
  {
    path: '/suggest',
    name: 'Suggest',
    component: Suggest,
    meta: {
    requiresHeader: true,
    requiresFooter: true
  }
  },
    {
    path: '/collect',
    name: 'Collect',
    component: Collect,
    meta: {
    requiresHeader: true,
    requiresFooter: true
  }
  },
      {
    path: '/route',
    name: 'RoutePlan',
    component: RoutePlan,
    meta: {
    requiresHeader: true,
    requiresFooter: true
  }
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/login')) {
    window.localStorage.removeItem('user')
    next()
  }else if (to.path.startsWith('/register')){
    next()
  } 
  else {
    let user = JSON.parse(window.localStorage.getItem('user'))
    if (!user) {
      next({path: '/login'})
    }else{
      next()
    }
  }
})
export default router
