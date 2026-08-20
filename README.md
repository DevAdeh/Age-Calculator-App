# Frontend Mentor - Age Calculator Challenge

This is a solution to the [Age Calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-challenge-your-challenge-id). Frontend Mentor challenges help developers improve their coding skills by providing realistic professional designs.

##  Live Demo

Check out the live version of this project here: [INSERT YOUR LIVE LINK HERE]

## GitHub Repository 
Check out the solution url of this project here:
[ INSERT YOUR SOLUTION URL HERE]

##  Project Overview

When asked to build this challenge, I focused on creating a highly accurate calculation engine that handles all the "edge cases" of the calendar (like leap years and varying month lengths) while maintaining a smooth, responsive user interface.

### My Goals
- [x] Implement precise age calculation logic (years, months, days).
- [x] Handle complex date validation (preventing future dates and invalid calendar dates like Feb 30th).
- [x] Create a unique, asymmetric UI using advanced CSS border-radius techniques.
- [x] Ensure full responsiveness across mobile, tablet, and desktop.

### Skills I Improved
- **Advanced CSS Layouts:** Using `min()` functions and complex `border-radius` for unique shapes.
- **Date Logic:** Mastering the `Date` object in JavaScript to handle "borrowing" days and months.
- **Form Validation:** Implementing real-time error feedback for user inputs.

##  Technologies Used

- **HTML5:** Semantic structure for accessibility.
- **CSS3:** Custom properties (variables), Flexbox, and responsive media queries.
- **JavaScript (ES6+):** DOM manipulation and complex date arithmetic.

## Key Implementation Details

### The "Asymmetric" Card Design
To achieve the signature look of the card, I utilized the four-value `border-radius` property in CSS. By applying a significantly larger radius to the bottom-right corner compared to the others, I created the organic, sweeping curve required by the design.

### The Calculation Engine
The core logic avoids simple subtraction. Instead, it uses a "borrowing" algorithm:
1. It performs initial subtraction of years, months, and days.
2. If the day difference is negative, it "borrows" the total number of days from the previous month.
3. If the month difference is negative, it "borrows" a year and adds 12 months to the count.
This ensures that the age remains accurate regardless of which month or leap year the user was born in.

