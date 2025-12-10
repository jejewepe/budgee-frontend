<template>
  <div style="margin-top:14px">
    <div class="mini muted">Pilih kategori kebutuhan</div>

    <div class="chips">
      <label
        v-for="cat in store.categories"
        :key="cat.id"
        class="chip"
      >
        <input
          type="checkbox"
          :checked="store.enabled[cat.id] === true"
          @change="toggle(cat.id, $event.target.checked)"
        >
        {{ cat.label }}
      </label>
    </div>
  </div>
</template>

<script setup>
import { useBudgeeStore } from "@/stores/budgeeStore";

const store = useBudgeeStore();

function toggle(catId, checked) {
  store.enabled[catId] = checked;

  if (!checked) {
    delete store.qty[catId];
  } else {
    store.qty[catId] = store.qty[catId] || 1;
  }

  store.save();
}
</script>
