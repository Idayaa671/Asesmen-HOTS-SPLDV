let essayQuestionsStart = 15; // setelah 15 PG
let essayScore = 0;
let currentEssay = 0;
let answersEssay = [];
let detailPenilaian = [];
let currentQuestion = 0;
let score = 0;
let nama = "";
let kelas = "";


/* BANK SOAL */
const questions = [

/* ================= C4 ANALISIS ================= */

{
question:
"Di kantin sekolah, 2 roti dan 3 susu seharga Rp21.000, sedangkan 1 roti dan 2 susu seharga Rp13.000. Manakah model SPLDV yang paling tepat?",

options: [
"2x - 3y = 21000 dan x + y = 13000",
"2x + 3y = 21000 dan x + 2y = 13000",
"x + y = 21000 dan 2x + y = 13000",
"3x + 2y = 21000 dan x + 2y = 13000"
],

answer: 1,

explanation:
"Misalkan x = harga roti dan y = harga susu, maka model SPLDV yang sesuai adalah 2x + 3y = 21000 dan x + 2y = 13000."
},

{
question:
"Sebuah toko memberikan data bahwa 3 buku dan 2 pensil berharga Rp19.000. Seorang siswa menuliskan model 3x - 2y = 19000. Analisis yang tepat terhadap model tersebut adalah...",

options: [
"Model benar karena menggunakan dua variabel",
"Model salah karena tanda operasi tidak sesuai konteks",
"Model benar jika x = pensil",
"Model tidak perlu menggunakan variabel"
],

answer: 1,

explanation:
"Dalam konteks pembelian, operasi yang tepat adalah penjumlahan, bukan pengurangan."
},

{
question:
"Seorang siswa menyelesaikan SPLDV dan memperoleh x = 4000 serta y = 3000. Apa arti solusi tersebut dalam konteks soal harga barang?",

options: [
"x dan y adalah jumlah barang",
"x dan y adalah kode soal",
"x dan y adalah harga masing-masing barang",
"x dan y tidak memiliki arti"
],

answer: 2,

explanation:
"Nilai variabel menunjukkan harga masing-masing barang."
},

{
question:
"Pada penyelesaian SPLDV, seorang siswa langsung menggambar grafik tanpa membuat model matematika terlebih dahulu. Analisis yang tepat adalah...",

options: [
"Model matematika tetap diperlukan sebelum grafik",
"Langkah tersebut tepat",
"Grafik tidak boleh digunakan dalam SPLDV",
"Langkah tersebut pasti benar"
],

answer: 0,

explanation:
"Model matematika diperlukan agar grafik dapat dibuat dengan benar."
},

{
question:
"Dalam suatu soal SPLDV, diketahui hasil akhirnya x = -2000. Berdasarkan konteks harga barang, analisis yang paling tepat adalah...",

options: [
"Hasil pasti benar",
"Harga negatif tidak realistis sehingga kemungkinan ada kesalahan",
"Negatif tidak mempengaruhi jawaban",
"Semua jawaban SPLDV boleh negatif"
],

answer: 1,

explanation:
"Harga barang tidak mungkin negatif sehingga perlu evaluasi ulang."
},

/* ================= C5 EVALUASI ================= */

{
question:
"Seorang siswa menggunakan metode substitusi pada SPLDV yang memiliki koefisien besar dan sulit disederhanakan. Evaluasi terbaik terhadap strategi tersebut adalah...",

options: [
"Strategi sudah paling efisien",
"Substitusi selalu salah",
"Semua metode tidak dapat digunakan",
"Eliminasi mungkin lebih efektif digunakan",
],

answer: 3,

explanation:
"Metode eliminasi lebih efektif jika koefisien mudah disamakan."
},

{
question:
"Dua siswa menyelesaikan SPLDV dengan metode berbeda tetapi hasil akhirnya sama. Kesimpulan yang paling tepat adalah...",

options: [
"Salah satu metode pasti salah",
"Hasil bisa benar meskipun metode berbeda",
"Metode harus selalu sama",
"SPLDV hanya boleh memakai satu metode"
],

answer: 1,

explanation:
"SPLDV dapat diselesaikan dengan berbagai metode selama hasilnya benar."
},

{
question:
"Seorang siswa mendapatkan hasil x = 5000 dan y = -1000 dalam soal harga makanan. Evaluasi yang paling tepat adalah...",

options: [
"Jawaban benar sepenuhnya",
"Hasil negatif tidak masalah",
"Perlu memeriksa kembali model atau perhitungan",
"Jawaban langsung diterima"
],

answer: 2,

explanation:
"Harga makanan tidak mungkin negatif sehingga perlu dicek kembali."
},

{
question:
"Dalam soal SPLDV, koefisien kedua variabel sudah sama. Metode yang paling efisien digunakan adalah...",

options: [
"Eliminasi",
"Grafik",
"Substitusi panjang",
"Menebak"
],

answer: 0,

explanation:
"Eliminasi paling cepat jika koefisien sudah sama."
},

{
question:
"Seorang siswa menyimpulkan jawaban SPLDV tanpa mengecek kembali ke persamaan awal. Evaluasi yang tepat adalah...",

options: [
"Langkah tersebut sudah cukup",
"Pengecekan kembali penting untuk memastikan solusi benar",
"Pengecekan hanya membuang waktu",
"SPLDV tidak perlu verifikasi"
],

answer: 1,

explanation:
"Verifikasi diperlukan agar solusi sesuai dengan persamaan awal."
},

/* ================= C6 KREASI ================= */

{
question:
"Situasi berikut yang PALING tepat dibuat menjadi model SPLDV adalah...",

options: [
"Warna favorit siswa",
"Jumlah halaman satu buku",
"Tinggi satu orang",
"Perbandingan dua harga barang dalam transaksi"
],

answer: 3,

explanation:
"SPLDV digunakan untuk dua variabel yang saling berhubungan."
},

{
question:
"Seorang siswa ingin membuat soal SPLDV tentang kantin sekolah. Data yang paling sesuai digunakan adalah...",

options: [
"Harga dua jenis makanan dan total pembelian",
"Nama siswa di kelas",
"Warna meja kantin",
"Jumlah pohon di sekolah"
],

answer: 0,

explanation:
"SPLDV membutuhkan dua variabel dan hubungan matematis."
},

{
question:
"Untuk membuat model SPLDV dari masalah sehari-hari, langkah pertama yang paling penting adalah...",

options: [
"Menggambar grafik",
"Menghafal rumus",
"Menentukan variabel",
"Menjumlah semua angka"
],

answer: 2,

explanation:
"Variabel diperlukan sebelum membentuk persamaan."
},

{
question:
"Sebuah kelompok membuat model SPLDV dari masalah parkir motor dan mobil. Agar model benar, mereka harus memastikan bahwa...",

options: [
"Semua angka harus sama",
"Setiap variabel mewakili objek berbeda",
"Hasil selalu negatif",
"Variabel tidak diperlukan"
],

answer: 1,

explanation:
"Variabel harus jelas mewakili objek berbeda."
},

{
question:
"Dalam membuat soal cerita SPLDV, informasi yang paling penting untuk disediakan adalah...",

options: [
"Dua hubungan matematika yang berbeda",
"Warna objek pada soal",
"Nama panjang tokoh",
"Gambar dekorasi"
],

answer: 0,

explanation:
"SPLDV membutuhkan dua persamaan yang saling berhubungan."
}

];

