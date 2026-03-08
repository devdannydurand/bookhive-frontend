import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../../src/stores/auth.store'; // Import Pinia store

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login' 
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../modules/auth/views/LoginForm.vue')
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../modules/admin/views/AdminPanel.vue')
    },
    {
      path: '/user',
      name: 'user',
      component: () => import('../modules/user/views/UserPanel.vue')
    }
  ]
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore(); 

  // Redirect to login if the user is not authenticated and trying to access a protected route
  if (!authStore.isLoggedIn && to.name !== 'login') {
    return next({ name: 'login' });
  }

  // Prevent non-admin users from accessing the admin panel
  if (authStore.isLoggedIn && to.name === 'admin' && !authStore.isAdmin) {
    return next({ name: 'user' });
  }

  // Redirect admins to their specific panel if they try to access the standard user view
  if (authStore.isLoggedIn && to.name === 'user' && authStore.isAdmin) {
    return next({ name: 'admin' });
  }

  // If already logged in, prevent access to the login page and redirect based on role
  if (authStore.isLoggedIn && to.name === 'login') {
    return authStore.isAdmin ? next({ name: 'admin' }) : next({ name: 'user' });
  }

  next(); 
});

export default router;