// ---<(|=== Завдання 1 ===|)>---

const input = document.getElementById("inputText");
const button = document.getElementById("myButton");

input.addEventListener("input", () => {
  button.textContent = input.value;
});


// ---<(|=== Завдання 2 ===|)>---

const image = document.getElementById("myImage");

image.src = "image2.jpg";


// ---<(|=== Завдання 3 ===|)>---

const link = document.getElementById("myLink");
const img = document.getElementById("linkImage");

link.href = "https://youtube.com";

img.alt = "Опис зображення";


// ---<(|=== Завдання 4 ===|)>---

const firstItem = document.querySelector("#myList li");

firstItem.textContent = "Новий текст";