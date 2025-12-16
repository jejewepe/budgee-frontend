<template>
  <HeaderBar />
  

  <div class="wrap">
    <div class="grid">
      <BudgetPanel />
      <section class="card">
        <h2 class="section-title">Keranjang & rekomendasi harga</h2>

        <CartTable />
        <SummaryCard />
      </section>
    </div>
  </div>
  <div class="section mt-6">
  <OrderPreview />
</div>
</template>

<script setup>
import HeaderBar from "@/components/HeaderBar.vue";
import BudgetPanel from "@/components/BudgetPanel.vue";
import CartTable from "@/components/CartTable.vue";
import SummaryCard from "@/components/SummaryCard.vue";
import OrderPreview from "@/components/OrderPreview.vue";
</script>

<style>
@import "@/assets/style.css"; /* take your CSS from index.html */

.mt-6 {
  margin-top: 32px;
}

.section {
  margin-top: 40px;
}

</style>
