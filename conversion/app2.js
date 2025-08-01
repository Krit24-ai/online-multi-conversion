const units = {
    length: {
    meter: 1,
    centimeter:0.01,
    millimeter:0.001,
    kilometer: 1000,
    inch: 0.0254,
    foot: 0.3048,
    mile: 1609.34
  },
  weight: {
    kilogram: 1,
    ton:100,
    metricton:1000,
    gram: 0.001,
    pound: 0.453592,
    ounce: 0.0283495
  },
  temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

function loadUnits() {
  const type = document.getElementById("conversionType").value;
  const from = document.getElementById("fromUnit");
  const to = document.getElementById("toUnit");
  const converter = document.getElementById("converter");

  from.innerHTML = "";
  to.innerHTML = "";

  if (!type) {
    converter.style.display = "none";
    return;
  }

  converter.style.display = "block";

  let options = [];

  if (type === "temperature") {
    options = units.temperature;
  } else {
    options = Object.keys(units[type]);
  }

  options.forEach(unit => {
    const option1 = new Option(unit, unit);
    const option2 = new Option(unit, unit);
    from.add(option1);
    to.add(option2);
  });
}

function convert() {
  const type = document.getElementById("conversionType").value;
  const from = document.getElementById("fromUnit").value;
  const to = document.getElementById("toUnit").value;
  const value = parseFloat(document.getElementById("inputValue").value);
  const result = document.getElementById("result");

  if (isNaN(value)) {
    result.innerText = "Please enter a valid number.";
    return;
  }

  if (type === "temperature") {
    result.innerText = `${value} ${from} = ${convertTemperature(value, from, to).toFixed(2)} ${to}`;
  } else {
    const baseValue = value * units[type][from];
    const convertedValue = baseValue / units[type][to];
    result.innerText = `${value} ${from} = ${convertedValue.toFixed(4)} ${to}`;
  }
}

function convertTemperature(val, from, to) {
  let celsius;
  switch (from) {
    case "Celsius": celsius = val; break;
    case "Fahrenheit": celsius = (val - 32) * 5 / 9; break;
    case "Kelvin": celsius = val - 273.15; break;
  }
  switch (to) {
    case "Celsius": return celsius;
    case "Fahrenheit": return (celsius * 9 / 5) + 32;
    case "Kelvin": return celsius + 273.15;
  }
}