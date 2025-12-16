

// Helper: choose best supplier (quality/price score)
export function pickBestSupplier(products, catId) {
  const list = products.filter(p => p.cat === catId);
  if (!list.length) return null;

  const perStore = {};
  list.forEach(p => {
    if (!perStore[p.store]) perStore[p.store] = [];
    perStore[p.store].push(p);
  });

  function score(store) {
    const items = perStore[store];
    const avgPrice = items.reduce((s, p) => s + p.price, 0) / items.length;
    const avgQuality = items.reduce((s, p) => s + (p.quality || 6), 0) / items.length;
    return avgQuality / avgPrice;
  }

  return Object.keys(perStore).sort((a, b) => score(b) - score(a))[0];
}

// Helper: pick best SKU inside the best supplier
export function pickBestSKU(products, catId) {
  const bestStore = pickBestSupplier(products, catId);
  if (!bestStore) return null;

  const list = products.filter(p => p.cat === catId && p.store === bestStore);
  return list.sort((a, b) => (b.quality / b.price) - (a.quality / a.price))[0];
}

// Apply pool discount
export function totalAfterPool(raw, poolPct) {
  return Math.max(0, raw - Math.round(raw * (poolPct / 100)));
}

// Full algorithm
export function recommendBalanced(store, activeWeights) {
  const weights = activeWeights || {};
  const enabledCats = store.categories
    .filter(c => store.enabled[c.id])
    .map(c => c.id);

  if (!enabledCats.length) {
    alert("Pilih minimal satu kategori.");
    return;
  }

  const budgetTarget = store.budget * (store.targetFill / 100);
  const products = store.products;
 

  const skus = {};

  // pick best SKU for each enabled category
  enabledCats.forEach(cat => {
    skus[cat] = pickBestSKU(products, cat);
    if (skus[cat]) {
      store.qty[cat] = 1;
      store.chosenProduct[cat] = skus[cat].id;
    }
  });

  function currentTotal() {
    let t = 0;
    enabledCats.forEach(cat => {
      const p = skus[cat];
      const q = store.qty[cat] || 0;
      if (p && q > 0) t += p.price * q;
    });
    return t;
  }

  let total = currentTotal();
  let totalAfter = totalAfterPool(total, store.poolPct);

  // Order categories based on quality/price weighting
  const ordered = enabledCats.slice().sort((a, b) => {
    const pa = skus[a], pb = skus[b];
    const sa = (weights[a] || 1) / (pa ? pa.price : 1);
    const sb = (weights[b] || 1) / (pb ? pb.price : 1);
    return sb - sa;
  });

  let i = 0;
  let guard = 0;

  // Increase quantity loop
  while (totalAfter < budgetTarget && guard < 5000) {
    const cat = ordered[i % ordered.length];
    const p = skus[cat];

    if (!p) { i++; guard++; continue; }

    const nextRaw = total + p.price;
    const nextAfter = totalAfterPool(nextRaw, store.poolPct);

    if (nextAfter > budgetTarget) break;

    store.qty[cat] = (store.qty[cat] || 0) + 1;
    total = nextRaw;
    totalAfter = nextAfter;

    i++;
    guard++;
  }

  // Simulate pool discount 0–15%
  store.poolPct = Math.floor(Math.random() * (store.poolMax - store.poolMin + 1)) + store.poolMin;

  // Save results
  store.save();

  alert("Paket berhasil dibuat!");
}
