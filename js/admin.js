if (sessionStorage.getItem("srmsAdmin") !== "yes")
  location.replace("admin-login.html");
const body = document.getElementById("adminStudentTable");
function render() {
  const list = getStudents();
  document.getElementById("studentCount").textContent = list.length;
  body.innerHTML =
    list
      .map(
        (s) =>
          `<tr><td>${s.rollNo}</td><td><strong>${s.name}</strong></td><td>${s.course}</td><td>${s.semester}</td><td>${s.subjects.length}</td><td><button class="delete-btn" data-roll="${s.rollNo}">Delete</button></td></tr>`,
      )
      .join("") || '<tr><td colspan="6">No student records found.</td></tr>';
}
render();
body.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-roll]");
  if (!b) return;
  if (confirm("Delete this student record?")) {
    saveStudents(getStudents().filter((s) => s.rollNo !== b.dataset.roll));
    render();
  }
});
document.getElementById("adminLogout").onclick = () => {
  sessionStorage.removeItem("srmsAdmin");
  location.href = "index.html";
};
