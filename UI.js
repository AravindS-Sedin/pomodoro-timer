// UI.js
// Handles clear DOM manipulation, separating presentation from logic.

export const UI = {
    // Reference HTML elements
    timerDisplay: document.getElementById('timer-display'),
    modeIndicator: document.getElementById('mode-indicator'),

    updateDisplay(formattedTime) {
        // Update the view to show the exact time remaining in MM:SS format
        if (this.timerDisplay) {
            this.timerDisplay.textContent = formattedTime;
        }
    },

    updateMode(modeStr) {
        // Update DOM to visually indicate the current mode (Work vs Break)
        if (modeStr === 'break') {
            document.body.classList.add('break-mode');
            this.modeIndicator.textContent = 'Break Session';
        } else {
            document.body.classList.remove('break-mode');
            this.modeIndicator.textContent = 'Work Session';
        }
    }
};
