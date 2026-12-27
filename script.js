
/* FLOATING HEARTS */

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart-particle";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 17) + "px";
  heart.style.animationDuration = (8 + Math.random() * 7) + "s";

  heart.style.color =
    Math.random() > 0.5 ? "#e9a9c1" : "#d6b8f1";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 16000);
}

setInterval(createHeart, 850);


/* OPEN FIRST LETTER */

function openFirstPage() {
  document.getElementById("opening").style.display = "none";

  const firstPage = document.getElementById("firstPage");

  firstPage.style.display = "block";

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
}


/* OPEN ENVELOPE AND REVEAL SECOND PAGE */

let envelopeOpened = false;

function openSecondPage() {
  if (envelopeOpened) return;

  envelopeOpened = true;

  const envelope = document.getElementById("envelopeButton");

  envelope.classList.add("open");

  setTimeout(() => {
    const firstPage = document.getElementById("firstPage");
    const secondPage = document.getElementById("secondPage");

    firstPage.style.display = "none";
    secondPage.style.display = "block";

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }, 1200);
}
