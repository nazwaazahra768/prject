document.addEventListener("DOMContentLoaded", function () {
  const list = document.getElementById("history-list");
  const total = document.getElementById("history-total");
  const clearButton = document.getElementById("clear-history");

  function renderHistory() {
    const orders = getOrders();
    total.textContent = `${orders.length} pesanan`;
    list.innerHTML = "";

    if (orders.length === 0) {
      list.innerHTML = '<div class="empty-state"><h3>Belum ada pesanan</h3><p>Pesanan yang Anda buat akan muncul di halaman ini.</p><br><a class="btn btn-primary" href="menu.html">Lihat Paket Katering</a></div>';
      return;
    }

    // Looping menampilkan setiap data pesanan yang tersimpan.
    orders.forEach(function (order) {
      const card = document.createElement("article");
      card.className = "history-card";
      const date = new Date(order.deliveryDate + "T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
      card.innerHTML = `
        <div><span class="status-pill">${order.status}</span><h3>${order.package.name}</h3>
        <p class="muted small-text">Kode: ${order.id}</p>
        <div class="history-meta"><span>👤 ${order.customer.name}</span><span>🍱 ${order.portions} porsi</span><span>📅 ${date}</span><span>🕒 ${order.deliveryTime}</span></div>
        <p class="muted small-text" style="margin-top:8px">Alamat: ${order.customer.address}</p>
        ${order.note ? `<p class="muted small-text">Catatan: ${order.note}</p>` : ""}</div>
        <div><div class="history-price">${formatRupiah(order.total)}</div><div class="history-actions"><button class="delete-one" data-id="${order.id}" type="button">Hapus pesanan</button></div></div>`;
      list.appendChild(card);
    });
  }

  list.addEventListener("click", function (event) {
    const button = event.target.closest(".delete-one");
    if (!button) return;
    const confirmed = window.confirm("Hapus pesanan ini?");
    if (!confirmed) return;
    const remaining = getOrders().filter(order => order.id !== button.dataset.id);
    saveOrders(remaining);
    renderHistory();
    showToast("Pesanan dihapus.");
  });

  clearButton.addEventListener("click", function () {
    const orders = getOrders();
    if (orders.length === 0) { showToast("Belum ada riwayat untuk dihapus."); return; }
    if (window.confirm("Yakin ingin menghapus seluruh riwayat pesanan?")) {
      saveOrders([]);
      renderHistory();
      showToast("Seluruh riwayat berhasil dihapus.");
    }
  });

  renderHistory();
});
