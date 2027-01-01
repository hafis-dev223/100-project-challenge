const Sidebar = document.querySelector("#Sidebar");
const btn_Sidebar = document.querySelector("#Si-debar-cotrol");

btn_Sidebar.addEventListener("click", (e) => {
  e.stopPropagation();
  Sidebar.classList.toggle("active");
  if (Sidebar.classList.contains("active")) {
    btn_Sidebar.textContent = "<";
  } else {
    btn_Sidebar.textContent = ">";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    Sidebar.classList.remove("active");
    btn_Sidebar.textContent = ">";
  }
});

document.addEventListener("click", (e) => {
  if (!Sidebar.contains(e.target)) {
    Sidebar.classList.toggle("active");
    if (Sidebar.classList.contains("active")) {
      btn_Sidebar.textContent = "<";
    } else {
      btn_Sidebar.textContent = ">";
    }
  }
});
