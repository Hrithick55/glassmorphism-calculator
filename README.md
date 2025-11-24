# 🧮 Basic Calculator

A simple and beautiful **Glassmorphism-styled calculator** built using **HTML, CSS, and JavaScript**.
Supports mouse clicks and full keyboard input with safe operator handling.

---

## 🚀 Features

* Glassmorphism UI with blur & gradients
* Basic arithmetic operations: `+ - * /`
* Smooth hover/active animations
* Full keyboard support
* Prevents invalid expressions (like `++`, `**`, `//`)
* Responsive layout
* Error handling for invalid calculations

---

## 🛠 Tech Stack

<p align="left">
  <img src="https://skillicons.dev/icons?i=html" height="50" />
  <img src="https://skillicons.dev/icons?i=css" height="50" />
  <img src="https://skillicons.dev/icons?i=javascript" height="50" />
</p>

---

## 📂 Project Structure

```
Basic-Calculator/
│── index.html
│── style.css
│── script.js
└── README.md
```

---


## 🎮 Keyboard Controls

| Key       | Action                |
| --------- | --------------------- |
| 0–9       | Enter numbers         |
| + - * /   | Operators             |
| .         | Decimal               |
| Enter     | Calculate             |
| Backspace | Delete last character |
| C         | Clear display         |

---

## 🧠 How It Works (Quick)

* `append()` safely adds digits/operators
* `clearDisplay()` resets the calculator
* `calculate()` executes the math using `eval()` inside `try/catch`
* `keydown` event allows full keyboard usage

---

## 🌟 Future Improvements

* Light/Dark theme toggle
* Scientific calculator features
* Calculation history
* Sound effects

---

