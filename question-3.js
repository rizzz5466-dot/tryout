/**
 * 
 * Buatlah sebuah logika untuk menampilkan jam buka toko secara otomatis
 * 
 * Jika nilai kurang dari 70 maka score adalah D
 * Jika nilai 70-80 maka score adalah C
 * Jika nilai 81-90 maka score adalah B
 * Jika nilai 91-100 maka score adalah A
 * 
 * 
 */

const nilai = 80

function nilaiGrade(nilai) {
    if (nilai < 70) {
        return "D";
    }
    else if (nilai >= 70 && nilai <=80) {
        return "C";
    }
    else if (nilai >= 81 && nilai <=90) {
        return "B";
    }
    else if (nilai >= 91 && nilai <= 100) {
        return "A";
    }
    else {
        return "nilai tidak valid";
    }
}

const grade = nilaiGrade(nilai);
console.log(`Nilai ${nilai} mendapat grade: ${grade}`);