const essayQuestions = [

/* ================= C4 - ANALISIS DATA ================= */
{
essay: true,
level: "C4",
question:
"Di koperasi sekolah, 2 buku tulis dan 3 pensil seharga Rp19.000. Sementara itu, 4 buku tulis dan 1 pensil seharga Rp23.000. Analisislah bagaimana membentuk model SPLDV dari informasi tersebut dan tentukan harga satu buku tulis dan satu pensil secara runtut.",

answerGuide:
"Misalkan x = harga buku tulis dan y = harga pensil. Model SPLDV: 2x + 3y = 19000 dan 4x + y = 23000. Diselesaikan dengan eliminasi/substitusi sehingga diperoleh harga masing-masing barang.",

rubric: {
4: "Model SPLDV tepat, langkah penyelesaian lengkap, dan analisis runtut",
3: "Model benar tetapi langkah kurang lengkap",
2: "Ada pemahaman konsep tetapi masih ada kesalahan",
1: "Jawaban belum menunjukkan analisis SPLDV",
0: "Tidak menjawab atau tidak relevan"
}
},

/* ================= C4 - ANALISIS KONSEP ================= */
{
essay: true,
level: "C4",
question:
"Sebuah kantin menjual paket makanan. Paket A terdiri dari 1 nasi goreng dan 2 es teh seharga Rp20.000, sedangkan Paket B terdiri dari 2 nasi goreng dan 1 es teh seharga Rp25.000. Analisislah mengapa situasi tersebut dapat diselesaikan menggunakan SPLDV dan jelaskan langkah penyelesaiannya.",

answerGuide:
"Karena terdapat dua variabel dan dua persamaan. Misalkan x = harga nasi goreng dan y = harga es teh. Bentuk model SPLDV lalu selesaikan dengan metode eliminasi atau substitusi.",

rubric: {
4: "Analisis konsep tepat dan langkah penyelesaian jelas",
3: "Konsep benar tetapi penjelasan kurang lengkap",
2: "Sebagian konsep benar namun kurang runtut",
1: "Jawaban kurang sesuai konsep SPLDV",
0: "Tidak menjawab"
}
},

/* ================= C5 - EVALUASI HASIL ================= */
{
essay: true,
level: "C5",
question:
"Seorang siswa menyelesaikan SPLDV dan memperoleh hasil harga pensil = Rp-1.000 dan harga buku = Rp5.000. Evaluasilah apakah hasil tersebut masuk akal dalam kehidupan sehari-hari. Jelaskan kemungkinan kesalahan yang dilakukan siswa.",

answerGuide:
"Harga barang tidak mungkin negatif sehingga hasil tidak realistis. Kemungkinan terjadi kesalahan dalam membuat model, proses eliminasi, substitusi, atau perhitungan operasi hitung.",

rubric: {
4: "Evaluasi logis, alasan kuat, dan mampu menemukan kemungkinan kesalahan",
3: "Evaluasi benar tetapi alasan kurang lengkap",
2: "Ada usaha mengevaluasi namun kurang tepat",
1: "Jawaban tidak sesuai konteks",
0: "Tidak menjawab"
}
},

/* ================= C5 - MEMBANDINGKAN METODE ================= */
{
essay: true,
level: "C5",
question:
"Bandingkan metode eliminasi dan substitusi dalam menyelesaikan SPLDV. Menurutmu, metode mana yang lebih efektif digunakan untuk persamaan berikut?\n\n2x + y = 15\n2x - y = 5\n\nJelaskan alasanmu.",

answerGuide:
"Metode eliminasi lebih efektif karena koefisien variabel y langsung berlawanan sehingga mudah dieliminasi. Eliminasi menghasilkan 4x = 20 sehingga x = 5 lalu diperoleh y = 5.",

rubric: {
4: "Perbandingan metode jelas, alasan logis, dan contoh benar",
3: "Perbandingan benar tetapi alasan kurang kuat",
2: "Jawaban masih umum dan kurang tepat",
1: "Tidak memahami perbedaan metode",
0: "Tidak menjawab"
}
},

/* ================= C6 - KREASI KONTEKSTUAL ================= */
{
essay: true,
level: "C6",
question:
"Buatlah sebuah soal cerita kontekstual tentang kegiatan di sekolah atau kehidupan sehari-hari yang dapat diselesaikan menggunakan SPLDV. Tuliskan:\n1. Soal cerita\n2. Variabel\n3. Model SPLDV\n4. Langkah penyelesaian\n5. Kesimpulan hasil",

answerGuide:
"Siswa membuat soal sendiri yang memuat dua variabel dan dua persamaan, kemudian menyelesaikannya secara runtut menggunakan metode SPLDV.",

rubric: {
4: "Soal kreatif, kontekstual, model tepat, dan penyelesaian lengkap",
3: "Soal baik tetapi ada sedikit kesalahan model/penyelesaian",
2: "Soal kurang lengkap atau kurang kontekstual",
1: "Belum menunjukkan pemahaman SPLDV",
0: "Tidak menjawab"
}
}

];


