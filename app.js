let choices = document.querySelectorAll(".choices");
let userchoose = document.querySelector("#user-choice");
let compChoose = document.querySelector("#comp-choice");
let showWinner = document.querySelector("#show-winner");
let msgBox = document.querySelector("#msg-box");
let userScore = 0;
let computerScore = 0;

// function to show if game DRAW
const drawGame = () => {
  showWinner.innerText = "It was a Draw, play again";
  msgBox.style.backgroundColor = "gray";
};
//computer generate random option for indexes
const computerGen = () => {
  options = ["ROCK", "PAPER", "SCISSORS"];
  index = Math.floor(Math.random() * 3);
  return options[index];
};

// winner function
const WinnerFunc = (userWin, userChoice, computerchoice) => {
  if (userWin) {
    // = userwin ===true
    userScore++;
    showWinner.innerText = `Congratulation, your ${userChoice} beats ${computerchoice}`;
    userchoose.innerText = userScore;
    compChoose.innerText = computerScore;
    msgBox.style.backgroundColor = "green";
  } else {
    // showWinner.classList.add("#lose");
    showWinner.innerText = `Try again ${computerchoice} beats your ${userChoice}`;
    computerScore++;
    compChoose.innerText = computerScore;
    userchoose.innerText = userScore;
    msgBox.style.backgroundColor = "red";
  }
};

// play game function to play game on each button start
const playgame = (userChoice) => {
  const computerchoice = computerGen();
  // console.log(computerGen);
  if (userChoice === computerchoice) {
    drawGame();
  } else {
    console.log(userChoice);
    console.log(computerchoice);
    // console.log(computerchoice);
    let userWin = true;
    if (userChoice === "ROCK") {
      userWin = computerchoice === "PAPER" ? false : true;
    } else if (userChoice === "PAPER") {
      userWin = computerchoice === "SCISSORS" ? false : true;
    } else {
      userWin = computerchoice === "ROCK" ? false : true;
    }
    WinnerFunc(userWin, userChoice, computerchoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.innerText;
    playgame(userchoice);
  });
});
