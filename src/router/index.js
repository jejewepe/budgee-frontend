import { createRouter, createWebHistory } from "vue-router";
import HomePage from "@/pages/HomePage.vue";
import LoginPage from "@/pages/LoginPage.vue";
import RegisterPage from "@/pages/RegisterPage.vue";
import { useAuthStore } from "@/stores/authStore";

const routes = [
  { path: "/", component: HomePage }, // guest boleh
  { path: "/login", component: LoginPage },
  { path: "/register", component: RegisterPage },
 // { path: "/history", component: OrderHistoryPage, meta: { requiresAuth: true } },
];



const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  if (auth.loading) return next(); // tunggu fetchUser
  
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next("/login");
  } else if (
    (to.path === "/login" || to.path === "/register") &&
    auth.isAuthenticated
  ) {
    next("/");
  } else {
    next();
  }
});

export default router;