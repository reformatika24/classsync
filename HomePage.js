const searchInput = document.querySelector(".search-bar input");
const searchOverlay = document.createElement("div");
const searchDropdown = document.createElement("div");

searchOverlay.classList.add("search-overlay");
document.body.appendChild(searchOverlay);

searchDropdown.classList.add("search-dropdown");
document.body.appendChild(searchDropdown);

const data = ["Gedung A", "Gedung B", "Gedung C", "Gedung D", "Gedung E"];

searchInput.addEventListener("focus", () => {
  searchOverlay.style.display = "block";
  searchDropdown.style.display = "block";
});

searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  searchDropdown.innerHTML = "";
  const filtered = data.filter(item => item.toLowerCase().includes(keyword));
  filtered.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("search-item");
    div.textContent = item;
    searchDropdown.appendChild(div);
  });
});

searchOverlay.addEventListener("click", () => {
  searchOverlay.style.display = "none";
  searchDropdown.style.display = "none";
});

document.addEventListener("DOMContentLoaded", function () {
const searchInput = document.querySelector(".search-bar input");
const resultCard = document.querySelector(".result-card");
const mainContent = document.querySelector(".main-content"); 

searchInput.addEventListener("keyup", function(e) {
  if (e.key === "Enter" && searchInput.value.toLowerCase() === "gedung e") {
    mainContent.style.display = "none"; 
    resultCard.style.display = "block"; 
  }
});

  function showResult(gedung) {
    if (gedung.toLowerCase() === "gedung e") {
      resultContainer.innerHTML = `
        <div class="result-card">
          <p><strong>Gedung E</strong><br>Lantai 1–3</p>
          <button class="see-btn">See</button>
        </div>
      `;
    } else {
      resultContainer.innerHTML = ""; 
    }
  }

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      showResult(searchInput.value);
    }
  });

  dropdownItems.forEach(item => {
    item.addEventListener("click", function () {
      searchInput.value = item.textContent;
      showResult(item.textContent);
    });
  });
});


