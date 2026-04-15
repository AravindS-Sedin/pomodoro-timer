export const UI = {
    timerDisplay: document.getElementById('timer-display'),
    modeIndicator: document.getElementById('mode-indicator'),

    updateDisplay(formattedTime) {
        if (this.timerDisplay) {
            this.timerDisplay.textContent = formattedTime;
        }
    },

    updateMode(modeStr) {
        if (modeStr === 'break') {
            document.body.classList.add('break-mode');
            this.modeIndicator.textContent = 'Break Session';
        } else {
            document.body.classList.remove('break-mode');
            this.modeIndicator.textContent = 'Work Session';
        }
    }
};
