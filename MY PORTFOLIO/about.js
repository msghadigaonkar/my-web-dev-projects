document.querySelectorAll(".doc-info").forEach(item => {
  item.addEventListener("click", () => {
    const file = item.getAttribute("data-file");
    window.open(file, "_blank");
  });
});
