const students = document.querySelectorAll(".chat-item");
const chatName = document.getElementById("chatName");

// ------------ load saved student ------------

const savedUser = localStorage.getItem("selectedStudent");

if (savedUser) {
  students.forEach((student) => {
    if (student.dataset.user === savedUser) {
      student.classList.add("active");
      chatName.innerText = student.querySelector("strong").innerText;
    }
  });
}

// ------------ select student ------------

students.forEach((student) => {
  student.addEventListener("click", () => {
    students.forEach((s) => s.classList.remove("active"));
    student.classList.add("active");
    const name = student.querySelector("strong").innerText;
    chatName.innerText = name;
    localStorage.setItem("selectedStudent", student.dataset.user);
  });
});

// ------------ theme ------------

const btnTheme = document.getElementById("btnTheme");

const theme = localStorage.getItem("theme");

if (theme === "dark") {
  document.body.setAttribute("data-theme", "dark");
  btnTheme.checked = true;
}

btnTheme.addEventListener("change", () => {

  if (btnTheme.checked) {
    document.body.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  }

});