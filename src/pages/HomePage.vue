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
</template>

<script setup>
import HeaderBar from "@/components/HeaderBar.vue";
import BudgetPanel from "@/components/BudgetPanel.vue";
import CartTable from "@/components/CartTable.vue";
import SummaryCard from "@/components/SummaryCard.vue";
</script>

<style>
@import "@/assets/style.css"; /* take your CSS from index.html */
</style>
