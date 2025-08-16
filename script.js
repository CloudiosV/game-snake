let blocksize = 25;
let row = 20;
let col = 20;
let velocityX = 0;
let velocityY = 0;
let foodX = 0;
let foodY = 0;
let snakeX = 4 * blocksize;
let snakeY = 4 * blocksize;
let snakeBody = [];
let score = 0;
let highestScore = localStorage.getItem("highestscore") || 0;
let leaderboardList = JSON.parse(localStorage.getItem("leaderlist")) || [];
let time;
let snakeColor = "lime";   
let foodColor = "red";
let snakeSpeed = 100;

let game = document.getElementById("game");
let main = document.getElementById("main");

let board = document.getElementById("board");
board.width = row * blocksize;
board.height = col * blocksize;
let context = board.getContext("2d");

let scores = document.getElementById("scores");
let highestScores = document.getElementById("highest-scores");

let container = document.getElementById("container");
let gameover = document.getElementById("game-over");

let nameplayer = "";
let leaderboardContainer = document.getElementById("leader-container");

function setting(){
    container.style.display = "block";
    main.classList.toggle("active");
}

function closeSetting(){
    container.style.display = "none";
    main.classList.toggle("active");
}

//snake speed
function slow(){
    snakeSpeed = 200;
}

function normal(){
    snakeSpeed = 100;
}

function fast(){
    snakeSpeed = 50;
}

//snake color
function redsnake(){
    snakeColor = "red";
}

function bluesnake(){
    snakeColor = "blue";
}

function limesnake(){
    snakeColor = "lime";
}

function purplesnake(){
    snakeColor = "purple";
}

function pinksnake(){
    snakeColor = "pink";
}

//food color
function redfood(){
    foodColor = "red";
}

function bluefood(){
    foodColor = "blue";
}

function limefood(){
    foodColor = "lime";
}

function purplefood(){
    foodColor = "purple";
}

function pinkfood(){
    foodColor = "pink";
}

//speed button
let spdp = document.querySelector("#speed");
let spdc = document.querySelectorAll(".spd");

spdc.forEach(e => {
    e.addEventListener("click", () => {
        spdp.querySelector(".selected")?.classList.remove("selected");
        e.classList.add("selected");
    });
});

//snake button
let snkp = document.querySelector("#snake-color");
let snkc = document.querySelectorAll(".snk");

snkc.forEach(e => {
    e.addEventListener("click", () => {
        snkp.querySelector(".selected")?.classList.remove("selected");
        e.classList.add("selected");
    });
});

//food button
let fdp = document.querySelector("#food-color");
let fdc = document.querySelectorAll(".fd");

fdc.forEach(e => {
    e.addEventListener("click", () => {
        fdp.querySelector(".selected")?.classList.remove("selected");
        e.classList.add("selected");
    });
});

//leaderboard
function leaderboard(){
    leaderboardContainer.style.display = "block";
    main.classList.toggle("active");
    showLeaderboard();
}

function closeLeaderboard(){
    leaderboardContainer.style.display = "none";
    main.classList.toggle("active");
}

function showLeaderboard(){
    leaderboardList.sort((a, b) => b.score - a.score);

    let namelist = document.getElementById("name-list");
    namelist.innerHTML = "";

    leaderboardList.slice(0, 10).forEach((e, i) => {
        let p = document.createElement("p");
        p.textContent = `${i + 1}. ${e.name} - ${e.score}`;
        namelist.appendChild(p);
    });
}

//gameover functional
function exit(){
    gameover.style.display = "none";
    game.style.display = "none";
    main.style.display = "flex";
    snakeX = 4 * blocksize;
    snakeY = 4 * blocksize;
    snakeBody = [];
    score = 0;
    velocityX = 0;
    velocityY = 0;
}

function retry(){
    gameover.style.display = "none";
    snakeX = 4 * blocksize;
    snakeY = 4 * blocksize;
    snakeBody = [];
    score = 0;
    velocityX = 0;
    velocityY = 0;
    foodRandom();
    time = setInterval(start, snakeSpeed);
}

//game functional
function play(){
    nameplayer = document.getElementById("name-player").value.trim();
    if(nameplayer == ""){
        alert("Please Input Your Name");
        return;
    }

    main.style.display = "none";
    game.style.display = "flex";
    foodRandom();
    time = setInterval(start, snakeSpeed);
}

document.addEventListener("keyup", changeDirection);

function start(){
    context.fillStyle = "black";
    context.fillRect(0, 0, board.width, board.height);

    context.fillStyle = foodColor;
    context.fillRect(foodX, foodY, blocksize, blocksize);

    if(snakeX == foodX && snakeY == foodY){
        snakeBody.push([foodX, foodY]);
        foodRandom();
        score++;
    }

    scores.innerHTML = `Your Score : ${score}`;
    highestScores.innerHTML = `Highest Score : ${highestScore}`;

    for(let i = snakeBody.length - 1; i > 0; i--){
        snakeBody[i] = snakeBody[i - 1];
    }

    if(snakeBody.length){
        snakeBody[0] = [snakeX, snakeY];
    }

    snakeX += velocityX * blocksize;
    snakeY += velocityY * blocksize;

    context.fillStyle = snakeColor;
    context.fillRect(snakeX, snakeY, blocksize, blocksize);
    context.strokeStyle = "white";
    context.lineWidth = 2;
    context.strokeRect(snakeX, snakeY, blocksize, blocksize);

    for(let i = 0; i < snakeBody.length; i++){
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blocksize, blocksize);
        context.strokeRect(snakeBody[i][0], snakeBody[i][1], blocksize, blocksize);
    }

    if(snakeX < 0 || snakeX >= board.width || snakeY < 0 || snakeY >= board.height){
        clearInterval(time);
        gameover.style.display = "block";
        leaderboardList.push({name: nameplayer, score: score});
        localStorage.setItem("leaderlist", JSON.stringify(leaderboardList));
    }

    for(let i = 0; i < snakeBody.length; i++){
        if(snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]){
            clearInterval(time);
            gameover.style.display = "block";
            leaderboardList.push({name: nameplayer, score: score});
            localStorage.setItem("leaderlist", JSON.stringify(leaderboardList));
        }
    }

    if(score > highestScore){
        highestScore = score;
        localStorage.setItem("highestscore", highestScore);
    }
}

function changeDirection(e){
    if(e.code == "ArrowUp" && velocityY != 1){
        velocityX = 0;
        velocityY = -1;
    }
    else if(e.code == "ArrowDown" && velocityY != -1){
        velocityX = 0;
        velocityY = 1;
    }
    else if(e.code == "ArrowLeft" && velocityX != 1){
        velocityX = -1;
        velocityY = 0;
    }
    else if(e.code == "ArrowRight" && velocityX != -1){
        velocityX = 1;
        velocityY = 0;
    }
}

function foodRandom(){
    foodX = Math.floor(Math.random() * col) * blocksize;
    foodY = Math.floor(Math.random() * row) * blocksize;
}