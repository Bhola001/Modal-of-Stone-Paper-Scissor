function playGame(userChoice){

    let choices = ["Stone", "Paper", "Scissors"];

    let computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("user").innerHTML =
    "Your Choice: " + userChoice;

    document.getElementById("computer").innerHTML =
    "Computer Choice: " + computerChoice;

    let result = "";

    if(userChoice === computerChoice){
        result = "It's a Draw!";
    }

    else if(
        (userChoice === "Stone" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Stone") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ){
        result = "You Win 🎉";
    }

    else{
        result = "Computer Wins 🤖";
    }

    document.getElementById("winner").innerHTML =
    "Result: " + result;
}