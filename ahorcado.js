document.addEventListener('DOMContentLoaded', () => {
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
        const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
        const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

        const palabras = [
            "ordenador", "programacion", "desarrollo", "javascript", "tecnologia",
            "algoritmo", "estructura", "internet", "aplicacion", "servidor",
            "base", "datos", "comsputadora", "codigo", "framework",
            "hardware", "software", "redes", "protocolo", "seguridad"
        ];

        let palabraSeleccionada = '';
        let palabraAdivinada = [];
        let intentosFallidos = 0;
        const maximosIntentos = 7;
        let letrasUsadas = [];

        const lienzo = document.getElementById('hangmanCanvas');
        const ctx = lienzo.getContext('2d');
        const visualizacionPalabra = document.getElementById('wordDisplay');
        const cajaMensajes = document.getElementById('message');
        const visualizacionIntentos = document.getElementById('attempts');
        const tecladoDiv = document.getElementById('keyboard');
        const btnReiniciar = document.getElementById('resetBtn');

        // Funcion para dibujar las partes del ahorcado
        function dibujarAhorcado() {
            ctx.clearRect(0, 0, lienzo.width, lienzo.height);
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#4a5568';

            ctx.beginPath();
            ctx.moveTo(10, 240);
            ctx.lineTo(90, 240);
            ctx.stroke();
            
            ctx.moveTo(50, 240);
            ctx.lineTo(50, 50);
            ctx.lineTo(150, 50);
            ctx.lineTo(150, 80);
            ctx.stroke();

            // Dibujar partes del cuerpo segun los intentos fallidos
            ctx.strokeStyle = '#c53030';
            if (intentosFallidos > 0) {
                ctx.beginPath();
                ctx.arc(150, 100, 20, 0, Math.PI * 2);
                ctx.stroke();
            }
            if (intentosFallidos > 1) {
                ctx.beginPath();
                ctx.moveTo(150, 120);
                ctx.lineTo(150, 180);
                ctx.stroke();
            }
            if (intentosFallidos > 2) {
                ctx.beginPath();
                ctx.moveTo(150, 180);
                ctx.lineTo(130, 220);
                ctx.stroke();
            }
            if (intentosFallidos > 3) {
                ctx.beginPath();
                ctx.moveTo(150, 180);
                ctx.lineTo(170, 220);
                ctx.stroke();
            }
            if (intentosFallidos > 4) {
                ctx.beginPath();
                ctx.moveTo(150, 130);
                ctx.lineTo(130, 160);
                ctx.stroke();
            }
            if (intentosFallidos > 5) {
                ctx.beginPath();
                ctx.moveTo(150, 130);
                ctx.lineTo(170, 160);
                ctx.stroke();
            }
            if (intentosFallidos > 6) {
                ctx.font = '24px Inter';
                ctx.fillStyle = '#c53030';
                ctx.fillText('GAME OVER', 50, 150);
            }
        }

        // Funcion para inicializar el juego
        function inicializarJuego() {
            palabraSeleccionada = palabras[Math.floor(Math.random() * palabras.length)];
            palabraAdivinada = Array(palabraSeleccionada.length).fill('_');
            intentosFallidos = 0;
            letrasUsadas = [];

            actualizarVisualizacion();
            dibujarAhorcado();
            crearTeclado();
            cajaMensajes.textContent = '';
            btnReiniciar.style.display = 'none';
        }

        // Funcion para actualizar la visualización de la palabra
        function actualizarVisualizacion() {
            visualizacionPalabra.textContent = palabraAdivinada.join(' ');
            visualizacionIntentos.textContent = `Intentos restantes: ${maximosIntentos - intentosFallidos}`;
        }

        // Funcion para crear el teclado con botones
        function crearTeclado() {
            tecladoDiv.innerHTML = '';
            for (let i = 65; i <= 90; i++) {
                const letra = String.fromCharCode(i);
                const boton = document.createElement('button');
                boton.textContent = letra;
                boton.classList.add('keyboard-btn');
                boton.addEventListener('click', () => manejarAdivinanza(letra.toLowerCase()));
                tecladoDiv.appendChild(boton);
            }
        }

        // Funcion para manejar la adivinacion de letras
        function manejarAdivinanza(letra) {
            if (letrasUsadas.includes(letra)) {
                mostrarMensaje("Ya usaste esa letra. ¡Intenta con otra!", 'red');
                return;
            }
            letrasUsadas.push(letra);
            
            let encontrada = false;
            for (let i = 0; i < palabraSeleccionada.length; i++) {
                if (palabraSeleccionada[i] === letra) {
                    palabraAdivinada[i] = letra;
                    encontrada = true;
                }
            }

            if (!encontrada) {
                intentosFallidos++;
                dibujarAhorcado();
                mostrarMensaje(`La letra '${letra.toUpperCase()}' no esta en la palabra.`, 'red');
            } else {
                mostrarMensaje(`La letra '${letra.toUpperCase()}' es correcta.`, 'green');
            }

            // Deshabilitamos el boton de la letra usada
            const botones = tecladoDiv.getElementsByTagName('button');
            for (const boton of botones) {
                if (boton.textContent.toLowerCase() === letra) {
                    boton.classList.add('disabled');
                    boton.disabled = true;
                }
            }

            actualizarVisualizacion();
            verificarEstadoJuego();
        }

        // Funcion para mostrar mensajes de estado
        function mostrarMensaje(msg, color) {
            cajaMensajes.textContent = msg;
            cajaMensajes.style.color = color;
        }

        // Funcion para verificar el estado del juego
        function verificarEstadoJuego() {
            const palabraActual = palabraAdivinada.join('');
            if (palabraActual === palabraSeleccionada) {
                mostrarMensaje(`¡Felicidades! Adivinaste la palabra en ${intentosFallidos} intentos fallidos.`, 'green');
                terminarJuego();
            } else if (intentosFallidos >= maximosIntentos) {
                mostrarMensaje(`Perdiste la palabra era: ${palabraSeleccionada}`, 'red');
                terminarJuego();
            }
        }

        // Funcion para terminar el juego
        function terminarJuego() {
            const botones = tecladoDiv.getElementsByTagName('button');
            for (const boton of botones) {
                boton.disabled = true;
                boton.classList.add('disabled');
            }
            btnReiniciar.style.display = 'block';
        }

        btnReiniciar.addEventListener('click', inicializarJuego);

        inicializarJuego();
    });
