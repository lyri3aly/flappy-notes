const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 500;

// settings
const gravity = 0.3;
const flapStrength = -6;
const obstacleSpeed = 2.5;
const gapSize = 165;

// characterrr
const player = {
    x: 100,
    y: 250,
    radius: 12,
    velocity: 0
};

// variables + placeholder messages 
let score = 0;
let gameState = "start";
let obstacles = [];

let messages = [
    "you are enough.",
];

// obstacle creation
function createObstacle(x) {

    const gapY = Math.random() * 200 + 150;

    const topMessage =
        messages[Math.floor(Math.random() * messages.length)];

    const bottomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    obstacles.push({
        x: x,
        gapY: gapY,
        passed: false,
        topMessage: topMessage,
        bottomMessage: bottomMessage
    });
}

// initial obstacles
createObstacle(650);
createObstacle(1000);
createObstacle(1350);

// drawing the charcter
function drawPlayer() {

    ctx.fillStyle = "black";

    ctx.beginPath();
    ctx.arc(
        player.x,
        player.y,
        player.radius,
        0,
        Math.PI * 2
    );
    ctx.fill();

}

// draw message obstacles
function drawObstacles() {

    obstacles.forEach(obstacle => {
        const width = 155;
        const topHeight = obstacle.gapY - gapSize / 2;
        const bottomY = obstacle.gapY + gapSize / 2;

        ctx.fillStyle = "black";
        ctx.fillRect(
            obstacle.x,
            0,
            width,
            topHeight
        );
        ctx.fillRect(
            obstacle.x,
            bottomY,
            width,
            canvas.height - bottomY
        );
        ctx.fillStyle = "white";
        ctx.font = "12px monospace";
        ctx.textAlign = "center";
        ctx.fillText(
            obstacle.topMessage,
            obstacle.x + width / 2,
            Math.max(20, topHeight / 2),
            width - 12
        );
        ctx.fillText(
            obstacle.bottomMessage,
            obstacle.x + width / 2,
            bottomY + (canvas.height - bottomY) / 2,
            width - 12
        );
    });
}

// movement
function updatePlayer() {
    player.velocity += gravity;
    player.y += player.velocity;
}

// move obstacles
function updateObstacles() {
    obstacles.forEach(obstacle => {
        obstacle.x -= obstacleSpeed;
        if (
            !obstacle.passed &&
            obstacle.x + 155 < player.x
        ) {
            obstacle.passed = true;
            score++;

            document.getElementById("score").textContent = score;
        }
    });

    obstacles = obstacles.filter(
        obstacle => obstacle.x > -160
    );

    if (
        obstacles.length === 0 ||
        obstacles[obstacles.length - 1].x < 300
    ) {
        createObstacle(650);
    }
}

// collisions
function checkCollision() {
    if (
        player.y - player.radius < 0 ||
        player.y + player.radius > canvas.height
    ) {
        endGame();
        return;
    }

    obstacles.forEach(obstacle => {
        const width = 155;
        const topHeight = obstacle.gapY - gapSize / 2;
        const bottomY = obstacle.gapY + gapSize / 2;
        const touchingObstacle =
            player.x + player.radius > obstacle.x &&
            player.x - player.radius < obstacle.x + width;
        const hittingTop =
            player.y - player.radius < topHeight;
        const hittingBottom =
            player.y + player.radius > bottomY;

        if (
            touchingObstacle &&
            (hittingTop || hittingBottom)
        ) {
            endGame();
        }
    });
}