var tampilan = document.getElementById("tampilan");
var angkaTombol = document.getElementsByClassName("angka");
var operatorTombol = document.getElementsByClassName("operator");
var samaDenganTombol = document.getElementsByClassName("sama-dengan")[0];
var resetTombol = document.getElementsByClassName("reset")[0];

var sementara = "";
var operator = "";
var angka1 = null;
var angka2 = null;
var hasilBaru = false;

// tombol angka
for (var i = 0; i < angkaTombol.length; i++) {
  angkaTombol[i].addEventListener("click", function() {
    if (hasilBaru) {
      tampilan.value = "";
      hasilBaru = false;
    }
    tampilan.value += this.innerText;
  });
}

// tombol operator
for (var j = 0; j < operatorTombol.length; j++) {
  operatorTombol[j].addEventListener("click", function() {
    if (tampilan.value === "") return;
    angka1 = parseFloat(tampilan.value);
    operator = this.innerText;
    tampilan.value += operator; // tetap tampil di layar
    hasilBaru = false;
  });
}

// tombol sama dengan
samaDenganTombol.addEventListener("click", function() {
  var ekspresi = tampilan.value.replace(/x/g, "*");
  try {
    tampilan.value = eval(ekspresi);
    hasilBaru = true;
  } catch (e) {
    tampilan.value = "Error";
  }
});

// tombol reset
resetTombol.addEventListener("click", function() {
  tampilan.value = "";
  angka1 = null;
  angka2 = null;
  operator = "";
  hasilBaru = false;
});