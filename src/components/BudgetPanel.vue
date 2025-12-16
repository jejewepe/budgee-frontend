<template>
  <section class="card">
    <h2 class="section-title">Atur preferensi belanja</h2>

    <label class="mini">
      Budget bulanan (Rp)
      <input type="number" v-model="store.budget" @input="store.save()" />
    </label>

    <label class="mini" style="margin-top:12px">
      Lokasi & jadwal pengiriman
      <select v-model="store.lokasi" @change="updateJadwal">
        <option v-for="l in store.locations" :key="l.val" :value="l.val">
          {{ l.val }}
        </option>
      </select>
    </label>

    <div class="mini muted">{{ jadwalInfo }}</div>

    <CategoryChips />
    <label class="mini" style="margin-top:14px">
      <input
        type="checkbox"
        v-model="store.usePersonalized"
        @change="onTogglePersonalized"
      />
      Gunakan rekomendasi personal
    </label>
    <div class="mini muted">
      Berdasarkan histori belanja kamu
    </div>
    <div class="stack" style="margin-top:16px">
  <button class="btn" @click="store.recommend()">Buat Paket</button>
  <button class="btn secondary" @click="store.sendWA()">Pesan via WhatsApp</button>
</div>

<div class="mini muted" style="margin-top:10px">
  Kamu tetap bebas mengubah jumlah & produk. Budgee hanya membantu mencari harga terbaik.
</div>

  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useBudgeeStore } from "@/stores/budgeeStore";
import CategoryChips from "./CategoryChips.vue";

const store = useBudgeeStore();
const jadwalInfo = ref("-");

function updateJadwal() {
  const loc = store.locations.find(l => l.val === store.lokasi);
  jadwalInfo.value = loc ? loc.info : "-";
}
async function onTogglePersonalized() {
  if (store.usePersonalized && !store.personalizedWeights) {
    await store.loadPersonalizedWeights();
  }
}
onMounted(async () => {
  await store.loadInitialData();
  updateJadwal();
});

</script>
