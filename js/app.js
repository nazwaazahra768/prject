// Fungsi umum yang dipakai di beberapa halaman.
function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(amount || 0);
}

function getOrders() {
  // Selection: memeriksa apakah data tersedia di LocalStorage.
  const saved = localStorage.getItem("cateringku_orders");
  return saved ? JSON.parse(saved) : [];
}

function saveOrders(orders) {
  localStorage.setItem("cateringku_orders", JSON.stringify(orders));
}

function showToast(message) {
  const oldToast = document.querySelector(".toast");
  if (oldToast) oldToast.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2800);
}

document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
});
