const destinations = ["Paris", "Bali", "Kashmir", "Santorini", "Dubai", "Kerala"];
const searchBox = document.getElementById("searchBox");
const results = document.getElementById("searchResults");

searchBox.addEventListener("input", () => {
  const query = searchBox.value.toLowerCase();
  results.innerHTML = "";
  const matches = destinations.filter(dest => dest.toLowerCase().includes(query));
  matches.forEach(match => {
    const li = document.createElement("li");
    li.textContent = match;
    results.appendChild(li);
  });
});
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / 200;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target.toLocaleString();
    }
  };
  updateCount();
});
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
};

scrollBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
document.getElementById("filter").addEventListener("change", (e) => {
  const type = e.target.value;
  document.querySelectorAll(".package").forEach(pkg => {
    pkg.style.display = type === "all" || pkg.dataset.type === type ? "block" : "none";
  });
});
