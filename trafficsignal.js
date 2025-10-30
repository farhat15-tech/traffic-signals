let signals = ["signal1", "signal2", "signal3", "signal4"];
let index = 0;

// Function to reset all lights to RED
function resetAll() {
  signals.forEach(id => {
    const red = document.querySelector(`#${id} .red`);
    const yellow = document.querySelector(`#${id} .yellow`);
    const green = document.querySelector(`#${id} .green`);
    red.classList.add();
    yellow.classList.remove("active");
    green.classList.remove("active");
  });
}

// Function to run one light cycle
function runSignal(id) {
  resetAll();

  const red = document.querySelector(`#${id} .red`);
  const yellow = document.querySelector(`#${id} .yellow`);
  const green = document.querySelector(`#${id} .green`);

  // Green ON
  red.classList.remove("active");
  green.classList.add("active");

  // After 2s -> Yellow ON
  setTimeout(() => {
    green.classList.remove("active");
    yellow.classList.add("active");
  }, 2000);

  // After 3s -> Back to Red
  setTimeout(() => {
    yellow.classList.remove("active");
    red.classList.add("active");
  }, 3000);
}

// Repeat the cycle for all signals one by one
setInterval(() => {
  runSignal(signals[index]);
  index = (index + 1) % signals.length;
}, 4000); // 4 seconds for each light