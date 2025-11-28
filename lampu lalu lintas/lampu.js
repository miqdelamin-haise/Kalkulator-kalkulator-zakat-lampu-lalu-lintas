const LampuMerah = document.getElementById("lampu-merah");
const LampuKuning = document.getElementById("lampu-kuning");
const LampuHijau = document.getElementById("lampu-hijau");
const TombolMulai = document.getElementById("mulai");
const TombolBerhenti = document.getElementById("berhenti");
const btnMerah = document.getElementById("btn-merah");
const btnKuning = document.getElementById("btn-kuning");
const btnHijau = document.getElementById("btn-hijau");
const textStatus = document.getElementById("status");

function jalanOtomatis(){
    const warna = urutan [indexLampu]
    console.log(warna)
    nyalakanLampu(warna);
    indexLampu++;
    if (indexLampu >= urutan.length){
        indexLampu = 0;
    }
}

TombolMulai.addEventListener("click",function () {
    clearInterval(intervalOtomatis);//bersihkan interval sebelumnya
    indexLampu = 0;
    jalanOtomatis();//jalan otomatis

    intervalOtomatis = setInterval(jalanOtomatis,1000);//ganti setiap 2 detik
});

TombolBerhenti.addEventListener("click",function (){
    clearInterval(intervalOtomatis);
    matikanSemua();
    textStatus.textContent = "Status: Mati";
});

let intervalOtomatis;
let indexLampu = 0;
const urutan = ["merah", "kuning", "hijau"];

function matikanSemua(){
    LampuMerah.classList.remove("nyala");
    LampuKuning.classList.remove("nyala");
    LampuHijau.classList.remove("nyala");
}

function nyalakanLampu(warna){
    matikanSemua();

    switch (warna) {
        case "merah":
            LampuMerah.classList.add("nyala");
            textStatus.textContent = "Status: Merah - BERHENTI";
        break;
        case "kuning":
            LampuKuning.classList.add("nyala");
            textStatus.textContent = "Status: Kuning - HATI-HATI";
        break;
        case "hijau":
            LampuHijau.classList.add("nyala");
            textStatus.textContent = "Status: Hijau - JALAN";
        break;
    }
}
TombolBerhenti.addEventListener("click", function () {
    matikanSemua();
    textStatus.textContent = "Status: Mati";
});
btnMerah.addEventListener("click", function() {
    nyalakanLampu("merah");
});
btnKuning.addEventListener("click", function() {
    nyalakanLampu("kuning");
});
btnHijau.addEventListener("click", function() {
    nyalakanLampu("hijau");
});