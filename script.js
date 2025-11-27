/* ============================
        PAGE NAVIGATION
============================ */

let currentPage = 1;

function showPage(num) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(p => p.classList.remove("active"));
    currentPage = num;
    pages[currentPage - 1].classList.add("active");
}

function nextPage() {
    const pages = document.querySelectorAll(".page");

    // NEXT dari halaman gift menu → langsung ke gift10
    if (currentPage === 4) {
        showPage(14);
        return;
    }

    if (currentPage < pages.length) {
        showPage(currentPage + 1);
    }
}

function backPage() {
    // BACK dari gift10 → kembali ke gift menu (page 4)
    if (currentPage === 10) {
        showPage(4);
        return;
    }

    if (currentPage > 1) {
        showPage(currentPage - 1);
    }
}

function restart() {
    showPage(1);
}

/* ============================
        AUDIO AUTOPLAY
============================ */

document.addEventListener("click", function () {
    const audio = document.getElementById("bgm");
    if (audio) audio.play().catch(()=>{});
}, { once: true });


/* ============================
        STOP POPUP
============================ */

function stopAction() {
    const popup = document.createElement("div");
    popup.classList.add("stop-popup");
    popup.innerHTML = `
        <h2>HOW DARE YOU 😿</h2>
        <img src="assets/catgun.jpg"/>
        <p>me sad... me cry... me no talk u 😔💔</p>
        <button onclick="this.parentElement.remove()">Okay fine 😭</button>
    `;
    document.body.appendChild(popup);
}



/* ============================
        OPEN GIFT
============================ */

function openGift(num) {
    const gift = event.currentTarget;
    gift.style.animation = "wiggle 0.35s ease";

    setTimeout(() => {
        // Halaman gift dimulai dari 5 → jadi gift1 = page 5
        const targetPage = 4 + num;
        showPage(targetPage);
    }, 300);
}



/* ====================================
        LOVE GENERATOR
==================================== */

const loveMessages = [
  "You’re my peace after long days.",
  "I love the way you talk about your dog.",
  "You make my world feel soft.",
  "Your voice is my comfort sound.",
  "I love everything about you."
];

function generateLove() {
  const el = document.getElementById("generatedText");
  if (!el) return;
  el.textContent = loveMessages[Math.floor(Math.random()*loveMessages.length)];
}



/* ============================
        OPEN-WHEN LETTERS
============================ */

const openWhenTexts = {
  sad: "It's okay to feel sad... I'm here for you, always. 💙",
  angry: "Take a breath — I'm on your side. Ti amo.",
  miss: "I miss you too. Counting the moments until I see you.",
  tired: "Rest now, amore. I'll hold this space for you."
};

function openWhen(key) {
  const out = document.getElementById("openWhenText");
  if (!out) return;
  out.textContent = openWhenTexts[key] || "I love you.";
}



/* ============================
        SPIN WHEEL
============================ */

function spinWheel() {
  const outcomes = ["Free hug", "Cute dog video", "Love note", "Surprise!"];
  const result = outcomes[Math.floor(Math.random() * outcomes.length)];
  const el = document.getElementById("spinResult");
  if (el) el.textContent = "Result: " + result;
}



/* ============================
        CANDLE ANIMATION
============================ */

function blowCandle() {
    const candles = document.querySelectorAll("#gift10 .candle");
    candles.forEach(c => c.classList.add("candle-out"));

    createConfettiBurst();

    const small = document.querySelector("#gift10 .small");
    if (small) {
        const prev = small.textContent;
        small.textContent = "You blew the candles! Wish made ✨";
        setTimeout(()=> small.textContent = prev, 2500);
    }
}

function createConfettiBurst() {
    const colors = ['#ff6b6b','#ffd166','#9be7ff','#a0d995','#c7d7ff','#ff9bb3'];

    for (let i = 0; i < 30; i++) {
        const el = document.createElement("div");
        el.className = "confetti";
        el.style.background = colors[i % colors.length];
        el.style.left = (50 + (Math.random()-0.5)*40) + "%";
        el.style.top = (30 + Math.random()*10) + "%";
        document.body.appendChild(el);

        const fall = 800 + Math.random()*1000;
        el.animate([
            { transform: "translateY(0)", opacity: 1 },
            { transform: `translateY(${600 + Math.random()*200}px)`, opacity: 0 }
        ], { duration: fall });

        setTimeout(()=> el.remove(), fall + 300);
    }
}



/* ============================
        BOUQUET ANIMATION
============================ */

function animateBouquet() {
    const img = document.querySelector("#gift11 .bouquet-img");
    if (!img) return;

    img.classList.add("bouquet-show");

    for (let i = 0; i < 16; i++) {
        const h = document.createElement("div");
        h.className = "heart";
        h.style.left = (window.innerWidth/2 + (Math.random()-0.5)*160) + "px";
        h.style.top = (window.innerHeight*0.45 + (Math.random()-0.5)*40) + "px";

        document.body.appendChild(h);

        const dur = 1600 + Math.random()*1200;

        h.animate([
            { transform: "translateY(0) scale(0.9)", opacity: 1 },
            { transform: `translateY(-${200 + Math.random()*120}px) scale(1.1)`, opacity: 0 }
        ], { duration: dur });

        setTimeout(()=> h.remove(), dur + 100);
    }
}

function openPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function backPageGift() {
  openPage("page4");
}

function nextPageGift() {
  openPage("gift14");
}

function restartPage() {
    openPage("page1")
}

function goBack() {
    window.history.back();
}
