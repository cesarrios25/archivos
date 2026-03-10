// ---------- change theme ----------
document.addEventListener("DOMContentLoaded", () => {

  const bodyEl = document.body;
  const themeToggle = document.getElementById("themeToggle");

  const storedTheme = localStorage.getItem("dashboard_theme") || "light";

  if (storedTheme === "dark") {
    bodyEl.setAttribute("data-theme", "dark");
    themeToggle.checked = true;
  }

  themeToggle.addEventListener("change", () => {

    if (themeToggle.checked) {
      bodyEl.setAttribute("data-theme", "dark");
      localStorage.setItem("dashboard_theme", "dark");
    } else {
      bodyEl.removeAttribute("data-theme");
      localStorage.setItem("dashboard_theme", "light");
    }

  });

});

// ---------- weekly activities ----------
document.addEventListener("DOMContentLoaded", () => {

const projectsData = {

  January: {
    1: [
      {
        title: "CRUDZASO",
        time: "2:00 pm - 8:00 pm",
        date: "21 January 2026",
        description: "Proyecto enfocado en Git y GitHub."
      }
    ]
  },

  February: {
    1: [
      {
        title: "MongoDB Project",
        time: "2:00 pm - 7:00 pm",
        date: "10 February 2026",
        description: "Proyecto usando MongoDB."
      }
    ]
  }

};

const monthSpans = document.querySelectorAll(".mounth span[data-month]");
const weekItems = document.querySelectorAll(".week-item");
const projectsContainer = document.getElementById("projectsContainer");

let currentMonth = localStorage.getItem("selectedMonth") || "January";
let currentWeek = localStorage.getItem("selectedWeek") || "1";

// ---------- activate saved month ----------

monthSpans.forEach(span => {

  if (span.dataset.month === currentMonth) {
    span.classList.add("active");
  } else {
    span.classList.remove("active");
  }

});

// ---------- activate saved week ----------

weekItems.forEach(item => {

  if (item.dataset.week === currentWeek) {
    item.classList.add("active-week");
  } else {
    item.classList.remove("active-week");
  }

});

// ---------- render projects ----------

function renderProjects() {

  const monthData = projectsData[currentMonth];

  if (!monthData) {
    projectsContainer.innerHTML = "<p>No activities this month</p>";
    return;
  }

  const projects = monthData[currentWeek];

  projectsContainer.innerHTML = "";

  if (!projects) {
    projectsContainer.innerHTML = "<p>No activities this week</p>";
    return;
  }

  projects.forEach(project => {

    projectsContainer.innerHTML += `
      <div class="project-card">

        <div class="d-flex justify-content-between small mb-1">
          <span>${project.time}</span>
          <span>${project.date}</span>
        </div>

        <h5>${project.title}</h5>

        <p class="mt-3">${project.description}</p>

      </div>
    `;

  });

}

// ---------- change month ----------

monthSpans.forEach(span => {

  span.addEventListener("click", () => {

    monthSpans.forEach(s => s.classList.remove("active"));
    span.classList.add("active");

    currentMonth = span.dataset.month;

    localStorage.setItem("selectedMonth", currentMonth);

    renderProjects();

  });

});

// ---------- change week ----------

weekItems.forEach(item => {

  item.addEventListener("click", () => {

    weekItems.forEach(w => w.classList.remove("active-week"));
    item.classList.add("active-week");

    currentWeek = item.dataset.week;

    localStorage.setItem("selectedWeek", currentWeek);

    renderProjects();

  });

});

// ---------- render initial ----------

renderProjects();

});