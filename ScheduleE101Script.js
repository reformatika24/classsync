const DATA_KEY = "jadwal";
const DAYS = ["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
const ID_TO_DAY = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];

// Ambil ruang dari URL, contoh: schedule.html?room=E101
const urlParams = new URLSearchParams(window.location.search);
const ruang = "E101";


function parseRange(rangeStr){
  const [s,e] = rangeStr.split("-").map(x=>x.trim());
  return [s,e];
}

function todayName(){
  return ID_TO_DAY[new Date().getDay()];
}

function getStatusAndCountdown(dayName, start, end){
  const now = new Date();
  const dayIndexNow = now.getDay();
  const targetIndex = ID_TO_DAY.indexOf(dayName);

  let targetDate = new Date(now);

  // Kalau bukan hari ini → pakai offset ke depan
  if (targetIndex !== dayIndexNow) {
    let offset = targetIndex - dayIndexNow;
    if (offset < 0) offset += 7;
    targetDate.setDate(now.getDate() + offset);
  }
  // Kalau hari ini → biarkan targetDate tetap "hari ini"

  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);

  const startTime = new Date(targetDate);
  startTime.setHours(sh, sm, 0, 0);

  const endTime = new Date(targetDate);
  endTime.setHours(eh, em, 0, 0);

  let status, diff;
  if (now > endTime){
    status = "Finished"; diff = 0;
  } else if (now >= startTime && now <= endTime){
    status = "Terisi"; diff = endTime - now;
  } else {
    status = "Pending"; diff = endTime - now;
  }

  return { status, countdown: formatDiff(diff) };
}


function formatDiff(ms){
  if(ms <= 0) return "00:00:00";
  const h = Math.floor(ms/3600000);
  const m = Math.floor((ms%3600000)/60000);
  const s = Math.floor((ms%60000)/1000);
  const pad = n => n.toString().padStart(2,"0");
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function render(){
  const root = document.getElementById("schedule");
  root.innerHTML = "";

  const data = JSON.parse(localStorage.getItem(DATA_KEY) || "[]");

  // Filter hanya untuk ruangan ini
  const dataRuang = ruang ? data.filter(d => d.ruang === ruang) : data;

  if (!dataRuang.length){
    root.innerHTML = `<p class="muted" style="text-align:center;margin-top:16px;">
      Belum ada jadwal untuk ${ruang || "ruangan ini"}. Silakan isi di KRS Application.
    </p>`;
    return;
  }

  const tName = todayName();

  const renderDay = (label, items) => {
    if(!items.length) return;
    const title = document.createElement("div");
    title.className = "section-title";
    title.textContent = label;
    root.appendChild(title);

    items.sort((a,b)=>parseRange(a.jam)[0].localeCompare(parseRange(b.jam)[0]));

    items.forEach(j=>{
      const [start,end] = parseRange(j.jam);
      const {status, countdown} = getStatusAndCountdown(j.hari, start, end);

      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <span class="badge ${status.toLowerCase()}">${status}</span>
        <h3>Ruang ${j.ruang}</h3>
        <p class="sub"><strong>${j.matkul}</strong></p>
        <p class="sub">${j.dosen}</p>
        <p class="muted">${j.kelas} ${j.angkatan}</p>
        <p class="sub">Jam: ${j.jam}</p>
        <p class="countdown">Countdown: ${countdown}</p>
      `;
      root.appendChild(card);
    });
  };

  renderDay("Today", dataRuang.filter(d => d.hari === tName));
  DAYS.filter(d => d !== tName).forEach(day=>{
    renderDay(day, dataRuang.filter(d => d.hari === day));
  });
}

setInterval(render, 1000);
render();
