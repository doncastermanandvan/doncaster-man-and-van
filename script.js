const PHONE = "447517430631";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const service = String(data.get("service") || "").trim();
  const postcode = String(data.get("postcode") || "").trim();
  const details = String(data.get("details") || "").trim();
  const note = document.getElementById("formNote");

  if (!name || !service || !details) {
    note.textContent = "Please add your name, choose a service and describe the job.";
    return;
  }

  const message = [
    "Hello, I'd like to request a free quote.",
    "",
    `Name: ${name}`,
    `Service: ${service}`,
    `Postcode: ${postcode || "Not provided"}`,
    `Job details: ${details}`
  ].join("\n");

  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  note.textContent = "Your WhatsApp enquiry is ready. Please review it and press Send.";
});