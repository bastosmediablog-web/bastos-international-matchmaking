
// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Official WhatsApp numbers
const whatsappNumbers = [
  "2349070225187",
  "2347087619215"
];

// WhatsApp enquiry message
function contactWhatsApp(number, service) {
  const message =
    "Hello Bastos International Matchmaking Limited. " +
    "I am interested in " + service +
    ". Please give me registration and payment details.";

  const url =
    "https://wa.me/" + number +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank", "noopener");
}

// General WhatsApp buttons
document.querySelectorAll("[data-whatsapp]").forEach(button => {
  button.addEventListener("click", function () {
    const service =
      this.dataset.service || "your matchmaking services";

    const numberIndex =
      Number(this.dataset.whatsapp) || 0;

    contactWhatsApp(
      whatsappNumbers[numberIndex] || whatsappNumbers[0],
      service
    );
  });
});
