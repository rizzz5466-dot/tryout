/**
 * 
 * 
 * Buatlah dua function dan tampilkan hasilnya
 * 
 */

function hitungLuas(panjang, lebar) {
    return panjang * lebar;
}

function hitungKeliling(panjang, lebar) {
    return 2 * (panjang + lebar);
}

let panjang = 10;
let lebar = 5;

console.log("Luas persegi panjang = " + hitungLuas(panjang, lebar));
console.log("Keliling persegi panjang = " + hitungKeliling(panjang, lebar));
