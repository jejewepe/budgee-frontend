<script setup>
import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

const logout = async () => {
  await auth.logout();
  router.push("/login");
};
</script>

<template>
  <header>
    <div class="head-inner">
      <!-- BRAND  -->
      <div class="logo"></div>
      <div>
        <h1>Budgee</h1>
        <div class="muted mini">Belanja cerdas • hemat harga • tanpa ribet</div>
      </div>
    </div>

      <!-- AUTH AREA -->
    <div class="auth-area">
      <template v-if="auth.isAuthenticated">
        <span class="muted mini">Hi, {{ auth.user?.name }}</span>
        <button class="btn small" @click="logout">Logout</button>
      </template>

      <template v-else>
        <button class="btn small" @click="router.push('/login')">Login</button>
        <button class="btn small outline" @click="router.push('/register')">
          Register
        </button>
      </template>
    </div>
  </header>
</template>

<style scoped>



.auth-area {
  position: absolute;
  top: 16px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
