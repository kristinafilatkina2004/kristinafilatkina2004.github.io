// Кнопка меняет основной акцентный цвет сайта
const colorBtn = document.getElementById("colorBtn");
const root = document.documentElement;

colorBtn.addEventListener("click", () => {
  const newColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  root.style.setProperty("--accent", newColor);
  colorBtn.style.backgroundColor = newColor;
  document.querySelectorAll("a, .job h3").forEach(el => {
    el.style.color = newColor;
  });
});
