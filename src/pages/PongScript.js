const canvas = document.getElementById("pongCanvas");
const ctx = canvas.getContext("2d");
const scoreboard = document.getElementById("scoreboard");

// --- Game Variables ---
const paddleWidth = 12, paddleHeight = 100;
const ballSize = 10;

let p1Score = 0, p2Score = 0;
let keys = {};

// Player 1 Paddle (Controlled by user)
const p1 = { x: 20, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight, speed: 8 };
// Player 2 Paddle (AI opponent)
const p2 = { x: canvas.width - 32, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight, speed: 4.5 };

// Ball properties
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: 5,
    vy: 5,
    speed: 7
};

// --- Listeners for User Input ---
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// --- Game Functions ---

function drawRect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2, false);
    ctx.closePath();
    ctx.fill();
}

function drawNet() {
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 15]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
}

function movePaddles() {
    // Player 1 Movement (W and S keys)
    if (keys["w"] || keys["W"]) {
        p1.y = Math.max(0, p1.y - p1.speed);
    } else if (keys["s"] || keys["S"]) {
        p1.y = Math.min(canvas.height - p1.height, p1.y + p1.speed);
    }

    // Player 2 AI Movement (Tracks the ball vertically)
    // Adding a slight delay/error factor makes it playable
    const ballCenterY = ball.y - p2.height / 2;
    if (p2.y < ballCenterY) {
        p2.y = Math.min(canvas.height - p2.height, p2.y + p2.speed);
    } else if (p2.y > ballCenterY) {
        p2.y = Math.max(0, p2.y - p2.speed);
    }
}

function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    // Serve ball in the direction of the loser
    ball.vx = -ball.vx;
    ball.vy = 5;
}

function moveBall() {
    ball.x += ball.vx;
    ball.y += ball.vy;

    // Bounce off top and bottom walls
    if (ball.y - ballSize < 0 || ball.y + ballSize > canvas.height) {
        ball.vy = -ball.vy;
    }

    // --- Paddle Collisions ---
    // Check if ball hits Player 1
    if (ball.x - ballSize < p1.x + p1.width && ball.y > p1.y && ball.y < p1.y + p1.height) {
        let collidePoint = (ball.y - (p1.y + p1.height / 2));
        collidePoint = collidePoint / (p1.height / 2); // Normalize between -1 and 1
        let angleRad = collidePoint * Math.PI / 4; // Max 45 degree angle

        ball.vx = ball.speed * Math.cos(angleRad);
        ball.vy = ball.speed * Math.sin(angleRad);
        ball.vx += 0.5; // Gradually speed up the ball
    }

    // Check if ball hits Player 2
    if (ball.x + ballSize > p2.x && ball.y > p2.y && ball.y < p2.y + p2.height) {
        let collidePoint = (ball.y - (p2.y + p2.height / 2));
        collidePoint = collidePoint / (p2.height / 2);
        let angleRad = collidePoint * Math.PI / 4;

        ball.vx = -ball.speed * Math.cos(angleRad); // Invert X for bounce
        //ball.vy = ball.speed * Math.sin(angleRad) + Math.floor(Math.random() * (0.5 - 0 + 1);
        ball.vy = ball.speed * Math.sin(angleRad);
        ball.vx -= 0.5; // Gradually speed up the ball
    }

    // --- Scoring ---
    if (ball.x - ballSize < 0) {
        p2Score++;
        scoreboard.innerText = `${p1Score} : ${p2Score}`;
        resetBall();
    } else if (ball.x + ballSize > canvas.width) {
        p1Score++;
        scoreboard.innerText = `${p1Score} : ${p2Score}`;
        resetBall();
 }
}

function draw() {
    // Clear canvas
    drawRect(0, 0, canvas.width, canvas.height, "#000");

    // Draw elements
    drawNet();
    drawRect(p1.x, p1.y, p1.width, p1.height, "#fff");
    drawRect(p2.x, p2.y, p2.width, p2.height, "#fff");
    drawCircle(ball.x, ball.y, ballSize, "#fff");
}

function loop() {
    movePaddles();
    moveBall();
    draw();
    requestAnimationFrame(loop); // Creates smooth 60 FPS animation
}

// Start game
loop();

