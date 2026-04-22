const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* ---------------- GAME STATE ---------------- */
let score = 0;
let gameRunning = false;

/* ---------------- PLAYER ---------------- */
const player = {
  x: canvas.width / 2,
  y: canvas.height - 100,
  w: 40,
  h: 40,
  speed: 7
};

/* ---------------- BULLETS ---------------- */
let bullets = [];

/* ---------------- OBSTACLES ---------------- */
let obstacles = [];

/* ---------------- INPUT ---------------- */
let keys = {};

/* Keyboard controls */
window.addEventListener("keydown", (e) => keys[e.key] = true);
window.addEventListener("keyup", (e) => keys[e.key] = false);

/* ---------------- GAME START ---------------- */
function startGame() {
  score = 0;
  bullets = [];
  obstacles = [];
  gameRunning = true;
  loop();
}

/* ---------------- UPDATE ---------------- */
function update() {

  /* Player movement */
  if (keys["ArrowLeft"]) player.x -= player.speed;
  if (keys["ArrowRight"]) player.x += player.speed;

  /* Boundaries */
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

  /* Shooting */
  if (keys[" "]) {
    bullets.push({
      x: player.x + 18,
      y: player.y,
      w: 4,
      h: 10,
      speed: 10
    });
    keys[" "] = false;
  }

  /* Bullets move */
  bullets.forEach(b => b.y -= b.speed);

  bullets = bullets.filter(b => b.y > 0);

  /* Obstacles spawn */
  if (Math.random() < 0.02) {
    obstacles.push({
      x: Math.random() * canvas.width,
      y: -20,
      w: 40,
      h: 40,
      speed: 3 + Math.random() * 3
    });
  }

  /* Move obstacles */
  obstacles.forEach(o => o.y += o.speed);

  /* Collision detection */
  obstacles.forEach((o, oi) => {

    /* Player collision */
    if (
      player.x < o.x + o.w &&
      player.x + player.w > o.x &&
      player.y < o.y + o.h &&
      player.y + player.h > o.y
    ) {
      gameRunning = false;
      alert("Game Over! Score: " + score);
    }

    /* Bullet collision */
    bullets.forEach((b, bi) => {
      if (
        b.x < o.x + o.w &&
        b.x + b.w > o.x &&
        b.y < o.y + o.h &&
        b.y + b.h > o.y
      ) {
        obstacles.splice(oi, 1);
        bullets.splice(bi, 1);
        score += 10;
      }
    });
  });

  document.getElementById("score").innerText = "Score: " + score;
}

/* ---------------- DRAW ---------------- */
function draw() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  /* Player (Jet) */
  ctx.fillStyle = "cyan";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  /* Bullets */
  ctx.fillStyle = "yellow";
  bullets.forEach(b => {
    ctx.fillRect(b.x, b.y, b.w, b.h);
  });

  /* Obstacles */
  ctx.fillStyle = "red";
  obstacles.forEach(o => {
    ctx.fillRect(o.x, o.y, o.w, o.h);
  });
}

/* ---------------- LOOP ---------------- */
function loop() {
  if (!gameRunning) return;

  update();
  draw();

  requestAnimationFrame(loop);
}

/* Resize fix */
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});