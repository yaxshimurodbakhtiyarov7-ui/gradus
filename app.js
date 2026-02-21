const cInput = document.getElementById("cInput");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const kVal = document.getElementById("kVal");
const fVal = document.getElementById("fVal");
const results = document.getElementById("results");
const error = document.getElementById("error");

convertBtn.onclick = () => {
  const c = Number(cInput.value);

  if (cInput.value === "") {
    error.textContent = "Iltimos son kiriting!";
    results.style.display = "none";
    return;
  }

  error.textContent = "";
  const k = c + 273.15;
  const f = (c * 9/5) + 32;

  kVal.textContent = "Kelvin: " + k.toFixed(2);
  fVal.textContent = "Fahrenheit: " + f.toFixed(2);

  results.style.display = "block";
};

resetBtn.onclick = () => {
  cInput.value = "";
  results.style.display = "none";
  error.textContent = "";
};
