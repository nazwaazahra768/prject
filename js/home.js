document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("featured-packages");
  if (!container) return;

  // Looping: forEach menampilkan tiga paket pertama ke halaman beranda.
  const featured = cateringPackages.slice(0, 3);
  container.innerHTML = "";
  featured.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "package-card";
    card.innerHTML = `
      <div class="package-image"><img src="${item.image}" alt="${item.name}" loading="lazy"><span class="package-tag">${item.tag}</span></div>
      <div class="package-content"><h3>${item.name}</h3><p>${item.description}</p>
      <div class="package-bottom"><span class="price">${formatRupiah(item.price)} <small>/ porsi</small></span>
      <a class="mini-link" href="pemesanan.html?paket=${item.id}">Pesan</a></div></div>`;
    container.appendChild(card);
  });
});
