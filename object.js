const karakter={
    nama:"Hanif Fadhlur Rohman",
    kelas : "X RPL 1",
    hobi : "Ngoding Dan Basket"
};
karakter.kelas="Kelas Barumu"; // Merubah Nilai Properti Kelas
karakter.citaCita="Progammer"; // Menambahkan Properti
//Output Dari Karakter (Semuanya)
console.log(karakter);
//Output Dari Karakter (Per Properti)
console.log(karakter.nama);
console.log(karakter.kelas);
console.log(karakter['hobi']);
//Ouput Menggunakan Dot.notation
console.log(karakter.nama);
console.log(karakter.kelas);
console.log(karakter.hobi);
//Ouput Menggunakan Bracket Notation
console.log(karakter['nama']);
console.log(karakter['kelas']);
console.log(karakter['hobi']);
