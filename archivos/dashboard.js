  // ---------- coders ----------
  const coders = [
    {
      id: 1,
      name: "Julia Fernandez",
      module: "Python - Lists",
      progress: 92,
      status: "On Track",
      lastActivity: "3 hours ago",
      score: 87,
      clan: "Turing",
      github: "juliafdev",
      quality: 4,
      description:
        "Student in programming training that develops skills Fundamental in logic, web development and problem solving."
    },
    {
      id: 2,
      name: "Miguel Garcia",
      module: "Python - Lists",
      progress: 70,
      status: "At Risk",
      lastActivity: "9 hours ago",
      score: 72,
      clan: "Turing",
      github: "miguelcodes",
      quality: 2,
      description:
        "Student in programming training that develops skills Fundamental in logic, web development and problem solving."
    },
    {
      id: 3,
      name: "Laura Mendez",
      module: "Python - Lists",
      progress: 38,
      status: "On Track",
      lastActivity: "1 day ago",
      score: 58,
      clan: "McCarthy",
      github: "lauramendez",
      quality: 3,
      description:
        "Student focused on backend development, with strong progress in algorithms and API construction."
    },
    {
      id: 4,
      name: "Pedro Ruiz",
      module: "Python - Lists",
      progress: 65,
      status: "At Risk",
      lastActivity: "1 day ago",
      score: 81,
      clan: "Tesla",
      github: "pedroruiz",
      quality: 3,
      description:
        "Student currently strengthening consistency and delivery rhythm while maintaining good code standards."
    }
  ];

  const bodyEl = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const tableBody = document.getElementById("coderTableBody");
  const profileName = document.getElementById("profileName");
  const profileDesc = document.getElementById("profileDesc");
  const profileClan = document.getElementById("profileClan");
  const profileGithub = document.getElementById("profileGithub");
  const profileQuality = document.getElementById("profileQuality");
  const btnReport = document.getElementById("btnReport");

  let selectedIndex = 1;

  function getStatusClass(status) {
    return status === "On Track" ? "status-ok" : "status-risk";
  }

  function renderTable() {
    tableBody.innerHTML = coders
      .map(
        (coder, index) => `
          <tr 
            data-index="${index}" 
            data-id="${coder.id}"
            class="${index === selectedIndex ? "is-selected" : ""}">
            <td>${coder.name}</td>
            <td><span class="module-pill">• ${coder.module}</span></td>
            <td>
              <div class="progress-cell">
                <span class="mini-progress">
                  <span style="width:${coder.progress}%"></span>
                </span>
                <strong>${coder.progress}%</strong>
              </div>
            </td>
            <td>
              <span class="status-pill ${getStatusClass(coder.status)}">
                ${coder.status}
              </span>
            </td>
            <td>${coder.lastActivity}</td>
            <td>${coder.score}</td>
          </tr>
        `
      )
      .join("");
  }

  function updateProfile(index) {
    const coder = coders[index];
    profileName.textContent = coder.name;
    profileDesc.textContent = coder.description;
    profileClan.textContent = coder.clan;
    profileGithub.textContent = coder.github;
    profileQuality.textContent = coder.quality;
  }

  tableBody.addEventListener("click", (event) => {
    const row = event.target.closest("tr[data-index]");
    if (!row) return;

    selectedIndex = Number(row.dataset.index);
    const coderId = Number(row.dataset.id);

    console.log("Coder ID seleccionado:", coderId);

    renderTable();
    updateProfile(selectedIndex);
  });

  btnReport.addEventListener("click", () => {
    const coder = coders[selectedIndex];
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Reporte del Coder", 14, 18);

    doc.setFontSize(12);
    doc.text(`ID: ${coder.id}`, 14, 30);
    doc.text(`Nombre: ${coder.name}`, 14, 40);
    doc.text(`Clan: ${coder.clan}`, 14, 50);
    doc.text(`Modulo actual: ${coder.module}`, 14, 60);
    doc.text(`Progreso: ${coder.progress}%`, 14, 70);
    doc.text(`Estado: ${coder.status}`, 14, 80);
    doc.text(`Ultima actividad: ${coder.lastActivity}`, 14, 90);
    doc.text(`Score: ${coder.score}`, 14, 100);
    doc.text(`Quality code: ${coder.quality}`, 14, 110);

    doc.save(`reporte-${coder.id}-${coder.name.toLowerCase().replace(/\s+/g, "-")}.pdf`);
  });


  // ---------- change theme ----------

  const storedTheme = localStorage.getItem("dashboard_theme") || "light";

  if (storedTheme === "dark") {
    bodyEl.setAttribute("data-theme", "dark");
    themeToggle.checked = true;
  }

  themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
      bodyEl.setAttribute("data-theme", "dark");
      localStorage.setItem("dashboard_theme", "dark");
      return;
    }

    bodyEl.removeAttribute("data-theme");
    localStorage.setItem("dashboard_theme", "light");
  });

  renderTable();
  updateProfile(selectedIndex);