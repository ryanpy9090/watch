const games = [
    { id: 'dodge', name: 'Asteroid Dodge', icon: '☄️', color: '#ff4d4d' },
    { id: 'reflex', name: 'Reflex Test', icon: '⚡', color: '#4dff88' },
    { id: 'math', name: 'Quick Math', icon: '➕', color: '#4da6ff' },
    { id: 'count', name: 'Speed Tapper', icon: '🔘', color: '#ffcc00' },
    { id: 'memory', name: 'Memory Grid', icon: '🧩', color: '#da4dff' },
    { id: 'color', name: 'Color Match', icon: '🎨', color: '#ff4d94' },
    { id: 'balance', name: 'Tiler', icon: '⚖️', color: '#00ccff' },
    { id: 'snake', name: 'Mini Snake', icon: '🐍', color: '#aaff00' },
    { id: 'clicker', name: 'Core Tap', icon: '💎', color: '#ffffff' },
    { id: 'zen', name: 'Zen Breath', icon: '🧘', color: '#8888ff' },
    { id: 'dash', name: 'Dash', icon: '📐', color: '#ecc94b' }
];

const launcher = document.getElementById('launcher');
const gameView = document.getElementById('game-view');
const gameList = document.getElementById('game-list');
const gameContainer = document.getElementById('game-container');
const backBtn = document.getElementById('back-btn');
const clockDisplay = document.getElementById('clock');

let currentGame = null;
let gameLoop = null;

// Update Clock
function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    if (clockDisplay) clockDisplay.innerText = `${hh}:${mm}`;
}
setInterval(updateClock, 1000);
updateClock();

// Initialize Launcher
function initLauncher() {
    gameList.innerHTML = '';
    games.forEach(game => {
        const item = document.createElement('div');
        item.className = 'game-item';
        item.style.borderLeft = `4px solid ${game.color}`;
        item.innerHTML = `
            <div class="game-icon">${game.icon}</div>
            <div class="game-info">
                <h3>${game.name}</h3>
            </div>
        `;
        item.onclick = () => launchGame(game.id);
        gameList.appendChild(item);
    });
}

function launchGame(id) {
    launcher.classList.remove('active');
    gameView.classList.add('active');
    gameContainer.innerHTML = '';

    switch (id) {
        case 'dodge': startDodge(); break;
        case 'reflex': startReflex(); break;
        case 'math': startMath(); break;
        case 'count': startCount(); break;
        case 'memory': startMemory(); break;
        case 'color': startColor(); break;
        case 'balance': startBalance(); break;
        case 'snake': startSnake(); break;
        case 'clicker': startClicker(); break;
        case 'zen': startZen(); break;
        case 'dash': startDash(); break;
    }
}

function exitGame() {
    if (gameLoop) clearInterval(gameLoop);
    gameContainer.innerHTML = '';
    gameView.classList.remove('active');
    launcher.classList.add('active');
}

backBtn.onclick = exitGame;

// --- GAME IMPLEMENTATIONS ---

// 1. Dodge
function startDodge() {
    const canvas = document.createElement('canvas');
    canvas.width = 300; canvas.height = 300;
    gameContainer.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let player = { x: 150, y: 250, r: 10 };
    let obstacles = [];
    let score = 0;
    let gameOver = false;

    canvas.ontouchmove = (e) => {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        player.x = touch.clientX - rect.left;
        player.y = touch.clientY - rect.top;
    };

    gameLoop = setInterval(() => {
        if (gameOver) return;
        ctx.clearRect(0, 0, 300, 300);

        // Player
        ctx.fillStyle = '#00f2ff';
        ctx.beginPath();
        ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
        ctx.fill();

        // Obstacles
        if (Math.random() < 0.05) obstacles.push({ x: Math.random() * 300, y: -20, r: 10 + Math.random() * 15 });

        obstacles.forEach((ob, i) => {
            ob.y += 3;
            ctx.fillStyle = '#ff4d4d';
            ctx.beginPath();
            ctx.arc(ob.x, ob.y, ob.r, 0, Math.PI * 2);
            ctx.fill();

            // Collision
            const dx = ob.x - player.x;
            const dy = ob.y - player.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < ob.r + player.r) gameOver = true;
        });

        obstacles = obstacles.filter(ob => ob.y < 320);
        score++;

        ctx.fillStyle = 'white';
        ctx.fillText(`Score: ${Math.floor(score / 10)}`, 10, 20);

        if (gameOver) {
            ctx.fillStyle = 'white';
            ctx.font = '20px Outfit';
            ctx.fillText('GAME OVER', 100, 150);
            clearInterval(gameLoop);
        }
    }, 1000 / 60);
}