/* MULAI QUIZ */
function mulaiQuiz(){

nama = document.getElementById("nama").value;
kelas = document.getElementById("kelas").value;

if(nama === "" || kelas === ""){
alert("Masukkan nama dan kelas terlebih dahulu!");
return;
}

document.getElementById("start-screen").classList.add("hidden");
document.getElementById("quiz-screen").classList.remove("hidden");

showQuestion();

}

/* TAMPILKAN SOAL */
function showQuestion(){

let q = questions[currentQuestion];

document.getElementById("nomor").innerHTML =
"Soal " + (currentQuestion + 1) + " / " + questions.length;

document.getElementById("question").innerHTML = q.question;

let optionsHTML = "";

q.options.forEach((option, index)=>{

optionsHTML += `
<button class="option-btn" onclick="checkAnswer(${index})">
${option}
</button>
`;

});

document.getElementById("options").innerHTML = optionsHTML;

document.getElementById("feedback").classList.add("hidden");
document.getElementById("nextBtn").classList.add("hidden");

/* Progress */
let progress =
((currentQuestion) / questions.length) * 100;

document.getElementById("progress").style.width =
progress + "%";

startTimerPG();
}

/* CEK JAWABAN */
function checkAnswer(selected){

clearInterval(timer);
let q = questions[currentQuestion];

let feedback = document.getElementById("feedback");

if(selected === q.answer){

score++;

document.getElementById("score").innerHTML =
"Skor: " + score;

feedback.innerHTML =
`<h3>✅ Jawaban Benar</h3>
<p>${q.explanation}</p>`;

}else{

feedback.innerHTML =
`<h3>❌ Jawaban Kurang Tepat</h3>
<p>${q.explanation}</p>`;

}

feedback.classList.remove("hidden");

document.getElementById("nextBtn")
.classList.remove("hidden");

/* Disable tombol */
let buttons =
document.querySelectorAll(".option-btn");

buttons.forEach(btn=>{
btn.disabled = true;
});

}

