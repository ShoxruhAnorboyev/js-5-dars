// 7-misol
// let son = Number(prompt("Son kiriting: "));

// if (son >= 86 && son <= 100) {
//     console.log("A toifa");
// } else if (son >= 71 && son <= 85) {
//     console.log("B toifa");

// } else if (son >= 56 && son <= 70) {
//     console.log("C toifa");

// } else if (son >= 41 && son <= 55) {
//     console.log("D toifa");

// } else if (son >= 0 && son <= 40) {
//     console.log("F toifa");

// } else {
//     console.log("Siz kiritgan ball 100dan oshib ketgan");

// }

//8-misol
// let kurs = 12500
// let dollar = Number(prompt("Dollar qiymatini kiriting: "))
// let som = kurs * dollar
// console.log("So'mda: " + som + " so'm");
// if (som > 1000000) {
//     console.log("1 mln dan oshib ketgan");
// }

//9-misol
// let tasofifiySon = 5;
// let taxmin = Number(prompt("1 dan 10 gacha son kiriting: "));
// if (taxmin === tasofifiySon) {
//     console.log("siz topdingiz");
// } else {
//     console.log("Siz topolmadingiz");
// }

//10-misol
// let son1 = Number(prompt("Birinchi sonni kiriting: "))
// let son2 = Number(prompt("ikkinchi sonni kiriting: "))
// let amal = prompt("Amalni kiriting: (+,-,*,/): ")
// if (amal === "+") {
//     console.log("Natija " + (son1 + son2));

// } else if (amal === "-") {
//     console.log("Natija " + (son1 - son2));

// }
// else if (amal === "*") {
//     console.log("Natija " + (son1 * son2));

// } else if (amal === "/") {
//     if (son2 === 0) {
//         console.log("Nolga bo'lish mumkin emas!");

//     } else {
//         console.log("Natija " + (son1 / son2));
//     }

// } else {
//     console.log("Amalni tanlamadingiz");

// }


//11-misol
// let t = Number(prompt("Havo haroratini kiriting: "))
// if (t < 0) {
//     console.log("Savuq havo ekan");
// } else if (t > 0 && t <= 25) {
//     console.log("o'rta daraja yaqimli");
// } else {
//     console.log("Havo issiq ekan");
// }

// 14-misol
// let son = Number(prompt("son kiriting: "));
// if (son >= 100 && son <= 999) {
//     let yuzlik = Math.floor(son / 100);
//     let unlik = Math.floor((son % 100) / 10);
//     let birlik = son % 10
//     let teskari = birlik * 100 + unlik * 10 + yuzlik
//     console.log("Teskari son: " + teskari);
// }

//15-misol
// Foydalanuvchidan sonni olish
// let n = Number(prompt("Son kiriting:")); 5
// // Faqat musbat son uchun hisoblaymiz
// if (n > 0) {
//     let sum = 0;
//     // 1 dan n gacha bo‘lgan sonlar yig‘indisi
//     for (let i = 1; i <= n; i++) {
//         sum = sum + i;
//     }

//     console.log("Yig‘indi: " + sum);
// }

//16-misol
// let son = (prompt("Kiriting: "));
// if (son === "admin123") {
//     console.log("Xush kelibsiz");
// } else {
//     console.log("Parol xato kiritildi");
// }
