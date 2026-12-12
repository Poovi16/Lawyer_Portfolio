// ===================================
// ADVOCATE WHATSAPP CONFIGURATION
// ===================================

// Replace this with the advocate's WhatsApp number.
// Include country code. Do not use + or spaces.
// Example: 919876543210

const ADVOCATE_WHATSAPP = "919876543210";

// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// ===================================
// DYNAMIC COPYRIGHT YEAR
// ===================================

document.getElementById("year").textContent = new Date().getFullYear();

// ===================================
// WHATSAPP ENQUIRY FORM
// ===================================

const whatsappForm = document.getElementById("whatsappForm");

whatsappForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const service = document.getElementById("legalService").value;
  const message = document.getElementById("clientMessage").value.trim();

  if (!name || !phone || !service || !message) {
    alert("Please fill in all the required fields.");
    return;
  }

  if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  if (!/^\d{10,15}$/.test(ADVOCATE_WHATSAPP)) {
    alert("Please configure the advocate's WhatsApp number in script.js.");
    return;
  }

  const whatsappMessage =
    `Hello Advocate,\n\n` +
    `I would like to make a legal enquiry.\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Enquiry Type: ${service}\n` +
    `Description: ${message}\n\n` +
    `Please let me know how to proceed.\n\nThank you.`;

  const whatsappURL = `https://wa.me/${ADVOCATE_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
});

// ===================================
// FLOATING WHATSAPP BUTTON
// ===================================

const floatingWhatsApp = document.getElementById("floatingWhatsApp");

floatingWhatsApp.addEventListener("click", function (event) {
  event.preventDefault();

  if (!/^\d{10,15}$/.test(ADVOCATE_WHATSAPP)) {
    alert("Please configure the advocate's WhatsApp number in script.js.");
    return;
  }

  const message = "Hello Advocate, I would like to make a legal enquiry.";

  const whatsappURL = `https://wa.me/${ADVOCATE_WHATSAPP}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});