// 2. Reflex Test
function startReflex() {
    gameContainer.innerHTML = '<div id="reflex-box" style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: red; cursor: pointer;">WAIT...</div>';
    const box = document.getElementById('reflex-box');
    let startTime;
    let timeout = setTimeout(() => {
        box.style.background = '#4dff88';
        box.innerText = 'TAP!';
        startTime = Date.now();
    }, 1000 + Math.random() * 3000);

    box.onclick = () => {
        if (!startTime) {
            clearTimeout(timeout);
            box.innerText = 'TOO SOON!';
            setTimeout(startReflex, 1000);
        } else {
            const diff = Date.now() - startTime;
            box.style.background = '#1a1a1a';
            box.innerHTML = `<div class="score-display">${diff}ms</div><button class="btn-game" onclick="startReflex()">AGAIN</button>`;
            startTime = null;
        }
    };
}

// 3. Quick Math
function startMath() {
    const a = Math.floor(Math.random() * 20);
    const b = Math.floor(Math.random() * 20);
    const op = Math.random() > 0.5 ? '+' : '-';
    const ans = op === '+' ? a + b : a - b;

    // 3 Options
    const options = [ans, ans + Math.floor(Math.random() * 5 + 1), ans - Math.floor(Math.random() * 5 + 1)].sort(() => Math.random() - 0.5);

    gameContainer.innerHTML = `
        <div style="font-size: 1.5rem; margin-bottom: 20px;">${a} ${op} ${b} = ?</div>
        <div style="display: flex; flex-direction: column; gap: 10px; width: 80%;">
            ${options.map(opt => `<button class="btn-game" onclick="checkMath(${opt}, ${ans})">${opt}</button>`).join('')}
        </div>
    `;
}

window.checkMath = (choice, correct) => {
    if (choice === correct) {
        gameContainer.innerHTML = '<div style="color: #4dff88; font-size: 2rem;">✓</div>';
        setTimeout(startMath, 500);
    } else {
        gameContainer.innerHTML = '<div style="color: #ff4d4d; font-size: 2rem;">✗</div>';
        setTimeout(startMath, 1000);
    }
};

// 4. Speed Tapper
function startCount() {
    let count = 0;
    const target = 20;
    const start = Date.now();

    gameContainer.innerHTML = `
        <div id="tap-count" class="score-display">0</div>
        <div style="font-size: 0.8rem; margin-bottom: 15px;">Tap 20 times!</div>
        <button class="btn-game" id="tap-btn" style="width: 100px; height: 100px; border-radius: 50%;">TAP</button>
    `;

    document.getElementById('tap-btn').onclick = () => {
        count++;
        document.getElementById('tap-count').innerText = count;
        if (count >= target) {
            const time = ((Date.now() - start) / 1000).toFixed(2);
            gameContainer.innerHTML = `<div class="score-display">${time}s</div><div style="margin-bottom: 10px;">Great speed!</div><button class="btn-game" onclick="startCount()">RETRY</button>`;
        }
    };
}

// 5. Memory Grid
function startMemory() {
    const colors = ['#ff4d4d', '#4dff88', '#4da6ff', '#ffcc00'];
    const sequence = [];
    for (let i = 0; i < 3; i++) sequence.push(Math.floor(Math.random() * 4));

    gameContainer.innerHTML = '<div id="mem-msg">Watch...</div><div class="grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">' +
        colors.map((c, i) => `<div id="box-${i}" style="width: 60px; height: 60px; background: ${c}; opacity: 0.3; border-radius: 10px;"></div>`).join('') + '</div>';

    let step = 0;
    const playSeq = setInterval(() => {
        const box = document.getElementById(`box-${sequence[step]}`);
        box.style.opacity = '1';
        setTimeout(() => box.style.opacity = '0.3', 400);
        step++;
        if (step >= sequence.length) {
            clearInterval(playSeq);
            setTimeout(enableInput, 500);
        }
    }, 800);

    function enableInput() {
        document.getElementById('mem-msg').innerText = 'Your turn!';
        let userStep = 0;
        colors.forEach((_, i) => {
            const box = document.getElementById(`box-${i}`);
            box.style.opacity = '1';
            box.onclick = () => {
                if (i === sequence[userStep]) {
                    userStep++;
                    if (userStep === sequence.length) {
                        gameContainer.innerHTML = '<div style="color: #4dff88; font-size: 2rem;">PERFECT</div><button class="btn-game" onclick="startMemory()">PLAY AGAIN</button>';
                    }
                } else {
                    gameContainer.innerHTML = '<div style="color: #ff4d4d; font-size: 2rem;">WRONG</div><button class="btn-game" onclick="startMemory()">RETRY</button>';
                }
            };
        });
    }
}