/* NEXT */
function nextQuestion(){

currentQuestion++;

document.getElementById("feedback").classList.add("hidden");

if(currentQuestion < questions.length){
    showQuestion();
}else{
    showEssay();
}

}

function showEssay(){

document.getElementById("options").innerHTML = "";

let q = essayQuestions[currentEssay];

document.getElementById("question").innerHTML = q.question;

document.getElementById("essay-box").classList.remove("hidden");
document.getElementById("nextBtn").classList.add("hidden");
document.getElementById("feedback").classList.add("hidden");

startTimerEssay();
}

function submitEssay(){

clearInterval(timer);
let jawaban = document.getElementById("essay-answer").value;

if(jawaban === ""){
alert("Jawaban tidak boleh kosong!");
return;
}

let soal = essayQuestions[currentEssay];

// hitung skor dari rubrik
let skor = cekSkorEsai(jawaban, soal);

essayScore += skor;

detailPenilaian.push({
soal: soal.question,
level: soal.level,
skor: skor
});

// simpan jawaban
answersEssay.push(jawaban);

// FEEDBACK CERDAS BERDASARKAN SKOR
let feedbackText = "";

if(skor === 4){
feedbackText = "🌟 Sangat baik! Jawaban lengkap, model SPLDV benar dan analisis sangat kuat.";
}
else if(skor === 3){
feedbackText = "👍 Baik! Model sudah benar, tetapi penjelasan belum lengkap.";
}
else if(skor === 2){
feedbackText = "⚠️ Cukup. Ada pemahaman SPLDV, tetapi masih belum runtut.";
}
else{
feedbackText = "❌ Perlu perbaikan. Jawaban belum menunjukkan pemahaman SPLDV.";
}

document.getElementById("feedback").innerHTML =
`
<h3>📘 Feedback Esai (${soal.level})</h3>

<p><b>Skor:</b> ${skor}/4</p>

<p>${feedbackText}</p>

<hr>

<p><b>Jawaban Ideal:</b></p>
<p>${soal.answerGuide}</p>
`;

document.getElementById("feedback").classList.remove("hidden");

// lanjut soal
currentEssay++;

if(currentEssay < essayQuestions.length){

document.getElementById("essay-answer").value = "";

setTimeout(()=>{
showEssay();
},2000);

}else{

setTimeout(()=>{
showResult();
},2000);

}

}

