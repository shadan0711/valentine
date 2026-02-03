
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// function to move No button
function moveNoButton() {
    const rect = noBtn.getBoundingClientRect();
  
    // Freeze current position before switching to fixed
    noBtn.style.position = "fixed";
    noBtn.style.left = rect.left + "px";
    noBtn.style.top = rect.top + "px";
  
    // Force browser to register the position (IMPORTANT)
    noBtn.offsetHeight;
  
    const paddingTop = 200;
    const maxX = window.innerWidth - rect.width;
    const maxY = window.innerHeight - rect.height - 20;
  
    const randomX = Math.random() * maxX;
    const randomY = paddingTop + Math.random() * (maxY - paddingTop);
  
    // Now move — this WILL animate
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
  }
  
  

// desktop
noBtn.addEventListener("mouseenter", moveNoButton);

// mobile
noBtn.addEventListener("touchstart", moveNoButton);

yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
      <div style="text-align:center;">
        <h1>Yay! 💖🥰</h1>
        <img 
          src="https://i.pinimg.com/originals/7c/12/fa/7c12fae69e5388431ea18af2a07df3b5.gif"
          style="width:200px; border-radius:12px;"
        >
        <p style="font-size:18px;">You just made my day.</p>
        <p>Happy Valentine’s 💌</p>
      </div>
    `;
  });
  
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
  });
  ;
