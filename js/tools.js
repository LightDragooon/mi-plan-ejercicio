export function initTools() {
    const toolsModal = document.getElementById('tools-modal');
    if (!toolsModal) return;

    const toolsBtn = document.getElementById('tools-btn');
    const closeToolsModalBtn = document.getElementById('close-tools-modal');
    const tabs = toolsModal.querySelectorAll('.tool-tab');
    const contents = toolsModal.querySelectorAll('.tool-content');

    toolsBtn.addEventListener('click', () => {
        toolsModal.classList.remove('hidden');
        toolsModal.classList.add('flex');
    });

    closeToolsModalBtn.addEventListener('click', () => {
        toolsModal.classList.add('hidden');
        toolsModal.classList.remove('flex');
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('tab-active'));
            tab.classList.add('tab-active');
            contents.forEach(c => c.classList.add('hidden'));
            document.getElementById(tab.dataset.tab + '-content').classList.remove('hidden');
        });
    });

    // Inyectar HTML desde los templates y lógica para cada herramienta
    setupTabata();
    setupStopwatch();
    setupTimer();
}

// Helper para formato de tiempo
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
}

function setupTabata() {
    const content = document.getElementById('tabata-content');
    const template = document.getElementById('tabata-template');
    content.innerHTML = ''; // Limpiar
    content.appendChild(template.content.cloneNode(true));
    
    let tabataInterval;
    let state = {
        running: false,
        phase: 'work', // work, rest
        currentRound: 1,
        timeLeft: 0,
    };

    const display = document.getElementById('tabata-display');
    const status = document.getElementById('tabata-status');
    const workInput = document.getElementById('tabata-work');
    const restInput = document.getElementById('tabata-rest');
    const roundsInput = document.getElementById('tabata-rounds');
    const startBtn = document.getElementById('tabata-start');
    const stopBtn = document.getElementById('tabata-stop');

    const synth = new Tone.Synth().toDestination();

    function stopTabata() {
        clearInterval(tabataInterval);
        state.running = false;
        display.textContent = '00:00';
        status.textContent = 'Configurar';
        [workInput, restInput, roundsInput, startBtn].forEach(el => el.disabled = false);
    }

    function tick() {
        state.timeLeft--;
        display.textContent = `00:${state.timeLeft.toString().padStart(2, '0')}`;

        if (state.timeLeft <= 0) {
            if (state.phase === 'work') {
                if (state.currentRound >= roundsInput.value) {
                    synth.triggerAttackRelease("C5", "0.5s", Tone.now());
                    status.textContent = '¡Completado!';
                    stopTabata();
                    return;
                }
                synth.triggerAttackRelease("A4", "0.2s", Tone.now());
                state.phase = 'rest';
                state.timeLeft = parseInt(restInput.value);
                status.textContent = `Ronda ${state.currentRound}/${roundsInput.value} - Descanso`;
            } else {
                state.currentRound++;
                state.phase = 'work';
                state.timeLeft = parseInt(workInput.value);
                status.textContent = `Ronda ${state.currentRound}/${roundsInput.value} - Trabajo`;
                synth.triggerAttackRelease("E5", "0.2s", Tone.now());
            }
        } else if (state.timeLeft <= 3) {
             synth.triggerAttackRelease("E4", "0.1s", Tone.now());
        }
    }

    startBtn.addEventListener('click', () => {
        if (state.running) return;
        state.running = true;
        
        [workInput, restInput, roundsInput, startBtn].forEach(el => el.disabled = true);
        
        state.currentRound = 1;
        state.phase = 'work';
        state.timeLeft = parseInt(workInput.value);
        status.textContent = `Ronda 1/${roundsInput.value} - Trabajo`;
        synth.triggerAttackRelease("C5", "0.2s", Tone.now());

        tabataInterval = setInterval(tick, 1000);
    });

    stopBtn.addEventListener('click', stopTabata);
}

function setupStopwatch() {
    const content = document.getElementById('stopwatch-content');
    const template = document.getElementById('stopwatch-template');
    content.innerHTML = ''; // Limpiar
    content.appendChild(template.content.cloneNode(true));
    
    let stopwatchInterval;
    let elapsedTime = 0;
    let running = false;
    const display = document.getElementById('stopwatch-display');

    function updateDisplay() {
        const totalSeconds = Math.floor(elapsedTime / 1000);
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const seconds = (totalSeconds % 60).toString().padStart(2, '0');
        const milliseconds = (elapsedTime % 1000).toString().padStart(3, '0').slice(0, 2);
        display.textContent = `${minutes}:${seconds}.${milliseconds}`;
    }

    document.getElementById('stopwatch-start').addEventListener('click', () => {
        if (running) return;
        running = true;
        const startTime = Date.now() - elapsedTime;
        stopwatchInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);
    });

    document.getElementById('stopwatch-pause').addEventListener('click', () => {
        clearInterval(stopwatchInterval);
        running = false;
    });

    document.getElementById('stopwatch-reset').addEventListener('click', () => {
        clearInterval(stopwatchInterval);
        running = false;
        elapsedTime = 0;
        updateDisplay();
    });
}

function setupTimer() {
    const content = document.getElementById('timer-content');
    const template = document.getElementById('timer-template');
    content.innerHTML = ''; // Limpiar
    content.appendChild(template.content.cloneNode(true));
    
    let timerInterval;
    let running = false;
    const display = document.getElementById('timer-display');
    const minutesInput = document.getElementById('timer-minutes');
    const secondsInput = document.getElementById('timer-seconds');
    const synth = new Tone.Synth().toDestination();

    function resetTimer() {
        clearInterval(timerInterval);
        running = false;
        const totalSeconds = (parseInt(minutesInput.value) * 60) + parseInt(secondsInput.value);
        display.textContent = formatTime(totalSeconds || 0);
        minutesInput.disabled = false;
        secondsInput.disabled = false;
    }

    document.getElementById('timer-start').addEventListener('click', () => {
        if (running) return;
        
        let totalSeconds = (parseInt(minutesInput.value) * 60) + parseInt(secondsInput.value);
        if (totalSeconds <= 0) return;

        running = true;
        minutesInput.disabled = true;
        secondsInput.disabled = true;

        timerInterval = setInterval(() => {
            totalSeconds--;
            display.textContent = formatTime(totalSeconds);

            if (totalSeconds <= 0) {
                clearInterval(timerInterval);
                running = false;
                synth.triggerAttackRelease("C5", "0.8s", Tone.now());
                minutesInput.disabled = false;
                secondsInput.disabled = false;
            }
        }, 1000);
    });

    document.getElementById('timer-reset').addEventListener('click', resetTimer);
    minutesInput.addEventListener('change', resetTimer);
    secondsInput.addEventListener('change', resetTimer);

    resetTimer(); // Set initial display
}