document.getElementById("studentLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const roll = document.getElementById("studentRoll").value.trim(),
    dob = document.getElementById("studentDob").value.trim();
  const s = getStudents().find((x) => x.rollNo === roll && x.dob === dob);
  if (!s) {
    document.getElementById("studentMessage").textContent =
      "Invalid roll number or date of birth.";
    return;
  }
  sessionStorage.setItem("srmsStudentRoll", s.rollNo);
  location.href = "result.html";
});
