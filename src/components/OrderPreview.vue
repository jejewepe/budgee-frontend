<template>
  <div class="card">
    <h3 class="section-title">Riwayat Terakhir</h3>

    <div v-if="loading" class="muted">Memuat…</div>

    <div v-else-if="!order" class="muted">Belum ada riwayat belanja.</div>

    <div v-else-if="order" class="order-preview">

        <!-- HARI -->
        <div class="muted mb-2">
            {{ dayLabel(order.created_at) }}
        </div>

        <!-- ITEM DETAIL -->
        <ul class="item-list">
            <li v-for="(item, idx) in order.items" :key="idx">
            <span>
                {{ item.name }} × {{ item.qty }}
            </span>
            <span>
                Rp{{ formatPrice(item.subtotal) }}
            </span>
            </li>
        </ul>

        <div class="strong mt-2">
        Total bayar: Rp{{ formatPrice(order.pricing.total_bayar) }}
        </div>

        <div class="mini muted">
        Total sebelum diskon: Rp{{ formatPrice(order.pricing.raw_total) }}
        </div>

        <div class="mini muted">
        Banding pasar: Rp{{ formatPrice(order.pricing.market_total) }}
        </div>

        <div class="strong">
        Hemat Rp{{ formatPrice(order.pricing.savings) }}
        </div>

    </div>
    <div v-else class="muted">Tidak dapat memuat riwayat.</div>
    <RouterLink to="/orders" class="link">
      Lihat semua riwayat →
    </RouterLink>
  </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import axios from 'axios'
    import { onBeforeUnmount } from 'vue'

    const order = ref(null)
    const loading = ref(true)

    async function fetchOrderPreview() {
    loading.value = true
    try {
        const res = await axios.get('/orders/preview', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
        })
        order.value = res.data
    } catch (err) {
        console.error(err)
    } finally {
        loading.value = false
    }
    }

    onMounted(() => {
    // fetch pertama kali
    fetchOrderPreview()

    // listen event order baru
    window.addEventListener('order-created', fetchOrderPreview)
    })


    function dayLabel(date) {
    const d = new Date(date)
    const today = new Date()

    const diff = Math.floor(
        (today - d) / (1000 * 60 * 60 * 24)
    )

    const dayName = d.toLocaleDateString('id-ID', { weekday: 'long' })

    if (diff === 0) return `Hari ini (${dayName})`
    if (diff === 1) return `Kemarin (${dayName})`
    return `${diff} hari lalu (${dayName})`
    }

    function formatPrice(value) {
    return Number(value).toLocaleString('id-ID')
    }

    onBeforeUnmount(() => {
        window.removeEventListener('order-created', fetchOrderPreview)
    })

</script>

<style scoped>
    .order-item {
    margin-bottom: 12px;
    }

    .category {
    font-size: 13px;
    color: #374151;
    }

    .strong {
    font-weight: 600;
    }


</style>
