function loadBookings() {
  const bookingList = document.getElementById("bookingList");
  bookingList.innerHTML = "";

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.forEach((b, index) => {
    // cek waktu sekarang untuk status
    let now = new Date();
    let start = new Date();
    let end = new Date();

    // parsing jam
    let [sh, sm] = b.start.split(":");
    let [eh, em] = b.end.split(":");
    start.setHours(sh, sm, 0, 0);
    end.setHours(eh, em, 0, 0);

    let status = "Kosong";
    if (now >= start && now <= end) {
      status = "Terisi";
    }

    // buat card
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h2>Ruang ${b.room}</h2>
      <p>${b.matkul}<br>${b.dosen}<br>${b.start} - ${b.end}</p>
      <p class="status ${status.toLowerCase()}">Status: ${status}</p>
      <p class="countdown" id="countdown-${index}">Countdown: --:--:--</p>
      <button class="clear-btn" onclick="clearBooking(${index})">Clear Room</button>
    `;

    bookingList.appendChild(card);

    // jalankan countdown
    startCountdown(index, end);
  });
}

function startCountdown(index, endTime) {
  let countdownEl = document.getElementById(`countdown-${index}`);

  function updateCountdown() {
    let now = new Date().getTime();
    let distance = endTime.getTime() - now;

    if (distance <= 0) {
      countdownEl.innerText = "Countdown: 00:00:00";
      return;
    }

    let h = Math.floor((distance / (1000 * 60 * 60)) % 24);
    let m = Math.floor((distance / (1000 * 60)) % 60);
    let s = Math.floor((distance / 1000) % 60);

    countdownEl.innerText =
      `Countdown: ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();
}

function clearBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.splice(index, 1);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  loadBookings();
}

window.onload = loadBookings;

let deleteIndex = null; // buat nyimpan index booking yang mau dihapus

function clearBooking(index) {
  deleteIndex = index;
  document.getElementById("confirmModal").style.display = "flex";
}

// Event tombol modal
document.getElementById("cancelBtn").addEventListener("click", function() {
  document.getElementById("confirmModal").style.display = "none";
  deleteIndex = null;
});

document.getElementById("confirmBtn").addEventListener("click", function() {
  if (deleteIndex !== null) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.splice(deleteIndex, 1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    loadBookings();
    deleteIndex = null;
  }
  document.getElementById("confirmModal").style.display = "none";
});
