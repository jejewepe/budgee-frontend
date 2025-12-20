<template>
  <div class="auth-wrapper">
    <div class="auth-card">
      <h2 class="brand">Budgee</h2>
      <p class="subtitle">Masuk untuk lanjut belanja cerdas</p>

      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />

      <button class="btn primary" @click="doLogin">
        Login
      </button>

      <div class="switch">
        Belum punya akun?
        <router-link to="/register">Daftar</router-link>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "vue-router";
const auth = useAuthStore();
const email = ref("");
const password = ref("");
const router = useRouter();

async function doLogin() {
  try {
    await auth.login(email.value, password.value);
    router.push("/");         
  } catch (err) {
    alert("Email atau password salah");
  }
}
</script>
