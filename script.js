let array = new Array(10).fill(null);
let secretPattern = [];
let timer = 60;
let timerInterval;

// Generate secret pattern
function generateSecretPattern() {
  secretPattern = [];
  for (let i = 0; i < 3; i++) {
    secretPattern.push(Math.floor(Math.random() * 10));
  }
  console.log("Secret pattern:", secretPattern);
}

function renderArray() {
  const display = document.getElementById("array-display");
  display.innerHTML = "";
  array.forEach((val, i) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.textContent = val !== null ? val : "";
    display.appendChild(cell);
  });
}

function feedback(msg, type="") {
  const fb = document.getElementById("feedback");
  fb.textContent = msg;
  fb.className = type;
}

function insertAtIndex() {
  const index = parseInt(document.getElementById("indexInput").value);
  const value = parseInt(document.getElementById("valueInput").value);

  if (isNaN(index) || isNaN(value)) {
    feedback("Enter valid index and value!", "error");
    return;
  }
  if (index < 0 || index >= array.length) {
    feedback("Index out of bounds!", "error");
    return;
  }

  for (let i = array.length - 1; i > index; i--) {
    array[i] = array[i - 1];
  }
  array[index] = value;
  renderArray();
  feedback(`Inserted ${value} at index ${index}!`, "success");
}

function deleteAtIndex() {
  const index = parseInt(document.getElementById("indexInput").value);

  if (isNaN(index)) {
    feedback("Enter a valid index!", "error");
    return;
  }
  if (index < 0 || index >= array.length) {
    feedback("Index out of bounds!", "error");
    return;
  }

  for (let i = index; i < array.length - 1; i++) {
    array[i] = array[i + 1];
  }
  array[array.length - 1] = null;
  renderArray();
  feedback(`Deleted element at index ${index}.`, "success");
}

function searchPattern() {
  const patternStr = document.getElementById("patternInput").value.trim();
  if (!patternStr) {
    feedback("Enter a valid pattern (e.g., 1,2,3)", "error");
    return;
  }

  const pattern = patternStr.split(",").map(n => parseInt(n.trim()));

  for (let i = 0; i <= array.length - pattern.length; i++) {
    const segment = array.slice(i, i + pattern.length);

    // Highlight search
    const cells = document.querySelectorAll(".cell");
    cells.forEach(c => c.classList.remove("highlight"));
    for (let j = i; j < i + pattern.length; j++) {
      cells[j].classList.add("highlight");
    }

    if (JSON.stringify(segment) === JSON.stringify(pattern)) {
      feedback(`Pattern ${pattern} found at index ${i}!`, "success");
      if (JSON.stringify(pattern) === JSON.stringify(secretPattern)) {
        feedback("🎉 Level Complete! You cracked the code!", "success");
        clearInterval(timerInterval);
      }
      return;
    }
  }

  feedback("Pattern not found.", "error");
}

function resetArray() {
  array.fill(null);
  renderArray();
  feedback("Array reset.");
  generateSecretPattern();
  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  timer = 60;
  document.getElementById("timer").textContent = `⏳ Time left: ${timer}s`;

  timerInterval = setInterval(() => {
    timer--;
    document.getElementById("timer").textContent = `⏳ Time left: ${timer}s`;
    if (timer <= 0) {
      clearInterval(timerInterval);
      feedback("💀 Time’s up! Game Over.", "error");
    }
  }, 1000);
}

window.onload = () => {
  renderArray();
  generateSecretPattern();
  startTimer();
};

