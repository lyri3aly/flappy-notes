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
    radius: 17,
    velocity: 0
};

// variables + placeholder messages 
let score = 0;
let gameState = "start";
let obstacles = [];

let messages = [
    "you are loved",
    "merry christmas!",
    "happy holidays"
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

// update gingerbread man character!! yay
const gingerbread = new Image();
gingerbread.src = "gingerbread man.png";

// drawing da man
function drawPlayer() {
    ctx.drawImage(
        gingerbread,
        player.x - 20,
        player.y - 20,
        60,
        60
    );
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

function endGame() {
    gameState = "gameover";
}

function resetGame() {
    player.y = 250;
    player.velocity = 0;

    score = 0;

    document.getElementById("score").textContent = score;

    obstacles = [];

    createObstacle(650);
    createObstacle(1000);
    createObstacle(1350);

    gameState = "playing";
}

function flap() {
    if (gameState === "start") {
        gameState = "playing";
    }

    else if (gameState === "gameover") {
        resetGame();
    }

    if (gameState === "playing") {
        player.velocity = flapStrength;
    }
}

document.addEventListener("keydown", function(event) {
    if (
        event.code === "Space" ||
        event.code === "ArrowUp"
    ) {
        event.preventDefault();

        if (!event.repeat) {
            flap();
        }
    }
});

canvas.addEventListener("click", flap);

canvas.addEventListener("touchstart", function(event) {
    event.preventDefault();
    flap();
}, { passive: false });

// game over messages
function drawScreenText() {
    if (gameState === "start") {
        ctx.fillStyle = "black";
        ctx.textAlign = "center";
        ctx.font = "bold 20px monospace";
        ctx.fillText(
            "WORDS IN THE WAY",
            300,
            220
        );
        ctx.font = "13px monospace";
        ctx.fillText(
            "PRESS SPACE OR CLICK TO START",
            300,
            260
        );
    }

    if (gameState === "gameover") {
        ctx.fillStyle = "black";
        ctx.textAlign = "center";
        ctx.font = "bold 24px monospace";
        ctx.fillText(
            "GAME OVER",
            300,
            220
        );
        ctx.font = "14px monospace";
        ctx.fillText(
            "YOU PASSED " + score + " MESSAGES",
            300,
            255
        );
        ctx.fillText(
            "CLICK OR PRESS SPACE TO RESTART",
            300,
            290
        );
    }
}

// main game loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameState === "playing") {
        updatePlayer();
        updateObstacles();
        checkCollision();
    }
    drawObstacles();
    drawPlayer();
    drawScreenText();
    requestAnimationFrame(gameLoop);
}

// message confirmation
document.getElementById("addmessage").addEventListener("click", function() {
    const input = document.getElementById("messageInput");
    const message = input.value.trim();
    if (message.length > 0) {
        messages.push(message);
        input.value = "";
        alert("Your message has been added!");
    }
});

// start game loop
gameLoop();