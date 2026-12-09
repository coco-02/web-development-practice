import { confetti } from "../modules/confetti.js";

const form = document.querySelector("#contact-form");
const button = form.querySelector(".submit-btn");
const label = button.querySelector(".btn-label");
const message = form.querySelector("#message");
const counter = form.querySelector("#counter");
const fields = [...form.querySelectorAll("input, textarea")];

// Uses the browser's built-in checks from the HTML attributes
const errorFor = (input) => {
  const v = input.validity;
  if (v.valueMissing) return "This field is required.";
  if (v.typeMismatch) return "Please enter a valid email address.";
  if (v.tooShort) return `Please use at least ${input.minLength} characters.`;
  return "";
};

function validate(input) {
  const msg = errorFor(input);
  input.closest(".field").querySelector(".error").textContent = msg;
  input.classList.toggle("is-invalid", Boolean(msg));
  input.setAttribute("aria-invalid", String(Boolean(msg)));
  return !msg;
}

// Check a field when the user leaves it, and re-check while they fix it
fields.forEach((f) => {
  f.addEventListener("blur", () => validate(f));
  f.addEventListener("input", () => {
    if (f.classList.contains("is-invalid")) validate(f);
  });
});

// Live character counter
message.addEventListener("input", () => {
  const n = message.value.length;
  counter.textContent = `${n} / ${message.maxLength}`;
  counter.classList.toggle("near-limit", n > message.maxLength * 0.9);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!fields.map(validate).every(Boolean)) {
    fields.find((f) => f.classList.contains("is-invalid")).focus();
    form.animate(
      [
        { translate: "0" },
        { translate: "-8px" },
        { translate: "8px" },
        { translate: "-4px" },
        { translate: "0" },
      ],
      { duration: 350 },
    );
    return;
  }

  button.disabled = true;
  button.classList.add("is-loading");
  label.textContent = "Sending…";

  // Pretend request: replace with fetch() when you have a backend
  await new Promise((r) => setTimeout(r, 1200));

  button.classList.replace("is-loading", "is-done");
  label.textContent = "Sent ✓";

  const r = button.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + r.height / 2);

  form.reset();
  counter.textContent = `0 / ${message.maxLength}`;
  counter.classList.remove("near-limit");

  setTimeout(() => {
    button.disabled = false;
    button.classList.remove("is-done");
    label.textContent = "Send message";
  }, 3000);
});
