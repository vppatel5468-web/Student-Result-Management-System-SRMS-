if (sessionStorage.getItem("srmsAdmin") !== "yes")
  location.replace("admin-login.html");
const rows = document.getElementById("subjectRows");
function addRow(subject = { name: "", code: "", max: 100, marks: "" }) {
  const div = document.createElement("div");
  div.className = "subject-row";
  div.innerHTML = `<input class="sub-name" placeholder="Subject name" required value="${subject.name}"><input class="sub-code" placeholder="Code" required value="${subject.code}"><input class="sub-max" type="number" min="1" placeholder="Max" required value="${subject.max}"><input class="sub-marks" type="number" min="0" placeholder="Marks" required value="${subject.marks}"><button type="button" class="remove-row" aria-label="Remove subject">×</button>`;
  div.querySelector(".remove-row").onclick = () => div.remove();
  rows.appendChild(div);
}
addRow();
document.getElementById("addSubject").onclick = () => addRow();
document.getElementById("addStudentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const subjects = [...rows.querySelectorAll(".subject-row")].map((r) => ({
    name: r.querySelector(".sub-name").value.trim(),
    code: r.querySelector(".sub-code").value.trim(),
    max: Number(r.querySelector(".sub-max").value),
    marks: Number(r.querySelector(".sub-marks").value),
  }));
  if (!subjects.length) {
    document.getElementById("saveMessage").textContent =
      "Add at least one subject.";
    return;
  }
  if (subjects.some((s) => s.marks > s.max)) {
    document.getElementById("saveMessage").textContent =
      "Obtained marks cannot exceed maximum marks.";
    return;
  }
  const list = getStudents(),
    roll = document.getElementById("rollNo").value.trim();
  if (list.some((s) => s.rollNo === roll)) {
    document.getElementById("saveMessage").textContent =
      "This roll number already exists.";
    return;
  }
  list.push({
    rollNo: roll,
    dob: document.getElementById("dob").value.trim(),
    name: document.getElementById("name").value.trim(),
    course: document.getElementById("course").value.trim(),
    semester: document.getElementById("semester").value.trim(),
    exam: document.getElementById("exam").value.trim(),
    subjects,
  });
  saveStudents(list);
  alert("Student record saved in this browser.");
  location.href = "admin.html";
});
