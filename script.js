function redirectWhatsApp() {
  const phone = "67984567185"; // TROQUE PELO NÚMERO REAL
  const message = "Olá, vim pelo site e gostaria de agendar uma avaliação!";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

/* CONTADOR ANIMADO */
let count = 0;
const target = 1000;
const counter = document.getElementById("counter");

const interval = setInterval(() => {
  if (count < target) {
    count++;
    counter.innerText = count;
  } else {
    clearInterval(interval);
  }
}, 20);