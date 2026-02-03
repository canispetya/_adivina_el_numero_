// Juego: Adivina el número entre 1 y 10. 3 intentos efectivos.

const messagesEl = document.getElementById('messages');
const historyEl = document.getElementById('history');
const recordEl = document.getElementById('record');

function setMessage(text, type = 'info') {
    messagesEl.textContent = text;
    messagesEl.style.color = type === 'error' ? '#b00020' : type === 'success' ? '#0b6623' : '#111';
}

function actualizarHistorial(lista) {
    historyEl.innerHTML = '';
    lista.forEach((n, i) => {
        const li = document.createElement('li');
        li.textContent = `Intento ${i + 1}: ${n}`;
        historyEl.appendChild(li);
    });
}

function yaUsado(lista, numero) {
    if (lista.includes(numero)) {
        const msg = 'Repetido: ya ingresaste ese número.';
        alert(msg);
        setMessage(msg, 'error');
        return true;
    }
    return false;
}

const maxIntentos = 3;
const trackRecord = { wins: 0, losses: 0 };

function actualizarRecordUI() {
    recordEl.textContent = `Victorias: ${trackRecord.wins} | Derrotas: ${trackRecord.losses}`;
}

function jugarUnaPartida() {
    const numAzar = Math.floor(Math.random() * 10) + 1;
    const intentos = [];
    historyEl.innerHTML = '';

    setMessage('Nueva partida: ingresa un número del 1 al 10 usando los prompts.');

    while (intentos.length < maxIntentos) {
        const intentoNumero = intentos.length + 1;
        const entrada = prompt(`Intento número ${intentoNumero}: ingresa un número (1-10)`);

        if (entrada === null) {
            setMessage('Juego cancelado por el usuario.', 'error');
            return 'cancel';
        }

        const numero = Number(entrada);

        if (!Number.isInteger(numero)) {
            alert('Entrada inválida: por favor ingresa un entero.');
            setMessage('Entrada inválida: ingresa un número entero entre 1 y 10.', 'error');
            continue; // no consume intento
        }

        if (numero < 1 || numero > 10) {
            alert('Fuera de rango: ingresa un número entre 1 y 10.');
            setMessage('Fuera de rango: ingresa un número entre 1 y 10.', 'error');
            continue; // no consume intento
        }

        if (yaUsado(intentos, numero)) {
            // repetido no consume intento
            actualizarHistorial(intentos);
            continue;
        }

        // Consumir intento válido
        intentos.push(numero);
        actualizarHistorial(intentos);

        if (numero === numAzar) {
            alert('¡Felicidades! Acierto.');
            setMessage(`¡Acierto! Ganaste en ${intentos.length} intento(s).`, 'success');
            return 'win';
        } else {
            const restantes = maxIntentos - intentos.length;
            if (restantes > 0) {
                alert('Número incorrecto. Intenta de nuevo.');
                setMessage(`Número incorrecto. Te quedan ${restantes} intento(s).`, 'error');
            } else {
                alert('Se acabaron los intentos. Fin de juego.');
                setMessage(`Fin de juego. Perdiste. El número era ${numAzar}.`, 'error');
                return 'loss';
            }
        }
    }
}

// Bucle principal: jugar y preguntar si repetir
actualizarRecordUI();
setMessage('Presiona aceptar en el siguiente prompt para iniciar una partida.');

while (true) {
    const resultado = jugarUnaPartida();
    if (resultado === 'win') {
        trackRecord.wins += 1;
    } else if (resultado === 'loss') {
        trackRecord.losses += 1;
    } else if (resultado === 'cancel') {
        break;
    }

    actualizarRecordUI();

    const volver = prompt('¿Deseas jugar nuevamente? (s/n)');
    if (volver === null) {
        break;
    }
    const respuesta = volver.trim().toLowerCase();
    if (respuesta === '' || respuesta[0] !== 's') {
        break;
    }
    // si respondió 's' continúa y comienza nueva partida
}

setMessage('Gracias por jugar.');


