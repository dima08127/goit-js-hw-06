const input = document.querySelector("#validation-input");
const requiredLength = Number(input.dataset.length);

input.addEventListener("blur", () => {
  const isValid = input.value.trim().length === requiredLength;
  input.classList.toggle("valid", isValid);
  input.classList.toggle("invalid", !isValid);
});