function cekSkorEsai(jawaban, soal){

let text = jawaban.toLowerCase().trim();

let skor = 0;

/* ================= CEK JAWABAN ASAL ================= */

if(
text.length < 15 ||
text === "asdf" ||
text === "qwerty" ||
text === "aaa" ||
text === "bbb"
){

return 0;

}

/* ================= KATA KUNCI ================= */

let kataKunci = [
"x",
"y",
"persamaan",
"spldv",
"eliminasi",
"substitusi",
"variabel",
"harga",
"model",
"penyelesaian",
"metode",
"hasil"
];

let jumlahKataKunci = 0;

kataKunci.forEach(kata=>{

if(text.includes(kata)){
jumlahKataKunci++;
}

});

/* ================= CEK KALIMAT ================= */

let jumlahKata =
text.split(" ").length;

/* ================= C4 ANALISIS ================= */

if(soal.level === "C4"){

if(
jumlahKataKunci >= 5 &&
jumlahKata >= 25
){

skor = 4;

}
else if(
jumlahKataKunci >= 4 &&
jumlahKata >= 18
){

skor = 3;

}
else if(
jumlahKataKunci >= 2
){

skor = 2;

}
else{

skor = 1;

}

}

/* ================= C5 EVALUASI ================= */

else if(soal.level === "C5"){

if(
(text.includes("tidak masuk akal")
|| text.includes("kesalahan")
|| text.includes("negatif"))
&& jumlahKata >= 20
){

skor = 4;

}
else if(
text.includes("kesalahan")
|| text.includes("evaluasi")
){

skor = 3;

}
else if(jumlahKataKunci >= 2){

skor = 2;

}
else{

skor = 1;

}

}

/* ================= C6 KREASI ================= */

else if(soal.level === "C6"){

if(
jumlahKataKunci >= 5 &&
text.includes("=") &&
jumlahKata >= 25
){

skor = 4;

}
else if(
jumlahKataKunci >= 4 &&
text.includes("=")
){

skor = 3;

}
else if(
jumlahKataKunci >= 2
){

skor = 2;

}
else{

skor = 1;

}

}

return skor;

}

