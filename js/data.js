const DEFAULT_STUDENTS = [
  {
    rollNo: "183",
    dob: "15-08-2005",
    name: "Rutvik Mahera",
    course: "BCA",
    semester: "4",
    exam: "Semester IV Examination",
    subjects: [
      { name: "Java Programming", code: "BCA401", max: 100, marks: 82 },
      {
        name: "Database Management System",
        code: "BCA402",
        max: 100,
        marks: 76,
      },
      { name: "Operating System", code: "BCA403", max: 100, marks: 71 },
      { name: "Web Development", code: "BCA404", max: 100, marks: 88 },
      { name: "Data Structures", code: "BCA405", max: 100, marks: 79 },
    ],
  },
  {
    rollNo: "101",
    dob: "01-01-2005",
    name: "Aarav Patel",
    course: "BCA",
    semester: "4",
    exam: "Semester IV Examination",
    subjects: [
      { name: "Java Programming", code: "BCA401", max: 100, marks: 68 },
      {
        name: "Database Management System",
        code: "BCA402",
        max: 100,
        marks: 74,
      },
      { name: "Operating System", code: "BCA403", max: 100, marks: 65 },
    ],
  },
];
function getStudents() {
  try {
    return JSON.parse(localStorage.getItem("srmsStudents")) || DEFAULT_STUDENTS;
  } catch (e) {
    return DEFAULT_STUDENTS;
  }
}
function saveStudents(list) {
  localStorage.setItem("srmsStudents", JSON.stringify(list));
}
