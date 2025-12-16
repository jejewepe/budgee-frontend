<template>
  <div class="card" style="max-width:400px;margin:40px auto">
    <h2>Login</h2>

    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />

    <button class="btn" @click="doLogin">Login</button>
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
