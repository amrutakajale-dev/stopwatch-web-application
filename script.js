let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let laps = [];

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const lapBtn = document.getElementById("lap");
const resetBtn = document.getElementById("reset");
const lapsList = document.getElementById("laps");
const themeToggle = document.getElementById("themeToggle");

function formatTime(ms) {
  const date = new Date(ms);
  return (
    String(date.getUTCHours()).padStart(2, "0") + ":" +
    String(date.getUTCMinutes()).padStart(2, "0") + ":" +
    String(date.getUTCSeconds()).padStart(2, "0") + "." +
    String(date.getUTCMilliseconds()).padStart(3, "0")
  );
}

function updateDisplay() {
  elapsedTime = Date.now() - startTime;
  display.textContent = formatTime(elapsedTime);
}

startBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
    running = true;
    startBtn.textContent = "Pause";
    lapBtn.disabled = false;
  } else {
    clearInterval(timerInterval);
    running = false;
    startBtn.textContent = "Start";
  }
});

lapBtn.addEventListener("click", () => {
  laps.push(elapsedTime);
  renderLaps();
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  laps = [];
  display.textContent = "00:00:00.000";
  startBtn.textContent = "Start";
  lapBtn.disabled = true;
  lapsList.innerHTML = "";
});

function renderLaps() {
  lapsList.innerHTML = "";

  const min = Math.min(...laps);
  const max = Math.max(...laps);

  laps.forEach((lap, index) => {
    const li = document.createElement("li");
    li.textContent = `Lap ${index + 1} - ${formatTime(lap)}`;

    if (lap === min) li.classList.add("best");
    if (lap === max) li.classList.add("worst");

    lapsList.appendChild(li);
  });
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
