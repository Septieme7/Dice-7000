const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

class Dice {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = 30 + Math.random() * 40;
        this.speedX = -0.5 + Math.random();
        this.speedY = -0.5 + Math.random();
        this.angle = Math.random() * 360;
        this.spin = Math.random() * 2 - 1;
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle * Math.PI / 180);
        ctx.fillStyle = 'rgba(255, 215, 0, 0.7)';
        ctx.strokeStyle = '#ff6b00';
        ctx.lineWidth = 3;
        ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        ctx.strokeRect(-this.size/2, -this.size/2, this.size, this.size);
        ctx.restore();
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.angle += this.spin;
        if(this.x < -this.size) this.x = width + this.size;
        if(this.x > width + this.size) this.x = -this.size;
        if(this.y < -this.size) this.y = height + this.size;
        if(this.y > height + this.size) this.y = -this.size;
    }
}

const dices = [];
for(let i=0; i<25; i++) dices.push(new Dice());

function animate() {
    ctx.clearRect(0,0,width,height);
    dices.forEach(d=>{ d.update(); d.draw(); });
    requestAnimationFrame(animate);
}
animate();
