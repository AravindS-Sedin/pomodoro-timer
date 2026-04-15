// main.js
// This creates the connection between your Timer logic and UI as well as handles event listeners.

import { Timer } from './Timer.js';
import { UI } from './UI.js';

// Define the callbacks that the Timer will use to communicate with the UI.
// This prevents Timer.js from knowing anything about the HTML structure.
const handleTick = (timeString) => {
    UI.updateDisplay(timeString);
};

const handleModeChange = (mode) => {
    UI.updateMode(mode);
};

// Instantiate the Timer and pass in our callbacks
const pomodoroTimer = new Timer(handleTick, handleModeChange);

// Set the initial UI display when the page loads
UI.updateDisplay(pomodoroTimer.getFormattedTime());

// Wire up your controls here:
document.getElementById('start-btn').addEventListener('click', () => {
    pomodoroTimer.start();
});

document.getElementById('pause-btn').addEventListener('click', () => {
    pomodoroTimer.pause();
});

document.getElementById('reset-btn').addEventListener('click', () => {
    pomodoroTimer.reset();
});
