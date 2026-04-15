// Timer.js
// using private class fields (#) to protect internal state variables 
// so they cannot be mutated directly by the UI or outside code.

export class Timer {
    #intervalId = null;
    #secondsRemaining = 25 * 60;
    #mode = 'work'; // 'work' or 'break'
    #workDuration = 25 * 60;
    #breakDuration = 5 * 60;
    #isRunning = false;

    // We accept callbacks so the Timer doesn't directly manipulate the DOM (UI separation)
    constructor(onTick, onModeChange) {
        this.onTick = onTick; 
        this.onModeChange = onModeChange;
    }

    start() {
        if (this.#isRunning) return; // Prevent multiple intervals
        this.#isRunning = true;

        this.#intervalId = setInterval(() => {
            if (this.#secondsRemaining > 0) {
                this.#secondsRemaining--;
                this.onTick(this.getFormattedTime());
            } else {
                this.#switchMode(); // Automatically transition mode when hitting 0
            }
        }, 1000);
    }

    pause() {
        if (!this.#isRunning) return;
        this.#isRunning = false;
        clearInterval(this.#intervalId);
    }

    reset() {
        this.pause();
        this.#mode = 'work'; // Default to work mode
        this.#secondsRemaining = this.#workDuration;
        this.onModeChange(this.#mode);
        this.onTick(this.getFormattedTime());
    }

    #switchMode() {
        this.pause();
        
        // Transition logic
        if (this.#mode === 'work') {
            this.#mode = 'break';
            this.#secondsRemaining = this.#breakDuration;
        } else {
            this.#mode = 'work';
            this.#secondsRemaining = this.#workDuration;
        }
        
        this.onModeChange(this.#mode);
        this.onTick(this.getFormattedTime());
        
        // Automatically start the next session
        this.start();
    }

    // Expose a safe way for external code to ask for the current time
    getFormattedTime() {
        const minutes = Math.floor(this.#secondsRemaining / 60);
        const seconds = this.#secondsRemaining % 60;
        // padStart ensures 9 seconds becomes '09' instead of '9'
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}
