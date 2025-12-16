import { defineStore } from "pinia";
import axios from "axios";
import { recommendBalanced } from "@/services/RecommendationService";

export const useBudgeeStore = defineStore("budgee", {
  state: () => ({
    personalizedWeights: null,
    usePersonalized: false,
    budget: 300000,
    targetFill: 100,
    lokasi: "",
    categories: [],
    locations: [],
    products: [],
    enabled: {},           // { mie: true, beras: false }
    qty: {},               // quantities
    chosenProduct: {},     // selected SKU per category
    poolPct: 0,
    poolMin: 0,
    poolMax: 15,
    weights: {
      mie: 0.9,
      beras: 1.2,
      telur: 1.0,
      gula: 0.9,
      ayam: 1.3,
      sapi: 1.5
    }
  }),
  getters: {
    activeWeights(state) {
      if (state.usePersonalized && state.personalizedWeights) {
        return state.personalizedWeights;
      }
      return state.weights;
    }
  },
  actions: {
    async loadInitialData() {
      const [categories, locations, products] = await Promise.all([
        axios.get("http://localhost:8000/api/categories"),
        axios.get("http://localhost:8000/api/locations"),
        axios.get("http://localhost:8000/api/products")
      ]);
    
      
      this.categories = categories.data;
      this.locations = locations.data;
      this.products = products.data;

      // default location
      if (!this.lokasi && this.locations.length) {
        this.lokasi = this.locations[0].val;
      }
    },

    async loadPersonalizedWeights() {
      // const token = localStorage.getItem("token");
      // const res = await axios.get("http://localhost:8000/api/recommendation/personalized", {
      //   headers: {
      //     Authorization: `Bearer ${token}`
      //   },
      // });
      // this.personalizedWeights = res.data.weights;
      // this.usePersonalized = true;
      // console.log("PERSONALIZATION RESPONSE:", res.data);
      return; // TEMP DISABLE
    },

    save() {
      localStorage.setItem("budgee_store", JSON.stringify(this.$state));
    },

    load() {
      const saved = JSON.parse(localStorage.getItem("budgee_store") || "{}");
      Object.assign(this.$state, saved);
    },

    
    recommend() {
      recommendBalanced(this, this.activeWeights);
    }
  }
});
