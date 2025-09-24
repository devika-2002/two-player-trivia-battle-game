
const playerNameSection = document.getElementById("player-name-section");
const categorySelectionSection = document.getElementById("category-selection-section");
const questionDisplaySection = document.getElementById("question-display-section");
const continueEndSection = document.getElementById("continue-end-section");
const winnerSection = document.getElementById("winner-section");

const startButton = document.getElementById("start-button");
const gameStartButton = document.getElementById("game-start-button");
const nextButton = document.getElementById("next-button");
const continueButton = document.getElementById("continue-button");
const endButton = document.getElementById("end-button");

categorySelectionSection.style.display = "none"; 
questionDisplaySection.style.display = "none";
continueEndSection.style.display = "none";
winnerSection.style.display = "none";

let index = 0;

let player1Name = "";
let player2Name = "";

let selectedCategory = "";

let questionData = [];
let currentQuestion = "";

let displayAnswer = "";
let allOptionElements = "";
let lastSelectedOption = "";

let playerOneScore = 0;
let playerTwoScore = 0;

startButton.addEventListener('click', function() {
    const player1Input = document.getElementById("player1-input");
    const player2Input = document.getElementById("player2-input");

    player1Name = player1Input.value;
    player2Name = player2Input.value;

    playerNameSection.style.display = "none";
    categorySelectionSection.style.display = "block"; 

    const displayPlayerNames = document.getElementById("display-player-names");
    displayPlayerNames.textContent = "FirstPlayer: " + player1Name + "  " + "SecondPlayer:" + player2Name;
});

gameStartButton.addEventListener("click", function () {
    let categoryDropdown = document.getElementById("category-dropdown");
    selectedCategory = categoryDropdown.value;
    
    categoryDropdown.remove(categoryDropdown.selectedIndex);

    categorySelectionSection.style.display = "none"; 
    questionDisplaySection.style.display = "block";
    
    fetchQuestions(); 
});

function fetchQuestions() {
    let count = 0;
    let difficulties = ["easy", "medium", "hard"];
    difficulties.forEach(function(difficulty) {
        fetch(`https://the-trivia-api.com/v2/questions?categories=${selectedCategory}&difficulties=${difficulty}&limit=2`)
            .then(function(response) {
                if (!response.ok) {
                    throw new Error ("Network response was not ok");
                }
                return response.json();
            })
            .then(function(data) {
                data.forEach(function(question) {
                    questionData.push(question);
                })
                count++;
                if(count === difficulties.length) {
                    displayQuestion();
                }
            })
            .catch(function(error) {
                console.error("This was a problem with the fetch operation", error);
            });
    });
}

function displayQuestion() {

    displayPlayerNamesAndScores();
    
    currentQuestion = questionData[index];
    
    let difficultyLevel = currentQuestion.difficulty;
    let displayDifficultyLevel = document.getElementById("display-difficulty-level");
    displayDifficultyLevel.textContent = "DifficultyLevel: " + difficultyLevel;
    
    let questionElement = document.getElementById("question-text");
    questionElement.textContent =  "Q" + (index + 1) + "." + " " + currentQuestion.question.text;
    
    displayOptions();
}

function displayPlayerNamesAndScores() {
    let firstPlayerElement = document.getElementById("first-player-name");
    let secondPlayerElement = document.getElementById("second-player-name");
    
    let playerOneScoreElement = document.getElementById("player-one-score");
    let playerTwoScoreElement = document.getElementById("player-two-score");
    
    firstPlayerElement.textContent = player1Name;
    playerOneScoreElement.textContent = "Score:" + " " + playerOneScore;
    
    secondPlayerElement.textContent = player2Name;
    playerTwoScoreElement.textContent = "Score:" + " " + playerTwoScore;
    
    let displayCurrentPlayerElement = document.getElementById("current-player");

    if (index % 2 == 0) {
        displayCurrentPlayerElement.textContent = "CurrentPlayer:" + player1Name;
    } else {
        displayCurrentPlayerElement.textContent = "CurrentPlayer:" + player2Name;
    }
}

function displayOptions() {

    let options = [];
        
    options.push(currentQuestion.correctAnswer);
    options.push(currentQuestion.incorrectAnswers[0]);
    options.push(currentQuestion.incorrectAnswers[1]);
    options.push(currentQuestion.incorrectAnswers[2]);     
    
    options.sort(() => Math.random() - 0.5);

    const optionOneElement = document.getElementById("option-one");
    const optionTwoElement = document.getElementById("option-two");
    const optionThreeElement = document.getElementById("option-three");
    const optionFourElement = document.getElementById("option-four");

    optionOneElement.textContent = options[0];
    optionOneElement.style.color = "black";

    optionTwoElement.textContent = options[1];
    optionTwoElement.style.color = "black";

    optionThreeElement.textContent = options[2];
    optionThreeElement.style.color = "black";

    optionFourElement.textContent = options[3];
    optionFourElement.style.color = "black";

    displayAnswer = document.getElementById("display-answer"); 

    allOptionElements = [optionOneElement, optionTwoElement, optionThreeElement, optionFourElement];

    allOptionElements.forEach(function(optionElement) {
        optionElement.onclick = function () {
        
            lastSelectedOption = optionElement.textContent
            allOptionElements.forEach(function(el) { el.style.color = "black";});
            optionElement.style.color = "green";
            
            if (lastSelectedOption == currentQuestion.correctAnswer) {
                displayAnswer.textContent = " ";
            } else {
                displayAnswer.textContent = " ";
            }
        };
    });
}

nextButton.addEventListener('click', function() {
    if (lastSelectedOption == currentQuestion.correctAnswer) {
        let score = 0;

        if (currentQuestion.difficulty == "easy") {
           score = 10;
        } else if (currentQuestion.difficulty == "medium") {
           score = 15;
        } else if (currentQuestion.difficulty == "hard") {
           score = 20;
        }
        if (index % 2 == 0) {
            playerOneScore += score;
        } else {
            playerTwoScore += score;
        } 
    }

    index++;
    displayAnswer.textContent = "";
    if(index < questionData.length) {
        displayQuestion();
    } else {
        questionDisplaySection.style.display = "none";
        continueEndSection.style.display = "block";
    }
});

continueButton.addEventListener('click', function() {
    continueEndSection.style.display = "none";
    categorySelectionSection.style.display = "block"; 
});

endButton.addEventListener('click', function() {
    continueButton.style.display = "none";
    winnerSection.style.display = "block";
    
    let finalPlayer1ScoreElement = document.getElementById("final-player1-score");
    let finalPlayer2ScoreElement = document.getElementById("final-player2-score");

    finalPlayer1ScoreElement.textContent = player1Name + ":" + playerOneScore;
    finalPlayer2ScoreElement.textContent = player2Name + ":" + playerTwoScore;
    
    let winnerNameElement = document.getElementById("winner-name");
    
    if (playerOneScore > playerTwoScore) {
        winnerNameElement.textContent = player1Name + " " + "is the winner!";
    } else if (playerTwoScore > playerOneScore) {
        winnerNameElement.textContent = player2Name + " " + "is the winner!";
    } else {
        winnerNameElement.textContent = "The game is a Tie!";
    }
});








