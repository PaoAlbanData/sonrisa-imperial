// Proyecto de demostración: el formulario se valida pero no envía ni guarda ningún dato.

const form = document.getElementById("booking-form");
const success = document.getElementById("booking-success");
const errorBox = document.getElementById("form-error");
const dateInput = document.getElementById("fecha");

document.getElementById("year").textContent = new Date().getFullYear();

// Solo fechas a partir de mañana
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
dateInput.min = [
  tomorrow.getFullYear(),
  String(tomorrow.getMonth() + 1).padStart(2, "0"),
  String(tomorrow.getDate()).padStart(2, "0"),
].join("-");

function showError(message, field) {
  errorBox.textContent = message;
  errorBox.hidden = false;
  if (field) {
    field.classList.add("invalid");
    field.focus();
  }
}

form.addEventListener("input", (e) => {
  e.target.classList.remove("invalid");
  errorBox.hidden = true;
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));

  const firstInvalid = [...form.elements].find((el) => el.willValidate && !el.checkValidity());
  if (firstInvalid) {
    const msg = firstInvalid.type === "email" && firstInvalid.value
      ? "Revisa el formato del correo."
      : "Por favor completa todos los campos.";
    return showError(msg, firstInvalid);
  }

  // Domingos cerrado
  const day = new Date(dateInput.value + "T00:00").getDay();
  if (day === 0) {
    return showError("Los domingos no atendemos. Elige otro día.", dateInput);
  }

  const data = Object.fromEntries(new FormData(form));
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = "Comprobando…";

  // Simula el tiempo de envío sin mandar nada a ningún servidor.
  await new Promise((resolve) => setTimeout(resolve, 600));
  button.disabled = false;
  button.textContent = "Solicitar cita";

  const fecha = new Date(data.fecha + "T00:00").toLocaleDateString("es", {
    weekday: "long", day: "numeric", month: "long",
  });
  document.getElementById("success-text").textContent =
    `Gracias, ${data.nombre.split(" ")[0]}. Solicitaste ${data.servicio.toLowerCase()} para el ${fecha} a las ${data.hora}. Es una simulación: no se ha enviado ningún dato ni se ha reservado ninguna cita.`;

  form.hidden = true;
  success.hidden = false;
  success.focus();
});

document.getElementById("new-booking").addEventListener("click", () => {
  form.reset();
  success.hidden = true;
  form.hidden = false;
});
