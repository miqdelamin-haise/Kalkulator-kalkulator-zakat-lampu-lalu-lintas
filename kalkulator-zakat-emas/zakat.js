
var inputGram = document.getElementById('emas-gram');
var tombol = document.getElementById('hitung');
var hasil = document.getElementById('hasil');
var historyList = document.getElementById('history');

var hargaEmasRupiah = 2500000;

function muatHistory() {
    var historyData = localStorage.getItem('zakatHistory');
    if (historyData) {
        var historyArray = JSON.parse(historyData);
        historyList.innerHTML = '';

       for (var i = 0; i < historyArray.length; i++) {
            var li = document.createElement('li');
            li.textContent = historyArray[i];
            historyList.appendChild(li);
        };
    }
}

function simpanHistory(text) {
    var historyData = localStorage.getItem('zakatHistory');
    
    var historyArray = historyData ? JSON.parse(historyData) : [];

    historyArray.unshift(text);
    if (historyArray.length > 10) {
        historyArray = historyArray.slice(0, 10);
   
 }
    localStorage.setItem('zakatHistory', JSON.stringify(historyArray));
    muatHistory();
}

tombol.addEventListener('click', function () {
    var emas = parseFloat(inputGram.value);
    var nisab = 85;

    if (isNaN(emas) || emas < 0) {
        hasil.textContent = 'Error: Masuin jumlah emas yang valid';
        return;
    }

    if (emas < nisab) {
        var pesan = 'Belom wajib zakat';
        hasil.textContent = pesan;
        simpanHistory(pesan);
    } else {
        var zakat = emas * 0.025;
        var rupiah = zakat * hargaEmasRupiah;
         hasil.textContent =
      "Wajib zakat " + zakat + " gram (sekitar Rp " + rupiah + ")";

    simpanHistory(
      "Emas " + emas + " gram = Zakat " + zakat + " gr (Rp " + rupiah + ")"
    );
    }

    inputGram.value = '';
});

muatHistory();