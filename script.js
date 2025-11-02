// Select Elements
const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Calculator Logic
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      result.value = "";
    } else if (button.classList.contains("delete")) {
      result.value = result.value.slice(0, -1);
    } else if (button.classList.contains("equal")) {
      try {
        result.value = eval(result.value) || "";
      } catch {
        result.value = "Error";
      }
    } else {
      result.value += value;
    }
  });
});

// Dark/Light Mode Toggle
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  themeToggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});
