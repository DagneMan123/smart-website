const display = document.getElementById("display");
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 10); // Changed to 10ms for smoother display
        isRunning = true;
    }
}

function stop() {
    if (isRunning) {
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }
}

function reset() {
    clearInterval(timer);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    display.textContent = "00:00:00:00";
}

function update() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    
    // Calculate time components
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
    let seconds = Math.floor((elapsedTime / 1000)) % 60;
    let milliseconds = Math.floor((elapsedTime % 1000) / 10); // Only show 2 digits for ms
    
    // Format with leading zeros
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");
    
    // Update display (fixed template literal syntax)
    display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}

// Optional: Add keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        if (isRunning) stop();
        else start();
    } else if (e.code === 'KeyR') {
        reset();
    }
});