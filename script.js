document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("inputb");
  const buttons = document.querySelectorAll("button");

  if (!input || buttons.length === 0) {
    return;
  }

  let expression = "";

  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const value = event.currentTarget.textContent.trim();

      if (value === "AC") {
        expression = "";
        input.value = "";
        return;
      }

      if (value === "DEL") {
        expression = expression.slice(0, -1);
        input.value = expression;
        return;
      }

      if (value === "=") {
        try {
          expression = eval(expression).toString();
          input.value = expression;
        } catch (error) {
          expression = "";
          input.value = "Error";
        }
        return;
      }

      expression += value;
      input.value = expression;
    });
  });
});