/* HASIL */
function showResult(){

clearInterval(timer);

/* RESET FEEDBACK */
document.getElementById("feedback").classList.add("hidden");
document.getElementById("feedback").innerHTML = "";


document.getElementById("quiz-screen")
.classList.add("hidden");

document.getElementById("result-screen")
.classList.remove("hidden");

/* ================= HITUNG NILAI ================= */

let nilaiPG =
Math.round((score / questions.length) * 100);

let nilaiEsai =
Math.round(
(essayScore / (essayQuestions.length * 4)) * 100
);

let nilaiAkhir =
Math.round((nilaiPG + nilaiEsai) / 2);

/* ================= SIMPAN DASHBOARD ================= */

let dataSiswa = {
nama: nama,
kelas: kelas,
nilaiPG: nilaiPG,
nilaiEsai: nilaiEsai,
nilaiAkhir: nilaiAkhir,
tanggal: new Date().toLocaleString()
};

let hasil =
JSON.parse(localStorage.getItem("hasilSPLDV"))
|| [];

/* Hindari duplikat refresh */
hasil.push(dataSiswa);

localStorage.setItem(
"hasilSPLDV",
JSON.stringify(hasil)
);

/* ================= TAMPILKAN HASIL ================= */

document.getElementById("finalName")
.innerHTML =
"Nama: " + nama;


document.getElementById("finalScore")
.innerHTML =
`

<div style="
color:#111827;
line-height:1.8;
font-weight:500;
">

Nilai PG: <b>${nilaiPG}</b><br>

Nilai Esai: <b>${nilaiEsai}</b><br>

<h2 style="
margin-top:10px;
color:#2563eb;
">
🏆 Nilai Akhir: ${nilaiAkhir}
</h2>

<br>

<button
onclick="lihatPenilaian()"
class="next-btn">

📊 Lihat Rincian Penskoran

</button>

<button
onclick="showDashboard()"
class="next-btn"
style="margin-top:10px;">

📋 Lihat Dashboard

</button>

<div id="detail-penilaian"></div>

</div>
`;

/* ================= MOTIVASI ================= */

let motivasi = "";

if(nilaiAkhir >= 80){

motivasi =
"🌟 Luar biasa! Kamu menguasai SPLDV dengan sangat baik.";

}
else if(nilaiAkhir >= 60){

motivasi =
"👍 Bagus! Tingkatkan lagi pemahamanmu.";

}
else{

motivasi =
"💪 Terus berlatih! Kamu pasti bisa meningkat.";

}

document.getElementById("motivasi")
.innerHTML = motivasi;

}

function lihatPenilaian(){

let totalPG = questions.length;
let benarPG = score;
let salahPG = totalPG - benarPG;

let poinPerPG = 100 / totalPG;

let totalPoinPG =
(benarPG * poinPerPG).toFixed(2);

let html = `

<div style="
background:white;
padding:25px;
border-radius:15px;
margin-top:20px;
text-align:left;
box-shadow:0 2px 10px rgb(0, 0, 0);
color:#111827;
line-height:1.7;
">

<h2 style="color:#0f172a;">
📊 Rincian Penilaian
</h2>

<hr>

<h3 style="color:#2563eb;">
✅ Penilaian Pilihan Ganda
</h3>

<p style="color:#111827;font-weight:500;">
<b>Jumlah Soal PG:</b> ${totalPG}
</p>

<p style="color:#111827;font-weight:500;">
<b>Jawaban Benar:</b> ${benarPG}
</p>

<p style="color:#111827;font-weight:500;">
<b>Jawaban Salah:</b> ${salahPG}
</p>

<p style="color:#111827;font-weight:500;">
<b>Poin Tiap Soal:</b><br>
100 ÷ ${totalPG} =
<b>${poinPerPG.toFixed(2)}</b>
</p>

<p style="color:#111827;font-weight:500;">
<b>Total Nilai PG:</b><br>
${benarPG} × ${poinPerPG.toFixed(2)}
=
<b>${totalPoinPG}</b>
</p>

<hr>

<h3 style="color:#16a34a;">
📝 Penilaian Esai
</h3>

`;

detailPenilaian.forEach((item, index)=>{

let alasan = "";

if(item.skor === 4){

alasan = `
✅ Variabel ditentukan dengan benar<br>
✅ Model SPLDV tepat<br>
✅ Langkah penyelesaian lengkap<br>
✅ Analisis logis dan runtut
`;

}
else if(item.skor === 3){

alasan = `
✅ Konsep SPLDV benar<br>
✅ Model matematika sesuai<br>
⚠️ Penjelasan kurang lengkap
`;

}
else if(item.skor === 2){

alasan = `
✅ Ada usaha memahami konsep<br>
⚠️ Model/perhitungan masih ada kesalahan
`;

}
else{

alasan = `
❌ Variabel belum tepat<br>
❌ Model SPLDV salah<br>
❌ Penyelesaian belum sesuai
`;

}

html += `

<div style="
background:#f8fafc;
padding:18px;
margin-top:15px;
border-radius:12px;
border-left:5px solid #0e307b;
color:#111827;
">

<h4 style="margin-bottom:10px; color:#0f172a;">
Esai ${index + 1}
</h4>

<p style="color:#111827;font-weight:500;">
<b>Level Kognitif:</b> ${item.level}
</p>

<p style="color:#111827;font-weight:500;">
<b>Skor:</b> ${item.skor}/4
</p>

<p style="color:#111827;font-weight:600;">
<b>Alasan Mendapat Skor:</b>
</p>

<p style="color:#111827;font-weight:500;">
${alasan}
</p>

</div>
`;

});

let nilaiPG =
Math.round((score / questions.length) * 100);

let nilaiEsai =
Math.round((essayScore / (essayQuestions.length * 4)) * 100);

let nilaiAkhir =
Math.round((nilaiPG + nilaiEsai) / 2);

html += `

<hr>

<h3 style="color:#dc2626;">
🎯 Perhitungan Nilai Akhir
</h3>

<p style="color:#111827;font-weight:500;">
<b>Nilai PG:</b> ${nilaiPG}
</p>

<p style="color:#111827;font-weight:500;">
<b>Nilai Esai:</b> ${nilaiEsai}
</p>

<p style="color:#111827;font-weight:500;">
<b>Rumus Nilai Akhir:</b><br>
(${nilaiPG} + ${nilaiEsai}) ÷ 2
</p>

<div style="
background:#ecfeff;
padding:15px;
border-radius:10px;
margin-top:15px;
border:2px solid #70c7d6;
">

<h2 style="color:#0f172a; margin:0;">
🏆 Nilai Akhir = ${nilaiAkhir}
</h2>

</div>

</div>
`;

document.getElementById("detail-penilaian")
.innerHTML = html;

}

