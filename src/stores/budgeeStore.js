import { defineStore } from "pinia";
import axios from "axios";
import { recommendBalanced } from "@/services/RecommendationService";

export const useBudgeeStore = defineStore("budgee", {
  state: () => ({
    budget: 300000,
    targetFill: 95,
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

    save() {
      localStorage.setItem("budgee_store", JSON.stringify(this.$state));
    },

    load() {
      const saved = JSON.parse(localStorage.getItem("budgee_store") || "{}");
      Object.assign(this.$state, saved);
    },

    
    recommend() {
      recommendBalanced(this);
    }
  }
});
