// ====== CONSTANTS ======
const DAYS = ["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
const DRAFT_KEY = "krs_draft";   // autosave isi form (agar tidak hilang saat refresh/back)
const DATA_KEY  = "jadwal";      // data final yang dipakai schedule

// Ambil ruangan dari URL (contoh: krs.html?room=E101)
const urlParams = new URLSearchParams(window.location.search);
const ruang = "E101";

// ====== UTIL DRAFT STORAGE ======
function loadDraft(){
  try { return JSON.parse(localStorage.getItem(DRAFT_KEY)) || {}; }
  catch { return {}; }
}
function saveDraft(draft){ localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); }

// ====== PREFILL FORM DARI DRAFT ======
const draft = loadDraft();
document.querySelectorAll(".day-section").forEach(sec=>{
  const day = sec.dataset.day;
  ["matkul","jam","dosen","kelas","angkatan"].forEach(name=>{
    const input = sec.querySelector(`input[name="${name}"]`);
    const val = draft?.[day]?.[name] ?? "";
    input.value = val;

    // Autosave tiap input diubah
    input.addEventListener("input", ()=>{
      const d = loadDraft();
      d[day] = d[day] || {};
      d[day][name] = input.value;
      saveDraft(d);
    });
  });
});

// ====== SUBMIT: SIMPAN KE jadwal & JANGAN HAPUS ISI FORM ======
document.getElementById("krsForm").addEventListener("submit", (e)=>{
  e.preventDefault();

  const result = JSON.parse(localStorage.getItem(DATA_KEY) || "[]");

  // hapus data lama untuk ruangan ini
  const filtered = result.filter(j => j.ruang !== ruang);

  // tambahkan data baru dari form
  document.querySelectorAll(".day-section").forEach(sec=>{
    const day = sec.dataset.day;
    const matkul   = sec.querySelector('input[name="matkul"]').value.trim();
    const jam      = sec.querySelector('input[name="jam"]').value.trim();
    const dosen    = sec.querySelector('input[name="dosen"]').value.trim();
    const kelas    = sec.querySelector('input[name="kelas"]').value.trim();
    const angkatan = sec.querySelector('input[name="angkatan"]').value.trim();

    if(matkul && jam && dosen && kelas && angkatan){
      filtered.push({ hari: day, matkul, jam, dosen, kelas, angkatan, ruang });
    }
  });

  localStorage.setItem(DATA_KEY, JSON.stringify(filtered));
  alert(`KRS untuk ${ruang} disimpan. Buka halaman Schedule untuk melihat perubahan.`);
});
