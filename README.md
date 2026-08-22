# 🧮 Simple JavaScript Calculator

A clean, dark-themed calculator built with vanilla **HTML**, **CSS**, and **JavaScript** — no frameworks, no libraries, just the basics done well. This project is a great starting point for anyone learning DOM manipulation and event handling in JavaScript.

![Made with HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![Made with CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![Made with JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 📖 Overview

This is a simple, functional calculator web app that supports basic arithmetic operations. It was built to demonstrate core front-end concepts:

- Capturing button clicks with `querySelectorAll` and `addEventListener`
- Building up an expression string as the user types
- Evaluating the final expression and displaying the result
- Styling a responsive, centered UI with plain CSS

---

## ✨ Features

- ➕ Addition, subtraction, multiplication, and division
- 🔢 Percentage (`%`) operator support
- 🧹 **AC** button to clear the entire input
- ⌫ **Del** button to delete the last character
- 🟰 Instant result calculation on `=`
- ⚠️ Basic error handling — shows `Error` for invalid expressions instead of crashing
- 🎨 Dark mode UI with orange operator buttons and a green equals button
- 📱 Centered, compact layout that works well on both desktop and mobile browsers

---

## 🗂️ Project Structure

```
calculators project/
├── cl.html    # Markup — calculator layout and buttons
├── cl.css     # Styling — dark theme, button grid, layout
└── cl.js      # Logic — click handling, expression building, evaluation
```

---

## 🚀 Getting Started

No build tools, no dependencies, no installation required.

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. **Open it in your browser**

   Simply double-click `cl.html`, or open it directly:
   ```bash
   open "calculators project/cl.html"      # macOS
   start "calculators project/cl.html"     # Windows
   ```

   Alternatively, use a live server extension in VS Code for auto-reloading while you edit.

That's it — the calculator runs entirely in the browser with zero setup.

---

## 🕹️ How to Use

| Button       | Action                                          |
|--------------|--------------------------------------------------|
| `0`–`9`      | Enter digits                                    |
| `.`          | Add a decimal point                             |
| `+` `-` `*` `÷` | Basic arithmetic operators                   |
| `%`          | Percentage operator                             |
| `Del`        | Remove the last character entered               |
| `Ac`         | Clear the entire expression                     |
| `=`          | Evaluate the expression and display the result  |

---

## 🔧 How It Works

The calculator's logic lives in `cl.js`:

1. Every button click is captured through a single event listener attached to all `<button>` elements.
2. The text of the clicked button is appended to a running `string` variable, which represents the current expression.
3. Special buttons (`Ac`, `Del`, `=`, `÷`) are handled with dedicated conditions:
   - `Ac` resets the string and display.
   - `Del` trims the last character from the string.
   - `÷` appends a `/` symbol so the expression stays JavaScript-evaluable.
   - `=` evaluates the accumulated string and displays the result, or shows `Error` if the expression is invalid.
4. The input field is updated on every keystroke to give the user live feedback.

---

## 🛠️ Built With

- **HTML5** – semantic structure for the calculator layout
- **CSS3** – Flexbox for centering, custom color palette for the dark theme
- **Vanilla JavaScript (ES6)** – DOM events, array methods, and string manipulation

---

## 📌 Possible Improvements

Ideas for extending this project further:

- [ ] Replace `eval()` with a safer custom expression parser
- [ ] Add keyboard input support (typing numbers/operators directly)
- [ ] Add scientific calculator functions (√, x², sin, cos, etc.)
- [ ] Add memory functions (M+, M-, MR, MC)
- [ ] Add light/dark theme toggle
- [ ] Make the layout fully responsive for very small screens
- [ ] Add unit tests for the calculation logic

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙋 Author

