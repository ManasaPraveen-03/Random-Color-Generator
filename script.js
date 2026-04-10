function generateColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  document.body.style.backgroundColor = color;
  document.getElementById("colorCode").textContent = color;
}

function copyColor() {
  const colorCode = document.getElementById("colorCode").textContent;
  navigator.clipboard.writeText(colorCode);
  alert("HEX code copied: " + colorCode);
}