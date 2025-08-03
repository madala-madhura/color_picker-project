const colorInput = document.getElementById("colorInput");
const colorBox = document.getElementById("colorBox");
const hexValue = document.getElementById("hexValue");
const rgbValue = document.getElementById("rgbValue");

function hexToRGB(hex) {
  const r = parseInt(hex.substr(1, 2), 16);
  const g = parseInt(hex.substr(3, 2), 16);
  const b = parseInt(hex.substr(5, 2), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

colorInput.addEventListener("input", () => {
  const selectedColor = colorInput.value;
  colorBox.style.backgroundColor = selectedColor;
  hexValue.textContent = selectedColor;
  rgbValue.textContent = hexToRGB(selectedColor);
});

function copyHex() {
  navigator.clipboard.writeText(hexValue.textContent);
  alert("Hex code copied!");
}

function copyRGB() {
  navigator.clipboard.writeText(rgbValue.textContent);
  alert("RGB code copied!");
}