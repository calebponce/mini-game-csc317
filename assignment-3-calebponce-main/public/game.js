// Name: Caleb Ponce
// Student ID: 922751996
// GitHub ID: calebponce

// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game Variables
let gameOver = false;
let score = 0;
let leftPressed = false;
let rightPressed = false;
let upPressed = false;
let downPressed = false;
let level = 1;
let lastScoreIncrease = 0;
let isPaused = false;

// Player Object
const player = {
    x: 50,
    y: canvas.height - 50,
    width: 30,
    height: 50,
    speed: 5
};

// Barrels Array
const barrels = [];
for (let i = 0; i < 5; i++) {
    barrels.push({
        x: Math.random() * (canvas.width - 30),
        y: Math.random() * -100,
        width: 30,
        height: 30,
        speed: 2
    });
}

// Keyboard Controls
document.addEventListener('keydown', keyDownHandler);
document.addEventListener('keyup', keyUpHandler);

function keyDownHandler(event) {
    if (event.key === 'ArrowLeft') {
        leftPressed = true;
    }
    if (event.key === 'ArrowRight') {
        rightPressed = true;
    }
    if (event.key === 'ArrowUp') {
        upPressed = true;
    }
    if (event.key === 'ArrowDown') {
        downPressed = true;
    }
    if (event.key === 'p') {
        togglePause();
    }
}

function keyUpHandler(event) {
    if (event.key === 'ArrowLeft') {
        leftPressed = false;
    }
    if (event.key === 'ArrowRight') {
        rightPressed = false;
    }
    if (event.key === 'ArrowUp') {
        upPressed = false;
    }
    if (event.key === 'ArrowDown') {
        downPressed = false;
    }
}

// Update Player Position
function updatePlayer() {
    if (leftPressed && player.x > 0) {
        player.x -= player.speed;
    }
    if (rightPressed && player.x < canvas.width - player.width) {
        player.x += player.speed;
    }
    if (upPressed && player.y > 0) {
        player.y -= player.speed;
    }
    if (downPressed && player.y < canvas.height - player.height) {
        player.y += player.speed;
    }
}

// Update Barrel Positions and Check for Collisions
function updateBarrels() {
    for (let i = 0; i < barrels.length; i++) {
        barrels[i].y += barrels[i].speed;

        // Collision detection between player and barrel
        if (
            player.x < barrels[i].x + barrels[i].width &&
            player.x + player.width > barrels[i].x &&
            player.y < barrels[i].y + barrels[i].height &&
            player.y + player.height > barrels[i].y
        ) {
            gameOver = true;
        }

        // Reset barrel position if it goes off screen and increase score
        if (barrels[i].y > canvas.height) {
            barrels[i].y = Math.random() * -100;
            barrels[i].x = Math.random() * (canvas.width - barrels[i].width);
            score++;
        }
    }
}

// Increase Difficulty as Score Increases
function increaseDifficulty() {
    if (score - lastScoreIncrease >= 5) {
        for (let i = 0; i < barrels.length; i++) {
            barrels[i].speed += 0.5;
        }
        lastScoreIncrease = score;
        level++;
    }
}

// Draw Player and Barrels on the Canvas
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = 'red';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw barrels
    ctx.fillStyle = 'brown';
    for (let i = 0; i < barrels.length; i++) {
        ctx.fillRect(barrels[i].x, barrels[i].y, barrels[i].width, barrels[i].height);
    }

    // Display score and level
    ctx.font = '20px Arial';
    ctx.fillStyle = 'black';
    ctx.fillText('Score: ' + score, 10, 20);
    ctx.fillText('Level: ' + level, 10, 50);
}

// Game Loop
function gameLoop() {
    if (!gameOver && !isPaused) {
        updatePlayer();
        updateBarrels();
        increaseDifficulty();
        draw();
        requestAnimationFrame(gameLoop);
    } else if (gameOver) {
        displayGameOver();
    }
}

// Pause/Resume Game
function togglePause() {
    if (isPaused) {
        isPaused = false;
        gameLoop(); // Resume the game loop
    } else {
        isPaused = true;
    }
}

// Display Game Over Screen with Score
function displayGameOver() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = '30px Arial';
    ctx.fillStyle = 'black';
    ctx.fillText('Game Over!', canvas.width / 2 - 70, canvas.height / 2 - 50);
    ctx.fillText('Score: ' + score, canvas.width / 2 - 40, canvas.height / 2);
    ctx.fillText('Better luck next time!', canvas.width / 2 - 120, canvas.height / 2 + 50);
    displayRestartButton();
}

// Display a "Play Again" Button after Game Over
function displayRestartButton() {
    const button = document.createElement('button');
    button.innerHTML = 'Play Again';
    button.style.position = 'absolute';
    button.style.top = canvas.height / 2 + 80 + 'px';
    button.style.left = canvas.width / 2 - 50 + 'px';
    button.onclick = function() {
        resetGame();
        document.body.removeChild(button); // Remove the button after restart
    };
    document.body.appendChild(button);
}

// Reset the Game After Game Over
function resetGame() {
    player.x = 50;
    player.y = canvas.height - player.height;
    for (let i = 0; i < barrels.length; i++) {
        barrels[i].y = Math.random() * -100;
        barrels[i].x = Math.random() * (canvas.width - barrels[i].width);
        barrels[i].speed = 2;
    }
    score = 0;
    level = 1;
    lastScoreIncrease = 0;
    gameOver = false;
    gameLoop();
}

// Start the game loop
gameLoop();
