const pantalla = document.querySelector(".pantalla");
const botones = document.querySelectorAll(".btn");

//Tú código va acá
//hint: Busca sobre la función eval

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const botonApretado = boton.textContent;

        if (boton.id === 'c') {
            // Limpiar pantalla
            pantalla.textContent = '0';
            return;
        }

        if (boton.id === 'borrar') {
            // Borrar último carácter
            if (pantalla.textContent.length === 1 || pantalla.textContent === 'Error') {
                pantalla.textContent = '0';
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1);
            }
            return;
        }

        if (boton.id === 'igual') {
            // Calcular resultado
            try {
                pantalla.textContent = eval(pantalla.textContent);
            } catch {
                pantalla.textContent = 'Error';
            }
            return;
        }

        // Agregar número u operador a la pantalla
        if (pantalla.textContent === '0' || pantalla.textContent === 'Error') {
            pantalla.textContent = botonApretado;
        } else {
            pantalla.textContent += botonApretado;
        }
    });
});