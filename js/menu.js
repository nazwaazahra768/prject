document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("menu-packages");
  const count = document.getElementById("menu-count");
  if (!container) return;

  function renderPackages(list) {
    container.innerHTML = "";
    count.textContent = `${list.length} paket ditemukan`;
    if (list.length === 0) {
      container.innerHTML = '<div class="empty-state">Paket tidak ditemukan. Coba kata kunci atau kategori lain.</div>';
      return;
    }
    // Looping: setiap object paket dibuat menjadi kartu HTML melalui DOM.
    list.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "package-card";
      card.innerHTML = `
        <div class="package-image"><img src="${item.image}" alt="${item.name}" loading="lazy"><span class="package-tag">${item.category}</span></div>
        <div class="package-content"><h3>${item.name}</h3><p>${item.description}</p>
        <div class="package-bottom"><span class="price">${formatRupiah(item.price)} <small>/ porsi</small></span>
        <a class="mini-link" href="pemesanan.html?paket=${item.id}">Pilih Paket</a></div></div>`;
      container.appendChild(card);
    });
  }

  function applyFilters() {
    const keyword = document.getElementById("search-menu").value.toLowerCase().trim();
    const category = document.getElementById("category-filter").value;
    const sort = document.getElementById("sort-price").value;

    // Selection: filter berdasarkan kategori dan kata kunci.
    let result = cateringPackages.filter(function (item) {
      const matchesText = item.name.toLowerCase().includes(keyword) || item.description.toLowerCase().includes(keyword);
      const matchesCategory = category === "Semua" || item.category === category;
      return matchesText && matchesCategory;
    });

    if (sort === "low") result.sort((a,b) => a.price - b.price);
    else if (sort === "high") result.sort((a,b) => b.price - a.price);
    renderPackages(result);
  }

  // jQuery digunakan untuk fitur pencarian langsung (live search).
  $("#search-menu").on("input", function () {
    applyFilters();
  });

  document.getElementById("category-filter").addEventListener("change", applyFilters);
  document.getElementById("sort-price").addEventListener("change", applyFilters);
  renderPackages(cateringPackages);
});
