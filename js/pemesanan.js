document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("order-form");
  if (!form) return;

  const packageSelect = document.getElementById("package-select");
  const portionInput = document.getElementById("portion-count");
  const dateInput = document.getElementById("delivery-date");
  const params = new URLSearchParams(window.location.search);
  const selectedId = Number(params.get("paket"));

  // Looping mengisi pilihan paket ke elemen select.
  cateringPackages.forEach(function (item) {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.name} - ${formatRupiah(item.price)}/porsi`;
    packageSelect.appendChild(option);
  });
  if (cateringPackages.some(item => item.id === selectedId)) packageSelect.value = String(selectedId);

  // Tanggal minimal adalah hari ini.
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = localToday;

  function findSelectedPackage() {
    return cateringPackages.find(item => item.id === Number(packageSelect.value));
  }

  function updateSummary() {
    const selected = findSelectedPackage();
    const portions = Math.max(0, Number(portionInput.value) || 0);
    const price = selected ? selected.price : 0;
    document.getElementById("summary-package").textContent = selected ? selected.name : "Belum dipilih";
    document.getElementById("summary-price").textContent = formatRupiah(price);
    document.getElementById("summary-portions").textContent = portions;
    document.getElementById("summary-total").textContent = formatRupiah(price * portions);
    document.getElementById("package-hint").textContent = selected ? `Harga ${formatRupiah(price)} per porsi.` : "Harga akan menyesuaikan paket yang dipilih.";
  }

  packageSelect.addEventListener("change", updateSummary);
  portionInput.addEventListener("input", updateSummary);
  updateSummary();

  function setError(id, message) {
    document.getElementById(id).textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    ["name-error","phone-error","email-error","address-error","portion-error","date-error"].forEach(id => setError(id,""));

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const portions = Number(portionInput.value);
    const date = dateInput.value;
    const time = document.getElementById("delivery-time").value;
    const selected = findSelectedPackage();
    let valid = true;

    // Validasi form dengan selection if/else.
    if (name.length < 3) { setError("name-error","Nama minimal 3 karakter."); valid = false; }
    if (!/^08[0-9]{8,11}$/.test(phone)) { setError("phone-error","Nomor WhatsApp harus diawali 08 dan berisi 10–13 digit."); valid = false; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email-error","Format email tidak valid."); valid = false; }
    if (address.length < 8) { setError("address-error","Alamat harus diisi dengan lengkap."); valid = false; }
    if (!Number.isInteger(portions) || portions < 1 || portions > 500) { setError("portion-error","Jumlah porsi harus 1 sampai 500."); valid = false; }
    if (!date || date < localToday) { setError("date-error","Pilih tanggal hari ini atau setelahnya."); valid = false; }
    if (!selected) { showToast("Silakan pilih paket katering."); valid = false; }
    if (!time) { showToast("Silakan pilih waktu pengiriman."); valid = false; }

    if (!valid) return;

    // Object: satu pesanan direpresentasikan sebagai object.
    const order = {
      id: "CK" + Date.now(),
      customer: {name:name, phone:phone, email:email, address:address},
      package: {id:selected.id, name:selected.name, price:selected.price},
      portions: portions,
      deliveryDate: date,
      deliveryTime: time,
      note: document.getElementById("order-note").value.trim(),
      total: selected.price * portions,
      status: "Menunggu konfirmasi",
      createdAt: new Date().toISOString()
    };

    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
    showToast("Pesanan berhasil disimpan!");
    window.location.href = "riwayat.html";
  });
});
