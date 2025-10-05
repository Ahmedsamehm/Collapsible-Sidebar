const arrow = document.getElementById("arrow");
arrow.addEventListener("click", () => {
  const nav = document.getElementById("nav");
  nav.classList.toggle("close");
  nav.classList.toggle("open");
});
