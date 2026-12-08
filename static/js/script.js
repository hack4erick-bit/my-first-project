const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const campaignToggle = document.getElementById("campaignToggle");
const campaignSubnav = document.getElementById("campaignSubnav");

menuButton.addEventListener("click", () => sidebar.classList.toggle("open"));

campaignToggle.addEventListener("click", () => {
  const open = campaignToggle.getAttribute("aria-expanded") === "true";
  campaignToggle.setAttribute("aria-expanded", String(!open));
  campaignSubnav.hidden = open;
});

document.querySelectorAll(".nav-link[href], .subnav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    if (link.classList.contains("nav-link")) link.classList.add("active");
    if (window.innerWidth <= 700) sidebar.classList.remove("open");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
