const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const jumpSound = document.getElementById('jumpSound');
const gameOverSound = document.getElementById('gameOverSound');

let player, obstacles, score, gameActive, gravity, jumpPower, obstacleSpeed, groundY;
const PLAYER_SIZE = 36;

function resetGame() {
  score = 0;
  gameActive = true;
  gravity = 0.9;
  jumpPower = -14;
  obstacleSpeed = 4;
  groundY = canvas.height - 60;
  player = {
    x: 40,
    y: groundY,
    vy: 0,
    onGround: true
  };
  obstacles = [
    { x: canvas.width + 200, width: 32, height: 48 }
  ];
  document.getElementById('scoreValue').textContent = score;
  document.getElementById('gameOver').style.display = 'none';
  document.getElementById('retryBtn').style.display = 'none';
  document.getElementById('startBtn').style.display = 'none';
}

function drawPlayer() {
  ctx.save();
  ctx.fillStyle = "#4ff";
  ctx.beginPath();
  ctx.arc(player.x + PLAYER_SIZE/2, player.y + PLAYER_SIZE/2, PLAYER_SIZE/2, 0, Math.PI*2);
  ctx.fill();
  ctx.restore();
}

function drawObstacles() {
  ctx.save();
  ctx.fillStyle = "#f43";
  obstacles.forEach(obs => {
    ctx.fillRect(obs.x, groundY + PLAYER_SIZE/2 - obs.height, obs.width, obs.height);
  });
  ctx.restore();
}

function drawGround() {
  ctx.save();
  ctx.fillStyle = "#3fd18c";
  ctx.fillRect(0, groundY + PLAYER_SIZE/2, canvas.width, 60);
  ctx.restore();
}

function updateObstacles() {
  for (let obs of obstacles) {
    obs.x -= obstacleSpeed;
    if (obs.x + obs.width < 0) {
      obs.x = canvas.width + Math.random()*120;
      obs.height = 34 + Math.random()*30;
      score++;
      document.getElementById('scoreValue').textContent = score;
      if (score % 10 === 0) obstacleSpeed += 0.6; // Zorluk artsın
    }
    // Çarpışma kontrolü
    if (
      player.x + PLAYER_SIZE > obs.x &&
      player.x < obs.x + obs.width &&
      player.y + PLAYER_SIZE > groundY + PLAYER_SIZE/2 - obs.height
    ) {
      endGame();
    }
  }
}

function jump() {
  if (player.onGround && gameActive) {
    player.vy = jumpPower;
    player.onGround = false;
    jumpSound.currentTime = 0;
    jumpSound.play();
  }
}

function handleInput(e) {
  if (e.type === "touchstart" || e.code === "Space" || e.button === 0) {
    jump();
  }
}

function updatePlayer() {
  player.vy += gravity;
  player.y += player.vy;
  if (player.y > groundY) {
    player.y = groundY;
    player.vy = 0;
    player.onGround = true;
  }
}

function endGame() {
  gameActive = false;
  gameOverSound.play();
  document.getElementById('finalScore').textContent = score;
  document.getElementById('gameOver').style.display = 'block';
  document.getElementById('retryBtn').style.display = 'inline-block';
  // Skoru API'ye gönder
  sendScoreToAPI(score);
  // Skor tablosunu güncelle
  addToLeaderboard(score);
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGround();
  drawPlayer();
  drawObstacles();
  updatePlayer();
  if (gameActive) {
    updateObstacles();
    requestAnimationFrame(gameLoop);
  }
}

document.getElementById('startBtn').onclick = () => {
  resetGame();
  gameLoop();
};
document.getElementById('retryBtn').onclick = () => {
  resetGame();
  gameLoop();
};
// Mobil ve klavye kontrolleri
canvas.addEventListener('touchstart', handleInput);
window.addEventListener('keydown', handleInput);
canvas.addEventListener('mousedown', handleInput);
