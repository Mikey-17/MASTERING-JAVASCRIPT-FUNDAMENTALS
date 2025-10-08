// 🎯 Part 1: JavaScript Basics (Variables, Conditionals)
function greetUser() {
  let name = document.getElementById("username").value;
  if (name) {
    document.getElementById("greeting").textContent = "Hello, " + name + "! Welcome to JavaScript 😊";
  } else {
    document.getElementById("greeting").textContent = "Please enter your name!";
  }
}

// ❤️ Part 2: Functions (Reusability)
function calculateTotal() {
  const prices = [200, 350, 150]; // array of prices
  const total = sumArray(prices);
  document.getElementById("totalResult").textContent = "Total: Ksh " + total;
}

// helper function to sum array
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}

// 🔁 Part 3: Loops (Repetition)
function showNumbers() {
  const list = document.getElementById("numberList");
  list.innerHTML = ""; // clear existing content

  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = "Number: " + i;
    list.appendChild(li);
  }
}

// 🌐 Part 4: DOM Manipulation (Interactivity)
const toggleBtn = document.getElementById("toggleBtn");
const toggleMsg = document.getElementById("toggleMsg");

toggleBtn.addEventListener("click", function() {
  toggleMsg.classList.toggle("hidden");
});