function startTimerPG(){

clearInterval(timer);

timeLeft = 60;

document.getElementById("timer").innerHTML = timeLeft;

timer = setInterval(()=>{

timeLeft--;

document.getElementById("timer").innerHTML = timeLeft;

if(timeLeft <= 0){

clearInterval(timer);

alert("⏰ Waktu habis!");

checkAnswer(-1);

}

},1000);

}

function startTimerEssay(){

clearInterval(timer);

timeLeft = 120;

document.getElementById("timer").innerHTML = timeLeft;

timer = setInterval(()=>{

timeLeft--;

document.getElementById("timer").innerHTML = timeLeft;

if(timeLeft <= 0){

clearInterval(timer);

alert("⏰ Waktu esai habis!");

submitEssayAuto();

}

},1000);

}

function submitEssayAuto(){

document.getElementById("essay-answer").value +=
"\n\n(Waktu habis)";

submitEssay();

}

function showDashboard(){

document.getElementById("start-screen")
.classList.add("hidden");

document.getElementById("result-screen")
.classList.add("hidden");

document.getElementById("dashboard-screen")
.classList.remove("hidden");

let data =
JSON.parse(localStorage.getItem("hasilSPLDV")) || [];

let html = "";

if(data.length === 0){

html = `
<p>Belum ada data hasil siswa.</p>
`;

}else{

html = `

<table style="
width:100%;
border-collapse:collapse;
margin-top:20px;
">

<tr style="
background:#2563eb;
color:white;
">

<th style="padding:10px;">No</th>
<th style="padding:10px;">Nama</th>
<th style="padding:10px;">Kelas</th>
<th style="padding:10px;">PG</th>
<th style="padding:10px;">Esai</th>
<th style="padding:10px;">Akhir</th>
<th style="padding:10px;">Tanggal</th>

</tr>
`;

data.forEach((item,index)=>{

html += `


<tr style="
background:white;
color:#111827;
text-align:center;
border-bottom:1px solid #ddd;
">

<td style="padding:10px;">
${index + 1}
</td>

<td style="padding:10px;">
${item.nama}
</td>

<td style="padding:10px;">
${item.kelas}
</td>

<td style="padding:10px;">
${item.nilaiPG}
</td>

<td style="padding:10px;">
${item.nilaiEsai}
</td>

<td style="padding:10px;">
<b>${item.nilaiAkhir}</b>
</td>

<td style="padding:10px;">
${item.tanggal}
</td>

</tr>
`;

});

html += `</table>`;

}

// ================= SORT NILAI TERTINGGI =================

data.sort((a,b)=>
b.nilaiAkhir - a.nilaiAkhir
);

// ================= LEADERBOARD =================

let leaderboardHTML = `

<div style="
background:white;
padding:20px;
border-radius:15px;
margin-bottom:20px;
box-shadow:0 2px 10px rgba(0,0,0,0.1);
">

<h2 style="
color:#2563eb;
text-align:center;
margin-bottom:15px;
">
🏆 Leaderboard 5 Besar
</h2>

<table style="
width:100%;
border-collapse:collapse;
">

<tr style="
background:#2563eb;
color:white;
">

<th style="padding:10px;">Rank</th>
<th style="padding:10px;">Nama</th>
<th style="padding:10px;">Kelas</th>
<th style="padding:10px;">Nilai</th>

</tr>
`;

// ambil 5 besar
data.slice(0,5).forEach((item,index)=>{

let medal = "🏅";

if(index === 0) medal = "🥇";
if(index === 1) medal = "🥈";
if(index === 2) medal = "🥉";

leaderboardHTML += `

<tr style="
background:white;
text-align:center;
color:#111827;
border-bottom:1px solid #ddd;
">

<td style="padding:10px;">
${medal}
</td>

<td style="padding:10px;">
${item.nama}
</td>

<td style="padding:10px;">
${item.kelas}
</td>

<td style="padding:10px;">
<b>${item.nilaiAkhir}</b>
</td>

</tr>
`;

});

leaderboardHTML += `</table></div>`;

// tampilkan leaderboard + dashboard
document.getElementById("dashboard-data")
.innerHTML = leaderboardHTML + html;

}

