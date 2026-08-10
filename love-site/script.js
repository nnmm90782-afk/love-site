// =============================
// LOVE QUOTES
// =============================

const quotes = [
  "«Ты появилась в моей жизни и сделала её красивее.»",

  "«Если бы мне пришлось выбирать тебя снова — я бы выбрал тебя ещё быстрее.»",

  "«Ты — человек, рядом с которым хочется остановить время.»",

  "«Мне не нужен идеальный мир. Мне достаточно мира, в котором есть ты.»",

  "«Каждый день я нахожу новую причину любить тебя ещё сильнее.»",

  "«Ты не просто часть моей жизни. Ты — её самая красивая часть.»",

  "«Моё любимое место — рядом с тобой.»",
];

let quoteIndex = 0;

const quoteElement = document.getElementById("quote");

setInterval(() => {
  quoteIndex++;

  if (quoteIndex >= quotes.length) {
    quoteIndex = 0;
  }

  quoteElement.style.opacity = "0";

  setTimeout(() => {
    quoteElement.textContent = quotes[quoteIndex];

    quoteElement.style.opacity = "1";
  }, 400);
}, 4000);

// =============================
// SCROLL TO PHOTOS
// =============================

function scrollToPhotos() {
  document.getElementById("photos").scrollIntoView({
    behavior: "smooth",
  });
}

// =============================
// SEND WISH TO WHATSAPP
// =============================

function sendWish() {
  const input = document.getElementById("wishInput");

  const error = document.getElementById("wishError");

  const wish = input.value.trim();

  if (!wish) {
    error.textContent = "Сначала напиши своё желание ❤️";

    return;
  }

  error.textContent = "";

  /*
        ЗАМЕНИ НОМЕР НА СВОЙ.

        Формат:
        код страны + номер

        Например:
        996XXXXXXXXX
    */

  const myPhone = "996551585788";

  const message = `❤️ Новое желание от моей любимой:\n\n${wish}\n\nЯ обязательно постараюсь его исполнить ❤️`;

  const whatsappURL = `https://wa.me/${myPhone}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

  input.value = "";
}

// =============================
// FALLING HEARTS
// =============================

function createHeart() {
  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = Math.random() > 0.5 ? "❤️" : "♡";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = Math.random() * 20 + 10 + "px";

  heart.style.animationDuration = Math.random() * 4 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 500);
