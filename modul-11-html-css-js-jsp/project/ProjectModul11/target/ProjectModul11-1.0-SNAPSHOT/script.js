// 1. Tipe data dan variabel
var kosong;
var panggilan = "Rio";
console.log("Nilai kosong:", kosong);
console.log("Panggilan:", panggilan);
panggilan = 29;
console.log("Panggilan diubah jadi angka:", panggilan);

var nihil = null;
var hariIni = new Date();
var pola = /data/;
console.log("Null:", nihil);
console.log("Tanggal:", hariIni.toString());
console.log("RegExp:", pola);

// 2. Array
var koleksi = ["dahlia", 7, false];
console.log("Isi array:", koleksi.join(", "));
var tabelAngka = [[3, 4], ["tiga", "empat"]];
console.log("Array dua dimensi:", tabelAngka.join(" | "));
console.log("koleksi[0]:", koleksi[0]);
console.log("tabelAngka[1][1]:", tabelAngka[1][1]);
console.log("koleksi[8]:", koleksi[8]);
koleksi.push("mawar");
console.log("Setelah push:", koleksi.join(", "));
koleksi.pop();
console.log("Setelah pop:", koleksi.join(", "));
console.log("Panjang array:", koleksi.length);

// 3. Percabangan dan perulangan
var jenjang = "S2";
var gelar;
if (jenjang === "S1") {
    gelar = "Sarjana";
} else if (jenjang === "S2") {
    gelar = "Magister";
} else if (jenjang === "S3") {
    gelar = "Doktor";
} else {
    gelar = "Tidak diketahui";
}
console.log("Gelar:", gelar);

var x = 2;
while (x <= 8) {
    console.log("While, angka genap:", x);
    x += 2;
}

var hitung = 3;
do {
    console.log("Do While, hitung mundur:", hitung);
    hitung--;
} while (hitung > 0);

for (var i = 1; i <= 4; i++) {
    console.log("For, latihan ke-" + i);
}

var mahasiswa = {
    nama: "I Kadek Rio Adi Pranata Kusuma",
    nim: "103132400029",
    jurusan: "Sains Data",
    universitas: "Telkom University"
};
for (var kunci in mahasiswa) {
    console.log(kunci + ":", mahasiswa[kunci]);
}

// 4. Objek
var objekKosong = {};
var motor = { "warna-badan": "hitam", "nomor-polisi": "DK2900RA" };
console.log("Motor:", JSON.stringify(motor));
var jadwal = { gerbang: 5, telah_berangkat: false, asal: "Tabanan", tujuan: "Denpasar" };
console.log("Jadwal:", JSON.stringify(jadwal));
var jadwalDetail = {
    gerbang: 5,
    asal: { kode_kota: "TBN", nama_kota: "Tabanan", waktu: "08:00" },
    tujuan: { kode_kota: "DPS", nama_kota: "Denpasar", waktu: "09:00" }
};
console.log("Jadwal detail:", JSON.stringify(jadwalDetail));

// 5. Akses nilai properti
console.log("Warna motor:", motor["warna-badan"]);
console.log("Gerbang:", jadwal.gerbang);
console.log("Nomor kursi:", jadwal.nomor_kursi);
motor["warna-badan"] = "hijau";
motor["jumlah-roda"] = 2;
motor.bahan_bakar = "Bensin";
console.log("Motor diperbarui:", JSON.stringify(motor));

// 6. Prototype
var tanaman = { jenis: "Bunga", warna: "Merah muda" };
var dahlia = Object.create(tanaman);
console.log("Jenis dahlia:", dahlia.jenis);
console.log("Warna dahlia:", dahlia.warna);

// 7. Function
function kali(a, b) {
    return a * b;
}
console.log("Hasil kali:", kali(6, 4));

var kurang = function (a, b) {
    return a - b;
};
console.log("Hasil kurang:", kurang(20, 8));

// 8. Pemanggilan function
var simpan = kali(3, 3);
console.log("Nilai simpan:", simpan);
console.log("Simpan dikurangi 4:", kurang(simpan, 4));
console.log("Function bertingkat:", kurang(kali(5, 5), 10));

var tambahBonus = function (nilai) {
    return nilai + 5;
};
console.log("Bonus untuk 70:", tambahBonus(70));
console.log("Bonus untuk 85:", tambahBonus(85));