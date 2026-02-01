function getComputerChoice() {
    const choice = Math.floor(Math.random() * 3);

    if (choice === 0) return 'rock';
    if (choice === 1) return 'paper';
    return 'scissors';

}
function getHumanChoice() {
    const choice = prompt('Enter Choice: ')
    return choice.toLowerCase()
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return 'tie'
    }

    if (
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'human'
    }

    return 'computer'
}

function playGame() {
    let humanScore = 0
    let computerScore = 0

    for (let i = 1; i <= 5; i++) {
        const humanSelection = getHumanChoice()
        const computerSelection = getComputerChoice()
        const winner = playRound(humanSelection, computerSelection)

        if (winner === 'human') {
            humanScore++
            console.log("Human wins for round " + i)
        } else if (winner === 'computer') {
            computerScore++
            console.log("Computer wins for round " + i)
        } else {
            console.log("Tie for round " + i)
        }
    }
    console.log('Final score:')
    console.log('Human:', humanScore)
    console.log('Computer:', computerScore)
}

playGame()