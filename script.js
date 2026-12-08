//declarando los marcadores humano y computadora inicializados en 0
let humanScore = 0
let computerScore = 0

//función que nos da un número random en un rango (investigada)
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

//1 será rock, 2 será paper y 3 será scissors
//función que le asigna una opción a la computadora
function getComputerChoice() {
    const randomNumber = getRandomNumber(1, 3)

    //definiendo qué opción tocó
    if (randomNumber === 1) {
        return 'rock'
    } else if (randomNumber === 2) {
        return 'paper'
    }
    return 'scissors'
}

//función que genera una ronda
function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`It's a draw`)
    } else if ((humanChoice === 'rock' && computerChoice === 'scissors') || (humanChoice === 'paper' && computerChoice === 'rock') || (humanChoice === 'scissors' && computerChoice === 'paper')) {
        humanScore += 1 
        console.log(`You win, ${humanChoice} beats ${computerChoice}`)
    } else {
        computerScore += 1 
        console.log(`You lose, ${computerChoice} beats ${humanChoice}`)
    }
}

//selección de jugador y activador de ronda
const choiceButtons = document.querySelectorAll('button')
choiceButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
        const playerChoice = button.id
        const computerChoice = getComputerChoice()
        playRound(playerChoice, computerChoice)
    })
})
