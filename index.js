// -------------------------------------------------------------
// Starry Parallax & Sparkles Canvas
// -------------------------------------------------------------
class StarrySky {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetMouseX = 0;
        this.targetMouseY = 0;

        this.init();
        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    }

    init() {
        this.resize();
        for (let i = 0; i < 70; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 1.5 + 0.5,
                twinkleSpeed: 0.01 + Math.random() * 0.02,
                opacity: Math.random(),
                dir: Math.random() > 0.5 ? 1 : -1
            });
        }
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    handleMouseMove(e) {
        this.targetMouseX = (e.clientX - window.innerWidth / 2) * 0.04;
        this.targetMouseY = (e.clientY - window.innerHeight / 2) * 0.04;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Smooth mouse parallax
        this.mouseX += (this.targetMouseX - this.mouseX) * 0.08;
        this.mouseY += (this.targetMouseY - this.mouseY) * 0.08;

        // Render stars
        this.stars.forEach(star => {
            star.opacity += star.twinkleSpeed * star.dir;
            if (star.opacity >= 1) {
                star.opacity = 1;
                star.dir = -1;
            } else if (star.opacity <= 0.1) {
                star.opacity = 0.1;
                star.dir = 1;
            }

            const starX = (star.x + this.mouseX) % this.canvas.width;
            const starY = (star.y + this.mouseY) % this.canvas.height;

            this.ctx.fillStyle = `rgba(255, 224, 136, ${star.opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(starX < 0 ? starX + this.canvas.width : starX, 
                         starY < 0 ? starY + this.canvas.height : starY, 
                         star.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Rising golden sparkles
        if (Math.random() < 0.08) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: this.canvas.height + 10,
                speedY: -(0.4 + Math.random() * 1.2),
                speedX: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 1.8 + 0.8,
                opacity: 1,
                decay: 0.004 + Math.random() * 0.008
            });
        }

        this.particles.forEach((p, idx) => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.opacity -= p.decay;

            if (p.opacity <= 0) {
                this.particles.splice(idx, 1);
                return;
            }

            this.ctx.fillStyle = `rgba(233, 195, 73, ${p.opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(p.x + this.mouseX * 0.4, p.y + this.mouseY * 0.4, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// -------------------------------------------------------------
// Interactive Confetti Cannon
// -------------------------------------------------------------
class ConfettiCannon {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.active = false;
        
        window.addEventListener('resize', () => this.resize());
        this.resize();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    burst(count = 90) {
        this.active = true;
        this.particles = [];
        const colors = ['#ffe088', '#e9c349', '#735c00', '#b0f0d6', '#064e3b', '#ffffff'];
        
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: this.canvas.width / 2,
                y: this.canvas.height + 20,
                vx: (Math.random() - 0.5) * 12,
                vy: -(Math.random() * 12 + 14),
                rotation: Math.random() * Math.PI * 2,
                rSpeed: (Math.random() - 0.5) * 0.15,
                size: Math.random() * 6 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                shape: Math.random() > 0.85 ? 'sheep' : (Math.random() > 0.5 ? 'star' : 'circle'),
                gravity: 0.35
            });
        }
        
        this.animate();
    }

    animate() {
        if (!this.active) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        let alive = false;
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.rotation += p.rSpeed;
            
            if (p.y < this.canvas.height) {
                alive = true;
            }
            
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation);
            this.ctx.fillStyle = p.color;
            
            if (p.shape === 'star') {
                this.ctx.beginPath();
                for (let i = 0; i < 5; i++) {
                    this.ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * p.size,
                                   -Math.sin((18 + i * 72) * Math.PI / 180) * p.size);
                    this.ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * (p.size/2),
                                   -Math.sin((54 + i * 72) * Math.PI / 180) * (p.size/2));
                }
                this.ctx.closePath();
                this.ctx.fill();
            } else if (p.shape === 'sheep') {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                this.ctx.arc(p.size * 0.6, -p.size * 0.2, p.size * 0.5, 0, Math.PI * 2);
                this.ctx.arc(-p.size * 0.6, -p.size * 0.2, p.size * 0.5, 0, Math.PI * 2);
                this.ctx.closePath();
                this.ctx.fill();
            } else {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            }
            this.ctx.restore();
        });
        
        if (alive) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.active = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// -------------------------------------------------------------
// Interactive Core Initialization
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    new StarrySky('particle-canvas');
    const confetti = new ConfettiCannon('confetti-canvas');
    window.confetti = confetti;

    // Auto confetti burst on load for visual celebration
    setTimeout(() => {
        confetti.burst(100);
    }, 1200);

    // Parallax mouse movement on the background wrapper
    document.addEventListener('mousemove', (e) => {
        const background = document.getElementById('bg-image-wrapper');
        if (!background) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 15;
        const y = (e.clientY / window.innerHeight - 0.5) * 15;
        background.style.transform = `translate(${x}px, ${y}px) scale(1.08)`;
    });
});
