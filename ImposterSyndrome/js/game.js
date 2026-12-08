import player from "./player.js"
import Platform from "./platform.js";
import Door from "./door.js";

const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// -- INPUT -- 
const keys = { jumpPressed: false, runPressed: false };
document.addEventListener("keydown", (event) => {
    console.log(event.code)
    console.log(event.shiftKey)

    if (event.code === "Space" && !event.repeat) {
        event.preventDefault();
        keys.jumpPressed = true;
    }
    if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
        event.preventDefault();
        keys.runPressed = true;
    }

    keys[event.key] = true;
});
document.addEventListener("keyup", (event) => {
    if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
        keys.runPressed = false;
    }
    keys[event.key] = false;
})

const platforms = [
    new Platform(500, 750),
    new Platform(200, 550),
    new Platform(600, 450),
    new Platform(925, 500),
    new Platform(1350, 700),
    new Platform(1550, 500),
    new Platform(1750, 300), 
    new Platform(1350, 250),
    new Platform(975, 200), 
    new Platform(550, 180),
];

// Fetch questions 
const response = await fetch("./database/questions.json");
if (!response.ok) {
  throw new Error(`Could not load questions.json: ${response.status}`);
}

const questions = await response.json();
const questionList = Object.values(questions);

// Fetch gabs
const response2 = await fetch ("./database/response.json");
if (!response2.ok) {
    throw new Error(`Could not load response.json: ${response2.status}`);
}

const gabs = await response2.json();
const gabList = Object.values(gabs);


const doorPositions = [
    [1366, 604],
    [991, 104],
    [216, 454],
    [1366, 154],
    [616, 354],
    [566, 85],
    [1566, 404],
    [516, 654],
    [1766, 204],
    [941, 404],
];

const doors = doorPositions.map(([x, y], i) =>
    new Door(x, y, questionList[i])
);

const questionBox = document.querySelector("#question-box");
const gameGoal = document.getElementById('game-goal');
gameGoal.hidden = false;

const gameEnd = document.querySelector("#game-end");
const finalScore = document.querySelector("#final-score");


const badAnswers = "Well... maybe you do need to study more...";
const midAnswers = "See, you know whats up!";
const bestAnswers = "All you needed to do was trust your process!";


let answeredDoor = null;


function gameLoop(){
    player.movement(keys, canvas, platforms);
    if (player.questionsAnswered != 0) {
        player.gabText = gabList[player.questionsAnswered]
    }

    if (player.questionsAnswered >= doors.length) {
    gameEnd.hidden = false;
    if (player.score < 4)
    {
        finalScore.textContent = `You got ${player.score}/10!! ${badAnswers}`;
    }
    else if (player.score > 6)
    {
        finalScore.textContent = `You got ${player.score}/10!! ${bestAnswers}`;
    }
    else
    {
        finalScore.textContent = `You got ${player.score}/10!! ${midAnswers}`;
    }
    
    } else {
    gameEnd.hidden = true;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (const platform of platforms) {
        if (platform.sprite.complete && platform.sprite.naturalWidth > 0) {
            ctx.drawImage(
                platform.sprite,
                platform.x,
                platform.y,
                platform.width,
                platform.height
            );
        }
    }

    const currentDoor = doors[player.questionsAnswered];

    if (answeredDoor && !answeredDoor.detectPlayerTouch(player)) {
        answeredDoor = null;
    }

    if (player.questionsAnswered < 10)
    {
        if (
            currentDoor &&
            currentDoor.sprite.complete &&
            currentDoor.sprite.naturalWidth > 0
        ) {
            ctx.drawImage(
                currentDoor.sprite,
                currentDoor.x,
                currentDoor.y,
                currentDoor.width,
                currentDoor.height
            );
        }
    }

    gameGoal.hidden = player.questionsAnswered > 0;

    if (currentDoor?.detectPlayerTouch(player) && questionBox.hidden) {
        currentDoor.askQuestion(questionBox, (isCorrect) => {
            if (isCorrect) {
                player.score++;    
            }
            player.questionsAnswered++;
        });
    }

    if (player.sprite.complete && player.sprite.naturalWidth > 0) {
        ctx.drawImage(player.sprite, player.x, player.y, player.width, player.height);
            ctx.fillStyle = "white";
            ctx.font = "16px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(
                player.gabText,
                player.x + player.width / 2,
                player.y - 8
            );
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();