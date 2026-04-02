alert('¡¡Bienvenido al juego de piedra papel o tijera!!')


let playerScore = 0;
    let computerScore = 0;

    function play(playerChoice) {
      const choices = ['piedra', 'papel', 'tijera'];
      const computerChoice = choices[Math.floor(Math.random() * 3)];

      let resultText = "";

      if (playerChoice === computerChoice) {
        resultText = " 🎈 Empate 🎈";
      } else if (
        (playerChoice === 'piedra' && computerChoice === 'tijera') ||
        (playerChoice === 'papel' && computerChoice === 'piedra') ||
        (playerChoice === 'tijera' && computerChoice === 'papel')
      ) {
        resultText = "Tu ganaste!!!🔥";
        playerScore++;
      } else {
        resultText = "Perdiste 😢";
        computerScore++;
      }

      document.getElementById("result").innerHTML =
        `Tú: ${playerChoice} | Computadora: ${computerChoice} <br> ${resultText}`;

      document.getElementById("score").innerText =
        `Jugador: ${playerScore} | Computadora: ${computerScore}`;
    }

     // FUNCIÓN PARA REINICIAR
    function resetGame() {
      playerScore = 0;
      computerScore = 0;

      document.getElementById("result").innerText = "Elige una opción";
      document.getElementById("score").innerText =
        "Jugador: 0 | Computadora: 0";
    }


