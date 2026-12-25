
let number = document.getElementById("number");
let status = document.getElementById("status");

let isRunning = true;
let clickCount = 0;

function changeNumber() {
    if (isRunning) {
        let randomNumber = Math.floor(Math.random() * 10) + 1;
        number.innerHTML = randomNumber;
    }
}

setInterval(changeNumber, 1000);

function toggleNumber() {
    clickCount++;

    if (clickCount % 2 !== 0) {
        isRunning = false;
        status.innerHTML = "Stopped! Click again to start.";
    } else {
        isRunning = true;
        status.innerHTML = "Running! Click to stop.";
    }
}
