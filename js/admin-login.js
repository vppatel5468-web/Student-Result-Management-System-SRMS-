document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const u = document.getElementById("adminUser").value.trim(),
    p = document.getElementById("adminPass").value;
  if (u === "admin" && p === "admin123") {
    sessionStorage.setItem("srmsAdmin", "yes");
    location.href = "admin.html";
  } else
    document.getElementById("adminMessage").textContent =
      "Incorrect admin username or password.";
});
