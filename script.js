//declarando los marcadores humano y computadora inicializados en 0
let humanScore = 0
let computerScore = 0

//elementos del DOM
const score = document.querySelector('#score')
const results = document.querySelector('#results')
const winnerMessage = document.querySelector('#winner')
const choiceButtons = document.querySelectorAll('button')


//puntos necesarios para ganar
const WINNING_SCORE = 5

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

//función para mandar los mensajes de resultado
function showMessage(msg) {
    const result = document.createElement('p')
    result.textContent = msg
    results.appendChild(result)
}

//función que modifica el score
function updateScore() {
    score.textContent = `Your score: ${humanScore} | Computer score: ${computerScore}`
}

//función que desactiva los botones
function disableChoiceButtons() {
    choiceButtons.forEach((button) => {
        button.disabled = true
    })
}

//verificar si ya existe un ganador
function checkWinner() {
    if (humanScore === WINNING_SCORE) {
        winnerMessage.textContent = `Winner: You won ${humanScore} - ${computerScore}`
        disableChoiceButtons()
    } else if (computerScore === WINNING_SCORE) {
        winnerMessage.textContent = `Winner: Computer won ${humanScore} - ${computerScore}`
        disableChoiceButtons()
    }
}

//función que genera una ronda
function playRound(humanChoice, computerChoice) {
    const humanWinsRound =
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')

    if (humanChoice === computerChoice) {
        showMessage(`It's a draw`)
    } else if (humanWinsRound) {
        humanScore += 1
        showMessage(`You win, ${humanChoice} beats ${computerChoice}`)
    } else {
        computerScore += 1
        showMessage(`You lose, ${computerChoice} beats ${humanChoice}`)
    }
    updateScore()
    checkWinner()
}

//selección de jugador y activador de ronda
choiceButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const playerChoice = button.id
        const computerChoice = getComputerChoice()
        playRound(playerChoice, computerChoice)
    })
})