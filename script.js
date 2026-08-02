const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Wird gesendet ...";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        status.textContent = "Danke! Ihre Nachricht wurde gesendet.";
        form.reset();
      } else {
        status.textContent = "Da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut.";
      }
    } catch (error) {
      status.textContent = "Da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut.";
    }
  });
}
