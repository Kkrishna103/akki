const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const hearts = document.querySelector(".hearts");

let yesScale = 1;

// NO button runs away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 260 - 130;
  const y = Math.random() * 140 - 70;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  yesScale += 0.12;
  yesBtn.style.transform = `scale(${yesScale})`;
});

// YES click screen
yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      background:linear-gradient(135deg,#ffafcc,#ffc8dd);
      font-family:Poppins,sans-serif;
      text-align:center;
    ">
      <h1 style="font-size:42px">💖 thats my girl heheheh 💖</h1>
      <p style="font-size:18px">
        ni life lo thisukna manchi decision 😌<br>
        screen shot thisukoni save chesuko mi future pillalaki chupiyali ga😉
      </p>
    </div>
  `;
});

// Floating hearts
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 300);