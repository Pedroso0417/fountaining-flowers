
const canvas = document.getElementById("flowerCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class FlowerParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 15 + 12;
    this.speedX = (Math.random() - 0.5) * 3;
    this.speedY = -Math.random() * 5 - 4; // upward burst
    this.gravity = 0.08;
    this.color = `hsl(${Math.random() * 360}, 70%, 65%)`;
    this.life = 160;
  }

  drawFlower() {
    ctx.save();
    ctx.translate(this.x, this.y);

    // draw 5 curved petals
    for (let i = 0; i < 5; i++) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(this.size, this.size, 0, this.size * 2);
      ctx.quadraticCurveTo(-this.size, this.size, 0, 0);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    // flower center
    ctx.beginPath();
    ctx.arc(0, 0, this.size / 3, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();

    ctx.restore();
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.speedY += this.gravity; // gravity pulls down
    this.life--;
  }
}

const flowers = [];

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.25) {
    // spawn from bottom center
    flowers.push(new FlowerParticle(canvas.width / 2, canvas.height));
  }

  flowers.forEach((flower, index) => {
    flower.update();
    flower.drawFlower();
    if (flower.life <= 0 || flower.y > canvas.height + 50) {
      flowers.splice(index, 1);
    }
  });

  requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
