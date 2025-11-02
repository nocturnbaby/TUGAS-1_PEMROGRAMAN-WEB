function login() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (email === "user@example.com" && password === "12345") {
    alert("Anda Berhasil Login!");
    window.location.href = "dashboard.html"; // arahkan ke dashboard
  } else {
    alert("Email/Password yang anda masukkan salah");
  }
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

window.onclick = function(event) {
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
};

function greetingByTime() {
  const greetingEl = document.getElementById("greeting");
  if (!greetingEl) return;

  const now = new Date();
  const hour = now.getHours();
  let greetingText = "";

  if (hour >= 5 && hour < 12) {
    greetingText = "Selamat Pagi! Have a nice day 🌞";
  } else if (hour >= 12 && hour < 17) {
    greetingText = "Selamat Siang! Have a nice day ☀️";
  } else if (hour >= 17 && hour < 20) {
    greetingText = "Selamat Sore! Have a nice rest 🌇";
  } else {
    greetingText = "Selamat Malam! Have a nice sleep 🌙";
  }

  const waktu = now.toLocaleTimeString("id-ID", { hour12: false });
  greetingEl.textContent = ${greetingText} - ${waktu};
}
setInterval(greetingByTime, 1000);

const dataDO = [
  { no: "DO001", nama: "Erika Santoso", status: "Dikemas", ekspedisi: "JNE", tanggal: "2025-10-29", jenis: "Paket A", total: "Rp 350.000" },
  { no: "DO002", nama: "Michael Laurensio", status: "Dalam Pengiriman", ekspedisi: "Lion Air", tanggal: "2025-10-27", jenis: "Paket C", total: "Rp 625.000" },
  { no: "DO003", nama: "Cindy Bima", status: "Terkirim", ekspedisi: "POS Indonesia", tanggal: "2025-10-25", jenis: "Paket B", total: "Rp 550.000" }
];

const dataBahanAjar = [
  { kode: "MSIM4310", nama: "Analisis dan Visualisasi Data", stok: 20 },
  { kode: "PWKL4209", nama: "Sistem Informasi Perencanaan", stok: 15 },
  { kode: "MSIM4308", nama: "Administrasi Server", stok: 10 },
  { kode: "MSIM4304", nama: "Dasar Infrastruktur Teknologi Informasi", stok: 25 }
];

function cariDO() {
  const input = document.getElementById("inputDO");
  const hasilDiv = document.getElementById("hasilDO");
  if (!input || !hasilDiv) return;

  const hasil = dataDO.find(item => item.no === input.value.trim().toUpperCase());

  if (hasil) {
    hasilDiv.innerHTML = 
      <h3>Detail Pengiriman</h3>
      <p><strong>Nama Mahasiswa:</strong> ${hasil.nama}</p>
      <p><strong>Status:</strong> ${hasil.status}</p>
      <p><strong>Ekspedisi:</strong> ${hasil.ekspedisi}</p>
      <p><strong>Tanggal Kirim:</strong> ${hasil.tanggal}</p>
      <p><strong>Jenis Paket:</strong> ${hasil.jenis}</p>
      <p><strong>Total Pembayaran:</strong> ${hasil.total}</p>
    ;
  } else {
    hasilDiv.innerHTML = <p style="color:red;">Nomor DO Tidak Ditemukan</p>;
  }
}

function tampilkanStok() {
  const tableBody = document.getElementById("tableStok");
  if (!tableBody) return;

  tableBody.innerHTML = "";
  dataBahanAjar.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = 
      <td>${item.kode}</td>
      <td>${item.nama}</td>
      <td>${item.stok}</td>
    ;
    tableBody.appendChild(row);
  });
}

function tambahStok() {
  const kode = document.getElementById("kodeBaru").value.trim();
  const nama = document.getElementById("namaBaru").value.trim();
  const stok = parseInt(document.getElementById("stokBaru").value);

  if (!kode  !nama  isNaN(stok)) {
    alert("Lengkapi semua data terlebih dahulu!");
    return;
  }

  dataBahanAjar.push({ kode, nama, stok });
  tampilkanStok();

  document.getElementById("kodeBaru").value = "";
  document.getElementById("namaBaru").value = "";
  document.getElementById("stokBaru").value = "";
}