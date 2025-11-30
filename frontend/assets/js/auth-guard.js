document.addEventListener("DOMContentLoaded", () => {
  const rawUser = localStorage.getItem("currentUser");

  if (!rawUser) {
    window.location.href = "../index.html";
    return;
  }

  const user = JSON.parse(rawUser);

  const path = window.location.pathname;

  if (path.includes("/student/") && user.role !== "student") {
    window.location.href = "../index.html";
    return;
  }
  if (path.includes("/teacher/") && user.role !== "teacher") {
    window.location.href = "../index.html";
    return;
  }
  if (path.includes("/admin/") && user.role !== "admin") {
    window.location.href = "../index.html";
    return;
  }

});
