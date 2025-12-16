import { createApp } from "vue";
import { createPinia } from "pinia";
import axios from "axios";
import App from "./App.vue";
import router from "./router";
import { useAuthStore } from "@/stores/authStore"; 

axios.defaults.baseURL = "http://localhost:8000/api";

const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
}
else{
  delete axios.defaults.headers.common.Authorization;
}

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

// sync auth state
const auth = useAuthStore();
auth.fetchUser();

app.mount("#app");
