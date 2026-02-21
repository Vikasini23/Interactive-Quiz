# ExamPortal - Interactive Quiz

A modern, professional web-based interactive quiz application built with HTML, CSS, and vanilla JavaScript.

It features a high-fidelity user interface suitable for professional exams and knowledge tests.

## Features Included

- **10 Core Questions:** Array-driven question database.
- **One Question Per Screen:** Clean focused UI.
- **Radio Button Selections:** With customized active and visited states.
- **Navigation Options:** Previous, Next, and Pagination Dot navigation.
- **Submit Verification:** Only allowed when reaching the final question.
- **Result Metrics Screen:** Calculates Score out of 10, total percentage, correct, wrong, and skipped metrics.
- **Review System (Explanations):** An accordion detailing right/wrong status for every question alongside detailed explanations.
- **Local Storage:** High score tracking seamlessly saves state across browser sessions.
- **Modern Interactions:** Smooth CSS transitions, SVGs, custom rings for timers, gradients, and micro-interactions.
- **Timers:** Visual circular 30-second timers per question that warm user towards 0s.
- **Progress Visualization:** Top bar tracks progression through the question queue.

## Tech Stack

- `index.html`: Semantic, ARIA-accessible markup.
- `style.css`: Pure Vanilla CSS leveraging CSS Custom Properties (Variables) and extensive Keyframe implementations (No Tailwind/Bootstrap).
- `script.js`: ES6 Vanilla JS. Managing arrays, DOM Events, Timers (`setInterval`), and LocalStorage state.

## Getting Started

To test this application:

1. Clone or download this project folder.
2. Ensure you have the following files together in one folder:
   - `index.html`
   - `style.css`
   - `script.js`
3. Optional: Add an `explanation.pdf` file to the root of your directory, or utilize the in-app interactive explanation accordion provided on the results screen.
4. Open the `index.html` file in any modern web browser.
5. Take the quiz!

## Design Characteristics

The UI employs a stark "dark gradient" methodology to produce a sophisticated, serious mood. A combination of Inter and JetBrains Mono fonts balances excellent typography readability with technical precision. Subdued purples and vibrant secondary neon colors are used selectively to indicate active and actionable fields.
