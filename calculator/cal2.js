const display = document.getElementById("display");
const toggle = document.getElementById("themeToggle");
const label = document.getElementById("themeLabel");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  label.textContent = toggle.checked ? "Dark" : "Light";
});

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function deletelast() {
  display.value = display.value.slice(0, -1);
}
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (!isNaN(key) || "+-*/.%()".includes(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    event.preventDefault(); // prevent form submissions
    calculate();
  } else if (key === "Backspace") {
    deletelast();
  } else if (key === "Escape") {
    clearDisplay();
  }

});
function calculate() {
  try {
    display.value=eval(display.value);
  } catch {
    display.value = "Error";
  }
}
function insertPi() {
  display.value += Math.PI.toFixed(8); // add pie=3.14
}