function kembaliHome(){

document.getElementById("dashboard-screen")
.classList.add("hidden");

document.getElementById("start-screen")
.classList.remove("hidden");

}

/* ================= HAPUS DASHBOARD ================= */

function hapusDashboard(){

let konfirmasi = confirm(
"Apakah yakin ingin menghapus seluruh data hasil siswa?"
);

if(konfirmasi){

// hapus localStorage
localStorage.removeItem("hasilSPLDV");

// kosongkan tampilan dashboard
document.getElementById("dashboard-data")
.innerHTML = `

<div style="
background:white;
padding:20px;
border-radius:12px;
margin-top:20px;
color:#111827;
font-weight:600;
">

📂 Semua data dashboard berhasil dihapus

</div>

`;

}

}

/* ================= EXPORT EXCEL ================= */

function exportExcel(){

let data =
JSON.parse(localStorage.getItem("hasilSPLDV")) || [];

if(data.length === 0){

alert("Tidak ada data untuk diexport!");
return;

}

let tabel = `
<table border="1">

<tr>
<th>No</th>
<th>Nama</th>
<th>Kelas</th>
<th>Nilai PG</th>
<th>Nilai Esai</th>
<th>Nilai Akhir</th>
<th>Tanggal</th>
</tr>
`;

data.forEach((item,index)=>{

tabel += `
<tr>
<td>${index + 1}</td>
<td>${item.nama}</td>
<td>${item.kelas}</td>
<td>${item.nilaiPG}</td>
<td>${item.nilaiEsai}</td>
<td>${item.nilaiAkhir}</td>
<td>${item.tanggal}</td>
</tr>
`;

});

tabel += `</table>`;

/* Buat file excel */

let blob = new Blob(
['\ufeff', tabel],
{
type:
'application/vnd.ms-excel'
}
);

let url =
URL.createObjectURL(blob);

let link =
document.createElement("a");

link.href = url;

link.download =
"Dashboard_Hasil_SPLDV.xls";

document.body.appendChild(link);

link.click();

document.body.removeChild(link);

}