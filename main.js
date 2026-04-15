import { Timer } from './Timer.js';
import { UI } from './UI.js';

const handleTick = (timeString) => {
    UI.updateDisplay(timeString);
};

const handleModeChange = (mode) => {
    UI.updateMode(mode);
};

const pomodoroTimer = new Timer(handleTick, handleModeChange);

UI.updateDisplay(pomodoroTimer.getFormattedTime());

document.getElementById('start-btn').addEventListener('click', () => {
    pomodoroTimer.start();
});

document.getElementById('pause-btn').addEventListener('click', () => {
    pomodoroTimer.pause();
});

document.getElementById('reset-btn').addEventListener('click', () => {
    pomodoroTimer.reset();
});
