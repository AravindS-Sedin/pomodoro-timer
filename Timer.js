// Timer.js
// Use Closures or private class fields (#) to protect internal state variables from being modified directly by the UI.

export class Timer {
    // Examples of private fields to protect state:
    // #intervalId = null;
    // #secondsRemaining = 25 * 60;
    // #mode = 'work'; // 'work' or 'break'

    constructor() {
        // Initialize your timer configuration here
    }

    start() {
        // Implement start and countdown logic.
        // It must count down accurately based on the remaining time.
    }

    pause() {
        // Implement pause logic.
    }

    reset() {
        // Implement reset logic (back to 25:00 or 05:00 based on mode).
    }

    // You may need methods or callbacks to notify UI when the time updates
    // or when the transition from Work to Break happens automatically.
}
