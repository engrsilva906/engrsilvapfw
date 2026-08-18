document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => {
  document.querySelector(".nav-links").classList.remove("open");
}));

// Opens a document in a new browser tab so visitors can preview it before downloading.
function previewFile(path) {
  const previewWindow = window.open(path, "_blank", "noopener,noreferrer");
  if (!previewWindow) {
    alert("Please allow pop-ups for this portfolio so the document preview can open.");
  }
}
