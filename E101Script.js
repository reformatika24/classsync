const DATA_KEY = "jadwal";
const ID_TO_DAY = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];

function todayName(){
  return ID_TO_DAY[new Date().getDay()];
}

function parseRange(rangeStr){
  const [s,e] = rangeStr.split("-").map(x=>x.trim());
  return [s,e];
}

function renderRooms(){
  const data = JSON.parse(localStorage.getItem(DATA_KEY) || "[]");
  const today = todayName();

  // daftar ruang, bisa kamu tambah sesuai kebutuhan
  const rooms = ["E101","E102","E201","E202","E301"];
  const root = document.getElementById("room-list");
  root.innerHTML = "";

  const now = new Date();

  rooms.forEach(room=>{
    const card = document.createElement("div");
    card.className = "card";

    // ambil semua jadwal untuk hari ini & ruang ini
    const jadwalHariIni = data.filter(j => j.hari === today && j.ruang === room);

    let status = "Kosong";
    let isi = `
      <p>Diisi oleh:</p>
      <p>Mata Kuliah:</p>
      <p>Dosen:</p>
    `;

    if (jadwalHariIni.length > 0){
      // urutkan berdasarkan jam mulai
      jadwalHariIni.sort((a,b)=>{
        const [as] = parseRange(a.jam);
        const [bs] = parseRange(b.jam);
        return as.localeCompare(bs);
      });

      // cari jadwal yang sedang berlangsung
      let aktif = jadwalHariIni.find(j=>{
        const [start,end] = parseRange(j.jam);
        const [sh, sm] = start.split(":").map(Number);
        const [eh, em] = end.split(":").map(Number);

        const startTime = new Date(now);
        startTime.setHours(sh, sm, 0, 0);

        const endTime = new Date(now);
        endTime.setHours(eh, em, 0, 0);

        return now >= startTime && now <= endTime;
      });

      // kalau ga ada yg aktif, ambil yang berikutnya
      if (!aktif){
        aktif = jadwalHariIni.find(j=>{
          const [start] = parseRange(j.jam);
          const [sh, sm] = start.split(":").map(Number);
          const startTime = new Date(now);
          startTime.setHours(sh, sm, 0, 0);
          return startTime > now;
        });
      }

      if (aktif){
        status = "Terisi";
        isi = `
          <p>Diisi oleh: ${aktif.kelas} ${aktif.angkatan}</p>
          <p>Mata Kuliah: ${aktif.matkul}</p>
          <p>Dosen: ${aktif.dosen}</p>
        `;
      }
    }

    card.innerHTML = `
      <div class="card-header">
        <h3>Ruangan ${room}</h3>
        <span class="badge ${status === "Terisi" ? "red" : "green"}">${status}</span>
      </div>
      <div class="card-body">
        ${isi}
      </div>
      <button class="btn-detail" onclick="location.href='detail-${room}.html'">Detail</button>
    `;

    root.appendChild(card);
  });
}

// jalankan pas load
renderRooms();