// 6. Color Match
function startColor() {
    const colorNames = ['RED', 'GREEN', 'BLUE', 'YELLOW'];
    const codes = ['#ff4d4d', '#4dff88', '#4da6ff', '#ffcc00'];

    const textIdx = Math.floor(Math.random() * 4);
    const colorIdx = Math.floor(Math.random() * 4);
    const matches = textIdx === colorIdx;

    gameContainer.innerHTML = `
        <div style="font-size: 0.8rem; margin-bottom: 5px;">Does the color match the word?</div>
        <div style="font-size: 2.5rem; font-weight: bold; color: ${codes[colorIdx]}; margin-bottom: 20px;">${colorNames[textIdx]}</div>
        <div style="display: flex; gap: 20px;">
            <button class="btn-game" style="background: #4dff88;" onclick="checkMatch(true, ${matches})">YES</button>
            <button class="btn-game" style="background: #ff4d4d;" onclick="checkMatch(false, ${matches})">NO</button>
        </div>
    `;

    window.checkMatch = (choice, correct) => {
        if (choice === correct) startColor();
        else {
            gameContainer.innerHTML = '<div style="color: #ff4d4d; font-size: 2rem;">MISS</div><button class="btn-game" onclick="startColor()">RETRY</button>';
        }
    };
}

// 7. Balance (Tiler)
function startBalance() {
    let angle = 0;
    let vel = 0;
    gameContainer.innerHTML = '<div id="bar" style="width: 150px; height: 10px; background: #00ccff; border-radius: 5px;"></div><p style="margin-top:20px; font-size: 0.7rem;">Tap left/right to balance</p>';
    const bar = document.getElementById('bar');

    const btnLeft = document.createElement('div');
    btnLeft.style = 'position: absolute; left: 0; width: 50%; height: 100%;';
    btnLeft.onclick = () => vel -= 0.5;

    const btnRight = document.createElement('div');
    btnRight.style = 'position: absolute; right: 0; width: 50%; height: 100%;';
    btnRight.onclick = () => vel += 0.5;

    gameContainer.appendChild(btnLeft);
    gameContainer.appendChild(btnRight);

    gameLoop = setInterval(() => {
        vel += (Math.random() - 0.5) * 0.1; // Random drift
        angle += vel;
        bar.style.transform = `rotate(${angle}deg)`;

        if (Math.abs(angle) > 60) {
            clearInterval(gameLoop);
            gameContainer.innerHTML = '<div style="color: #ff4d4d; font-size: 1.5rem;">TOILTED!</div><button class="btn-game" onclick="startBalance()">RESET</button>';
        }
    }, 30);
}

// 8. Mini Snake
function startSnake() {
    const canvas = document.createElement('canvas');
    canvas.width = 200; canvas.height = 200;
    canvas.style.background = '#111';
    canvas.style.borderRadius = '10px';
    gameContainer.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let snake = [{ x: 10, y: 10 }];
    let food = { x: 15, y: 15 };
    let dx = 1, dy = 0;
    let nextDx = 1, nextDy = 0;

    // Simple controls for watch: cycle direction
    canvas.onclick = () => {
        if (dx === 1) { dx = 0; dy = 1; }
        else if (dy === 1) { dx = -1; dy = 0; }
        else if (dx === -1) { dx = 0; dy = -1; }
        else { dx = 1; dy = 0; }
    };

    gameLoop = setInterval(() => {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };

        // Wall collision
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
            clearInterval(gameLoop);
            gameContainer.innerHTML = '<div style="font-size: 1.2rem;">CRASHED!</div><button class="btn-game" onclick="startSnake()">RETRY</button>';
            return;
        }

        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
            food = { x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20) };
        } else {
            snake.pop();
        }

        ctx.clearRect(0, 0, 200, 200);
        ctx.fillStyle = '#aaff00';
        snake.forEach(p => ctx.fillRect(p.x * 10, p.y * 10, 9, 9));
        ctx.fillStyle = '#ff4d4d';
        ctx.fillRect(food.x * 10, food.y * 10, 9, 9);
    }, 150);
}

