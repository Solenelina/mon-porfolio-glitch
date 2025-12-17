document.addEventListener("DOMContentLoaded", function () {

    // ------------------------------
    // 1. STATE MANAGEMENT
    // ------------------------------
    const body = document.body;
    const triggerBtn = document.getElementById('trigger-btn');
    const titles = document.querySelectorAll('.section-title, .name, .title');

    window.toggleGlitch = function () {
        if (body.classList.contains('mode-normal')) {
            // ACTIVATE GLITCH
            body.classList.remove('mode-normal');
            body.classList.add('mode-glitch');

            // Add glitch effects to titles
            titles.forEach(title => {
                title.classList.add('glitch-active');
                // Scramble text initially
                scrambleText(title);
            });

            // Start Matrix Rain
            startMatrix();

        } else {
            // DEACTIVATE GLITCH (Back to Normal)
            body.classList.remove('mode-glitch');
            body.classList.add('mode-normal');

            // Remove effects
            titles.forEach(title => {
                title.classList.remove('glitch-active');
                // Reset text (optional, but CSS handles content usually)
            });

            // Stop Matrix
            stopMatrix();
        }
    };

    // ------------------------------
    // 2. TEXT SCRAMBLER
    // ------------------------------
    const chars = '!<>-_\\/[]{}—=+*^?#________';

    function scrambleText(element) {
        const originalText = element.innerText;
        let iteration = 0;

        const interval = setInterval(() => {
            element.innerText = originalText
                .split("")
                .map((letter, index) => {
                    if (index < iteration) {
                        return originalText[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");

            if (iteration >= originalText.length) {
                clearInterval(interval);
            }

            iteration += 1 / 3;
        }, 30);
    }

    // ------------------------------
    // 3. MATRIX RAIN (Canvas)
    // ------------------------------
    const canvas = document.getElementById('glitch-canvas');
    const ctx = canvas.getContext('2d');
    let matrixInterval;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    const alphabet = katakana + latin + nums;

    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const drops = [];
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }

    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#0F0'; // Green text
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
                drops[i] = 0;

            drops[i]++;
        }
    }

    function startMatrix() {
        if (!matrixInterval) {
            matrixInterval = setInterval(drawMatrix, 30);
        }
    }

    function stopMatrix() {
        clearInterval(matrixInterval);
        matrixInterval = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    // Handle Resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

});
