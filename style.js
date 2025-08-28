document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica para o contador de dias ---
    // Define a data de início do relacionamento
    const startDate = new Date('2022-03-27T00:00:00'); 
    
    // Obtém a data e hora atuais, de forma dinâmica
    const now = new Date();
    
    // Calcula a diferença em milissegundos
    const diffTime = Math.abs(now - startDate);
    
    // Converte a diferença para dias e arredonda para cima
    const targetDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    // Mostra o número de dias no console para verificar se o cálculo está funcionando
    console.log("Número de dias calculados:", targetDays);

    const daysElement = document.getElementById('days');

    function animateCounter(element, start, end, duration) {
        let startTime = null;
        function step(currentTime) {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            element.innerText = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.innerText = end; // Garante que o valor final seja exibido
            }
        }
        requestAnimationFrame(step);
    }

    // Define o valor inicial do contador imediatamente (se a animação falhar, o número ainda será exibido)
    daysElement.innerText = targetDays;

    // Inicia a animação do contador de dias
    animateCounter(daysElement, 0, targetDays, 1500);

    const giftButton = document.getElementById('gift-button');
    const surpriseMessage = document.getElementById('surprise-message');

    giftButton.addEventListener('click', () => {
        surpriseMessage.classList.remove('hidden');
        surpriseMessage.classList.add('fade-in-active');
        giftButton.style.display = 'none';
    });

    // --- Lógica para a animação de esferas de neon ---
    const canvas = document.getElementById('neonCanvas');
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const colors = ['#81d4fa', '#ff8a80', '#e57373', '#ffcdd2', '#ffab00', '#c8e6c9'];

    class Sphere {
        constructor(x, y, radius, color) {
            this.x = x;
            this.y = y;
            this.radius = radius;
            this.color = color;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.alpha = 0.8;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
            ctx.fill();
            ctx.shadowColor = this.color;
            ctx.shadowBlur = this.radius * 2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
                this.vx *= -1;
            }
            if (this.y - this.radius < 0 || this.y + this.y > canvas.height) {
                this.vy *= -1;
            }

            this.alpha -= 0.001;
            if (this.alpha < 0.1) {
                this.alpha = 0.8;
            }
        }
    }

    let spheres = [];

    function generateSpheresForText() {
        const letterPositions = {
            'I': { x: 0.2, y: 0.4 },
            'L': { x: 0.35, y: 0.45 },
            'O': { x: 0.45, y: 0.4 },
            'V': { x: 0.55, y: 0.45 },
            'E': { x: 0.65, y: 0.4 },
            'Y': { x: 0.75, y: 0.45 },
            'U': { x: 0.85, y: 0.4 }
        };

        const sphereCount = 500;
        const radius = 2;

        for (let i = 0; i < sphereCount; i++) {
            const letter = Object.keys(letterPositions)[Math.floor(Math.random() * 7)];
            const pos = letterPositions[letter];
            const x = pos.x * canvas.width + (Math.random() - 0.5) * 50;
            const y = pos.y * canvas.height + (Math.random() - 0.5) * 50;
            const color = colors[Math.floor(Math.random() * colors.length)];
            spheres.push(new Sphere(x, y, radius, color));
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.shadowBlur = 0;

        spheres.forEach(sphere => {
            sphere.update();
            sphere.draw();
        });

        requestAnimationFrame(animate);
    }
    
    generateSpheresForText();
    animate();
});