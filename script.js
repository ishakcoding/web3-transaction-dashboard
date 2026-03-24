// 1. DATA AWAL (ANTRIAN)
let daftarTransaksi = [
    { nama: "Budi", saldo: 5000, belanja: 4000 },
    { nama: "Ani", saldo: 2000, belanja: 3000 },
    { nama: "Dono", saldo: 10000, belanja: 6000 },
    { nama: "DewaCoding", saldo: 999999, belanja: 8000 }
];

const gasFee = 500;

// 2. AMBIL ELEMEN DARI HTML
const container = document.getElementById('container-transaksi');
const tombolProses = document.getElementById('btn-proses');
const tombolTambah = document.getElementById('btn-tambah');

// 3. LOGIKA TOMBOL TAMBAH (KUNING)
tombolTambah.addEventListener('click', function() {
    const nama = document.getElementById('input-nama').value;
    const saldo = parseInt(document.getElementById('input-saldo').value);
    const belanja = parseInt(document.getElementById('input-belanja').value);

    if (nama && !isNaN(saldo) && !isNaN(belanja)) {
        // Masukkan ke daftar antrian
        daftarTransaksi.push({ nama: nama, saldo: saldo, belanja: belanja });
        
        // Munculkan pesan sukses
        alert("Sistem: User " + nama + " masuk antrian!");
        
        // Kosongkan kotak input biar rapi
        document.getElementById('input-nama').value = "";
        document.getElementById('input-saldo').value = "";
        document.getElementById('input-belanja').value = "";
    } else {
        alert("Ups! Mohon isi semua data dengan angka yang benar.");
    }
});

// 4. LOGIKA TOMBOL PROSES (HIJAU)
tombolProses.addEventListener('click', function() {
    container.innerHTML = ""; // Bersihkan layar dulu

    daftarTransaksi.forEach((user) => {
        let biayaGas = (user.belanja > 5000) ? 0 : gasFee;
        let totalBiaya = user.belanja + biayaGas;
        let sukses = user.saldo >= totalBiaya;
        
        let tipe = "";
        if (user.belanja > 5000) { tipe = "vip"; }
        else if (!sukses) { tipe = "gagal"; }

        const card = document.createElement('div');
        card.className = `card ${tipe}`;
        card.innerHTML = `
            <h3>User: ${user.nama} ${user.belanja > 5000 ? "⭐ VIP" : ""}</h3>
            <p>Total Bayar: ${totalBiaya} (Gas: ${biayaGas})</p>
            <p>Status: <strong>${sukses ? "BERHASIL ✅" : "SALDO KURANG ❌"}</strong></p>
        `;
        container.appendChild(card);
    });

    tombolProses.innerText = "PROSES SELESAI!";
});

const tombolReset = document.getElementById('btn-reset');

tombolReset.addEventListener('click', function() {
    // 1. Konfirmasi dulu biar nggak nggak sengaja terhapus
    if (confirm("Apakah kamu yakin ingin menghapus semua antrian transaksi?")) {
        
        // 2. Kosongkan Array (Data di Memori)
        daftarTransaksi = []; 
        
        // 3. Bersihkan tampilan di Layar
        container.innerHTML = "";
        
        // 4. Kembalikan teks tombol proses ke awal
        tombolProses.innerText = "PROSES SEMUA TRANSAKSI";
        tombolProses.style.background = "#4caf50";

        alert("Sistem: Memori Blockchain telah dibersihkan!");
    }
});