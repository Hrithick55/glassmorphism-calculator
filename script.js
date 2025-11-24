 const display = document.getElementById("display");

    function append(value) {
  const operators = "+-*/.";
  const last = display.value.slice(-1);

  // Prevent starting with +, *, /
  if (display.value === "" && "+*/".includes(value)) {
    return;
  }

  // Prevent double operators
  if (operators.includes(value) && operators.includes(last)) {
    return;
  }

  display.value += value;
}


    function clearDisplay() {
      display.value = "";
    }

    function calculate() {
      try {
        display.value = eval(display.value);
      } catch (error) {
        display.value = "Error";
      }
    }

    document.addEventListener("keydown", function(event) {
      const key = event.key;
      if (/[0-9\.\+\-\*\/]/.test(key)) {
        append(key);
      } else if (key === "Enter") {
        calculate();
      } else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
      } else if (key.toLowerCase() === "c") {
        clearDisplay();
      }
    });