export class Timer {
    #intervalId = null;
    #secondsRemaining = 25 * 60;
    #mode = 'work'; 
    #workDuration = 25 * 60;
    #breakDuration = 5 * 60;
    #isRunning = false;

   
    constructor(onTick, onModeChange) {
        this.onTick = onTick; 
        this.onModeChange = onModeChange;
    }

    start() {
        if (this.#isRunning) return; 
        this.#isRunning = true;

        this.#intervalId = setInterval(() => {
            if (this.#secondsRemaining > 0) {
                this.#secondsRemaining--;
                this.onTick(this.getFormattedTime());
            } else {
                this.#switchMode(); 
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
        this.#mode = 'work'; 
        this.#secondsRemaining = this.#workDuration;
        this.onModeChange(this.#mode);
        this.onTick(this.getFormattedTime());
    }

    #switchMode() {
        this.pause();
        
        if (this.#mode === 'work') {
            this.#mode = 'break';
            this.#secondsRemaining = this.#breakDuration;
        } else {
            this.#mode = 'work';
            this.#secondsRemaining = this.#workDuration;
        }
        
        this.onModeChange(this.#mode);
        this.onTick(this.getFormattedTime());
        
        this.start();
    }

    getFormattedTime() {
        const minutes = Math.floor(this.#secondsRemaining / 60);
        const seconds = this.#secondsRemaining % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}
