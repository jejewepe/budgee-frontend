<template>
  <div class="card" style="margin-top: 12px;">
    <h3 class="section-title">Keranjang</h3>

    <!-- EMPTY STATE -->
    <div v-if="selectedCategories.length === 0" class="mini muted">
      Centang kategori untuk mulai.
    </div>

    <!-- TABLE -->
    <div v-else style="overflow-x: auto;">
      <table>
        <thead>
          <tr>
            <th>Kategori</th>
            <th>Supplier / Produk</th>
            <th>Qty</th>
            <th>Harga/unit</th>
            <th>Subtotal</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="cat in selectedCategories" :key="cat.id">
            <td>{{ cat.label }}</td>

            <!-- SKU selection -->
            <td>
              <select
                v-model="store.chosenProduct[cat.id]"
                @change="updateSKU(cat.id)"
              >
                <option v-for="p in productsByCategory(cat.id)" :key="p.id" :value="p.id">
                  {{ p.name }} — Rp{{ fmt(p.price) }} ({{ p.store }})
                </option>
              </select>
            </td>

            <!-- Quantity control -->
            <td>
              <div class="qty">
                <button @click="decreaseQty(cat.id)">−</button>
                <input type="number" v-model="store.qty[cat.id]" @change="fixQty(cat.id)" min="1" />
                <button @click="increaseQty(cat.id)">+</button>
              </div>
            </td>

            <td>Rp{{ fmt(selectedProduct(cat.id).price) }}</td>

            <td>
              Rp{{ fmt(selectedProduct(cat.id).price * store.qty[cat.id]) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useBudgeeStore } from "@/stores/budgeeStore";

const store = useBudgeeStore();

function fmt(n) {
  return (n || 0).toLocaleString("id-ID");
}

const selectedCategories = computed(() =>
  store.categories.filter(c => store.enabled[c.id])
);

function selectedProduct(catId) {
  return store.products.find(p => p.id === store.chosenProduct[catId]) || {};
}

function productsByCategory(catId) {
  return store.products.filter(p => p.cat === catId);
}

function updateSKU(catId) {
  store.save();
}

function increaseQty(catId) {
  store.qty[catId] = (store.qty[catId] || 1) + 1;
  store.save();
}

function decreaseQty(catId) {
  const current = store.qty[catId] || 1;
  store.qty[catId] = Math.max(1, current - 1);
  store.save();
}

function fixQty(catId) {
  if (!store.qty[catId] || store.qty[catId] < 1) {
    store.qty[catId] = 1;
  }
  store.save();
}
</script>
