//1. Acciones a los botones
//2. Botón verde asociado a jugador 1
//3. Botón rojo asociado a jugador 2
//4. Botón de reset
//5. Select de cantidad de puntos a jugar
//6. Lógica de juego

// Aquí comienza tu código

// Seleccionar elementos del DOM
const p1Button = document.querySelector('#p1Button');
const p2Button = document.querySelector('#p2Button');
const resetButton = document.querySelector('#reset');
const p1Display = document.querySelector('#p1Display');
const p2Display = document.querySelector('#p2Display');
const playToSelect = document.querySelector('#playto');

// Variables del juego
let p1Score = 0;
let p2Score = 0;
let winningScore = 3;
let isGameOver = false;

// Evento para el botón del jugador 1
p1Button.addEventListener('click', () => {
    if (!isGameOver) {
        p1Score++;
        p1Display.textContent = p1Score;
        
        // Verificar si el jugador 1 ganó
        if (p1Score === winningScore) {
            isGameOver = true;
            p1Display.classList.add('has-text-success');
            p2Display.classList.add('has-text-danger');
            p1Button.disabled = true;
            p2Button.disabled = true;
        }
    }
});

// Evento para el botón del jugador 2
p2Button.addEventListener('click', () => {
    if (!isGameOver) {
        p2Score++;
        p2Display.textContent = p2Score;
        
        // Verificar si el jugador 2 ganó
        if (p2Score === winningScore) {
            isGameOver = true;
            p2Display.classList.add('has-text-success');
            p1Display.classList.add('has-text-danger');
            p1Button.disabled = true;
            p2Button.disabled = true;
        }
    }
});

// Evento para cambiar el puntaje objetivo
playToSelect.addEventListener('change', () => {
    winningScore = parseInt(playToSelect.value);
    reset();
});

// Evento para el botón de reset
resetButton.addEventListener('click', reset);

// Función para resetear el juego
function reset() {
    p1Score = 0;
    p2Score = 0;
    isGameOver = false;
    
    p1Display.textContent = 0;
    p2Display.textContent = 0;
    
    p1Display.classList.remove('has-text-success', 'has-text-danger');
    p2Display.classList.remove('has-text-success', 'has-text-danger');
    
    p1Button.disabled = false;
    p2Button.disabled = false;
}