// 9. Core Tap (Clicker)
function startClicker() {
    let energy = localStorage.getItem('watch_energy') || 0;
    gameContainer.innerHTML = `
        <div id="energy-val" class="score-display">${energy}</div>
        <div style="font-size: 0.7rem; margin-bottom: 10px;">COLLECT CORE ENERGY</div>
        <div id="core" style="width: 100px; height: 100px; background: radial-gradient(circle, #fff, #4da6ff); border-radius: 50%; box-shadow: 0 0 20px #4da6ff; cursor: pointer;"></div>
    `;

    const core = document.getElementById('core');
    core.onclick = () => {
        energy++;
        document.getElementById('energy-val').innerText = energy;
        localStorage.setItem('watch_energy', energy);
        core.style.transform = 'scale(0.9)';
        setTimeout(() => core.style.transform = 'scale(1)', 50);
    };
}

// 10. Zen Breath
function startZen() {
    gameContainer.innerHTML = `
        <div id="zen-circle" style="width: 20px; height: 20px; border: 2px solid #8888ff; border-radius: 50%; transition: all 4s ease-in-out;"></div>
        <div id="zen-text" style="margin-top: 30px; color: #8888ff;">Breathe In</div>
    `;
    const circle = document.getElementById('zen-circle');
    const text = document.getElementById('zen-text');

    let state = 'in';
    gameLoop = setInterval(() => {
        if (state === 'in') {
            circle.style.width = '150px';
            circle.style.height = '150px';
            circle.style.background = 'rgba(136, 136, 255, 0.2)';
            text.innerText = 'Breathe Out';
            state = 'out';
        } else {
            circle.style.width = '20px';
            circle.style.height = '20px';
            circle.style.background = 'transparent';
            text.innerText = 'Breathe In';
            state = 'in';
        }
    }, 4000);
}

// 11. Dash (Geometry Dash Clone)
function startDash() {
    const canvas = document.createElement('canvas');
    canvas.width = 300; canvas.height = 300;
    gameContainer.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let player = { x: 50, y: 200, w: 20, h: 20, v: 0, rotation: 0 };
    let gravity = 0.6;
    let jump = -10;
    let obstacles = [];
    let speed = 4;
    let score = 0;
    let groundY = 220;
    let gameOver = false;

    canvas.onclick = () => {
        if (gameOver) {
            startDash(); // Restart on click if game over
            return;
        }
        if (player.y >= groundY - player.h) {
            player.v = jump;
        }
    };

    gameLoop = setInterval(() => {
        if (gameOver) {
            ctx.fillStyle = 'white';
            ctx.font = '20px Outfit';
            ctx.fillText('CRASHED!', 110, 140);
            ctx.font = '12px Outfit';
            ctx.fillText('Tap to Restart', 115, 170);
            clearInterval(gameLoop);
            return;
        }

        ctx.clearRect(0, 0, 300, 300);

        // Ground
        ctx.strokeStyle = 'white';
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        ctx.lineTo(300, groundY);
        ctx.stroke();

        // Player physics
        player.v += gravity;
        player.y += player.v;

        if (player.y > groundY - player.h) {
            player.y = groundY - player.h;
            player.v = 0;
            // Floor rotation snap
            player.rotation = Math.round(player.rotation / 90) * 90;
        } else {
            player.rotation += 5;
        }

        // Draw Player
        ctx.save();
        ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
        ctx.rotate(player.rotation * Math.PI / 180);
        ctx.fillStyle = '#ecc94b';
        ctx.fillRect(-player.w / 2, -player.h / 2, player.w, player.h);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(-player.w / 2, -player.h / 2, player.w, player.h);
        ctx.restore();

        // Obstacles
        if (Math.random() < 0.02) {
            obstacles.push({ x: 300, w: 20, h: 20 });
        }

        obstacles.forEach((ob, i) => {
            ob.x -= speed;

            // Spike (Triangle)
            ctx.fillStyle = '#ff4d4d';
            ctx.beginPath();
            ctx.moveTo(ob.x, groundY);
            ctx.lineTo(ob.x + ob.w, groundY);
            ctx.lineTo(ob.x + ob.w / 2, groundY - ob.h);
            ctx.fill();

            // Collision
            if (player.x + player.w > ob.x + 5 &&
                player.x < ob.x + ob.w - 5 &&
                player.y + player.h > groundY - ob.h + 5) {
                gameOver = true;
            }
        });

        obstacles = obstacles.filter(ob => ob.x > -50);
        score++;
        speed += 0.001; // Increase difficulty

        ctx.fillStyle = 'white';
        ctx.font = '14px Outfit';
        ctx.fillText(`Dist: ${Math.floor(score / 10)}m`, 20, 30);

    }, 1000 / 60);
}

// Start
initLauncher();
