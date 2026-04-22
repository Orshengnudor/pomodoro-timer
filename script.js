let time = 25 * 60; // 25 minutes
let interval = null;

function updateDisplay() {
  let mins = Math.floor(time / 60);
  let secs = time % 60;

  document.getElementById("timer").innerText =
    String(mins).padStart(2, '0') + ":" +
    String(secs).padStart(2, '0');
}

function start() {
  if (interval) return;

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(interval);
      interval = null;
      alert("Time's up!");
    }
  }, 1000);
}

function pause() {
  clearInterval(interval);
  interval = null;
}

function reset() {
  pause();
  time = 25 * 60;
  updateDisplay();
}

updateDisplay();
