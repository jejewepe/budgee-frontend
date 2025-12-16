<template>
  <div>
    <!-- SUMMARY CARD -->
    <div class="card" style="margin-top: 12px;">
      <h3 class="section-title">Ringkasan</h3>

      <div v-if="rawTotal === 0" class="mini muted">
        Belum ada item di keranjang.
      </div>

      <div v-else>
        <div>
          <div>
            <span class="strike"
              >Total sebelum diskon: Rp{{ fmt(rawTotal) }}</span
            >
          </div>

          <div>
            Diskon pool ({{ store.poolPct }}%):
            <b>- Rp{{ fmt(poolDiscount) }}</b>
          </div>

          <div style="margin-top: 4px">
            <strong>Total bayar: Rp{{ fmt(totalBayar) }}</strong>
          </div>

          <div class="mini muted" style="margin-top: 6px">
            Banding pasar: Rp{{ fmt(marketPrice) }} • Hemat:
            Rp{{ fmt(savings) }} (~{{ savingsPct }}%)
          </div>
        </div>
      </div>
    </div>

    <!-- STICKY SUMMARY -->
    <div class="sticky" v-if="rawTotal > 0">
      <div>
        <div class="mini muted">Total bayar</div>
        <div style="font-weight:800">Rp{{ fmt(totalBayar) }}</div>
        <div class="mini muted">Hemat ~Rp{{ fmt(savings) }}</div>
      </div>
      <button class="btn" @click="submitOrder">
        Simpan Order
      </button>
      <button class="btn" :disabled="rawTotal === 0" @click="sendWA">Pesan via WhatsApp</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useBudgeeStore } from "@/stores/budgeeStore";
import { apiAuth } from "@/lib/api";


const store = useBudgeeStore();

// CONSTANT — same as original
const MARKET_MARKUP = 1.15;

// Formatting function
function fmt(n) {
  return (n || 0).toLocaleString("id-ID");
}

// Compute raw total
const rawTotal = computed(() => {
  let sum = 0;
  for (const catId in store.qty) {
    const prod = store.products.find(p => p.id === store.chosenProduct[catId]);
    if (!prod || store.qty[catId] <= 0) return;
    sum += prod.price * store.qty[catId];

  }
  return sum;
});
// const hasInvalidItem = computed(() =>
//   Object.keys(store.enabled).some(catId =>
//     store.enabled[catId] &&
//     (!store.chosenProduct[catId] || store.qty[catId] <= 0)
//   )
// );

// Discount amount
const poolDiscount = computed(() =>
  Math.round(rawTotal.value * (store.poolPct / 100))
);

// Final payment total
const totalBayar = computed(() =>
  Math.max(0, rawTotal.value - poolDiscount.value)
);

// Market comparison
const marketPrice = computed(() =>
  Math.round(rawTotal.value * MARKET_MARKUP)
);

const savings = computed(() =>
  Math.max(0, marketPrice.value - totalBayar.value)
);

const savingsPct = computed(() => {
  return marketPrice.value > 0
    ? Math.round((savings.value / marketPrice.value) * 100)
    : 0;
});

// WhatsApp message generator
function buildWA() {
  const lines = [];

  const loc = store.locations.find(l => l.val === store.lokasi);

  lines.push("[Budgee Order]");
  lines.push(`Lokasi: ${store.lokasi} (${loc ? loc.info : ""})`);
  lines.push("");

  for (const catId in store.qty) {
    const prod = store.products.find(p => p.id === store.chosenProduct[catId]);
    if (!prod) continue;

    const q = store.qty[catId];
    const sub = prod.price * q;

    lines.push(`- ${prod.name} x${q} @Rp${fmt(prod.price)} = Rp${fmt(sub)}`);
  }

  lines.push("");
  lines.push(`Total sebelum diskon: Rp${fmt(rawTotal.value)}`);
  lines.push(`Diskon pool (${store.poolPct}%): Rp${fmt(poolDiscount.value)}`);
  lines.push(`Total bayar: Rp${fmt(totalBayar.value)}`);
  lines.push(`Harga pasar: Rp${fmt(marketPrice.value)}`);
  lines.push(`Hemat vs pasar: Rp${fmt(savings.value)}`);
  lines.push("");
  lines.push("Nama:");
  lines.push("Nomor WA:");
  lines.push("Catatan:");

  return lines.join("\n");
}

// Open WhatsApp link
function sendWA() {
  const text = encodeURIComponent(buildWA());
  const PHONE = "6285161112704";
  const url = `https://wa.me/${PHONE}?text=${text}`;
  window.open(url, "_blank", "noopener");
}

async function submitOrder() {
  try {
    const items = [];

    for (const catId in store.qty) {
      const prod = store.products.find(
        p => p.id === store.chosenProduct[catId]
      );
      if (!prod) continue;

      items.push({
        product_id: prod.id,
        qty: store.qty[catId],
        
      });
    }

    if (items.length === 0) {
      alert("Keranjang kosong");
      return;
    }
    

    const res = await apiAuth.post("/orders", {
      budget: store.budget ?? 0,
      pool_pct: store.poolPct,
      items,
    });
    window.dispatchEvent(new Event('order-created'))

    alert("Order tersimpan (ID: " + res.data.order_id + ")");
  } catch (err) {
      console.error("ORDER ERROR:", err);
      console.error("RESPONSE:", err.response?.data);
      alert("Gagal menyimpan order. Lihat console.");
    }

}

</script>
