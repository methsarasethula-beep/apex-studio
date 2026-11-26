const projects = [
  {
    id: 1,
    title: "Book Marketplace UI",
    category: "ecommerce",
    desc: "Category filtering, search input, listing actions, and responsive product cards.",
    stack: ["HTML", "CSS", "JavaScript"]
  },
  {
    id: 2,
    title: "Cafe Menu & Table Booking",
    category: "hospitality",
    desc: "Interactive category tabs, slide-out order drawer with live totals, and booking form.",
    stack: ["HTML", "CSS Grid", "JavaScript"]
  },
  {
    id: 3,
    title: "SaaS & Service Launch Page",
    category: "landing",
    desc: "Conversion-focused hero, value metrics, service overview, and instant scope estimator.",
    stack: ["HTML", "Flexbox", "JavaScript"]
  }
];

let selectedFilter = "all";

const projectsGrid = document.getElementById("projectsGrid");
const filterTabs = document.getElementById("filterTabs");
const projectType = document.getElementById("projectType");
const deliverySpeed = document.getElementById("deliverySpeed");
const summaryText = document.getElementById("summaryText");
const quoteForm = document.getElementById("quoteForm");
const quoteStatus = document.getElementById("quoteStatus");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function renderProjects() {
  const list =
    selectedFilter === "all"
      ? projects
      : projects.filter((item) => item.category === selectedFilter);

  projectsGrid.innerHTML = list
    .map(
      (item) => `
      <article class="project-card">
        <div>
          <span class="project-cat">${item.category}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="stack-tags">
          ${item.stack.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function updateScopeSummary() {
  const [typeLabel, priceRange] = projectType.value.split("|");
  const speedLabel = deliverySpeed.value;
  summaryText.textContent = `${typeLabel} • ${speedLabel} • ${priceRange}`;
}

filterTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;

  filterTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedFilter = btn.dataset.filter;
  renderProjects();
});

projectType.addEventListener("change", updateScopeSummary);
deliverySpeed.addEventListener("change", updateScopeSummary);

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const [typeLabel] = projectType.value.split("|");
  quoteStatus.textContent = `Thanks, ${name}! Your "${typeLabel}" brief is ready to review.`;
  quoteForm.reset();
  updateScopeSummary();
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

renderProjects();
updateScopeSummary();