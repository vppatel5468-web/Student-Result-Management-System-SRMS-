const roll = sessionStorage.getItem("srmsStudentRoll"),
  student = getStudents().find((s) => s.rollNo === roll);
if (!student) location.replace("student-login.html");
else {
  const max = student.subjects.reduce((a, s) => a + s.max, 0),
    obt = student.subjects.reduce((a, s) => a + s.marks, 0),
    pct = (obt / max) * 100,
    passed = student.subjects.every((s) => s.marks >= 35),
    grade =
      pct >= 80
        ? "A"
        : pct >= 70
          ? "B"
          : pct >= 60
            ? "C"
            : pct >= 50
              ? "D"
              : "E";
  const set = (id, v) => (document.getElementById(id).textContent = v);
  set("welcomeName", student.name);
  set("studentName", student.name);
  set(
    "studentCourse",
    `Shree P. M. Patel College · ${student.course} Semester ${student.semester}`,
  );
  set("studentRoll", student.rollNo);
  set("examName", student.exam);
  set("studentInitial", student.name[0].toUpperCase());
  set("totalMarks", `${obt}/${max}`);
  set("percentage", `${pct.toFixed(2)}%`);
  set("resultStatus", passed ? "PASS" : "FAIL");
  set("subjectCount", student.subjects.length);
  set("maxTotal", max);
  set("obtainedTotal", obt);
  set("finalGrade", `Overall Grade: ${grade}`);
  document.getElementById("marksTable").innerHTML = student.subjects
    .map((s, i) => {
      const ok = s.marks >= 35,
        g =
          s.marks >= 80
            ? "A"
            : s.marks >= 70
              ? "B"
              : s.marks >= 60
                ? "C"
                : s.marks >= 50
                  ? "D"
                  : "E";
      return `<tr><td>${i + 1}</td><td><strong>${s.name}</strong></td><td>${s.code}</td><td>${s.max}</td><td><strong>${s.marks}</strong></td><td>${g}</td><td class="${ok ? "status-pass" : "status-fail"}">${ok ? "PASS" : "FAIL"}</td></tr>`;
    })
    .join("");
}
document.getElementById("studentLogout").onclick = () => {
  sessionStorage.removeItem("srmsStudentRoll");
  location.href = "index.html";
};
