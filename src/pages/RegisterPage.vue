<template>
  <div class="auth-wrapper">
    <div class="auth-card">
      <h2 class="brand">Budgee</h2>
      <p class="subtitle">Buat akun dan mulai belanja hemat</p>

      <form @submit.prevent="register">
        <input v-model="name" placeholder="Nama lengkap" />
        <input v-model="email" placeholder="Email" />
        <input v-model="password" type="password" placeholder="Password" />

        <button class="btn primary" type="submit">
          Daftar
        </button>
      </form>

      <p v-if="errorMessage" class="error">
        {{ errorMessage }}
      </p>

      <div class="switch">
        Sudah punya akun?
        <a href="#" @click.prevent="router.push('/login')">Login</a>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const router = useRouter();
const auth = useAuthStore();

const name = ref("");
const email = ref("");
const password = ref("");
const errorMessage = ref("");

const register = async () => {
  errorMessage.value = "";

  try {
    // All auth lewat store
    await auth.register(name.value, email.value, password.value);

    // store sudah auto-login, then langsung ke home
    router.push("/");
  } catch (err) {
    if (err.response?.status === 422) {
      errorMessage.value =
        "Data tidak valid. Cek email & password (min 6 karakter).";
    } else {
      errorMessage.value = "Terjadi kesalahan. Coba lagi.";
    }
  }
};
</script>
