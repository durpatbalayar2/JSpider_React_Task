1. **Vite vs. CRA Folder & Entry Exploration (Setup + React Intro):**
* Initialize a new React project using **Vite** (`npm create vite@latest`).
* Inspect `index.html` and `src/main.jsx`. Replace the default boilerplate with a custom `<App/>` component that renders a heading, a paragraph, and an inline JavaScript expression calculating `25 * 4`.
* *Interview Check:* Be ready to explain how `createRoot` mounts the Virtual DOM onto `<div id="root">` and why Vite starts faster than Create React App (CRA).


2. **JSX Without JSX (Babel Transpilation Drill):**
* Create a component `WithoutJSX` that builds a `<div className="box"><h2>Hello Babel</h2><p>Transpiled to JS</p></div>` purely using `React.createElement()` calls—without writing any HTML-like tags.
* Render it alongside a normal JSX component to verify they produce identical output.
* *Interview Check:* Explains what Babel actually converts JSX into behind the scenes.


3. **Multi-Component Page Layout (Function-Based Components):**
* Create three separate functional components—`Navbar`, `MainContent`, and `Footer`—in individual files (`Navbar.jsx`, etc.) and assemble them inside `App.jsx`.
* *Interview Check:* Reinforces component modularity, `export default` vs. named exports, and PascalCase naming rules.



---

### Phase 2: Props, `children` Props & Default Props (Tasks 4–7)

4. **Dynamic Product Card (Basic Props & Destructuring):**
* Create a `ProductCard` component that receives `title`, `price` (in ₹), and `inStock` (boolean) via props.
* Display `"In Stock"` in green if `inStock` is `true`, or `"Out of Stock"` in red if `false`. Render 3 cards with different data in `App.jsx`.


5. **Reusable Layout Wrapper (`children` Prop):**
* Build a `SectionBox` component that applies a consistent border, padding (`16px`), and margin (`12px 0`), and renders `{children}` inside it.
* Wrap different content inside `<SectionBox>...</SectionBox>` in `App.jsx` (e.g., a user profile in one, a list of skills in another).


6. **Smart Button with Fallbacks (Default Props):**
* Create a `CustomButton` component accepting `label`, `bgColor`, and `type` using **ES6 default parameter values** (`label = "Click Here"`, `bgColor = "#2563eb"`, `type = "button"`).
* Render three buttons: one with all props passed, one with only `label`, and one with zero props.


7. **Parent-to-Child Data Flow (`props` + `.map()`):**
* In `App.jsx`, define an array of 4 student objects (`{ id, name, branch, score }`).
* Pass each object's properties down to a `StudentRow` component to render a clean list/table of students.



---

### Phase 3: State (`useState`) & Interactive Logic (Tasks 8–11)

8. **Step Counter with Limits (`useState` Functional Updates):**
* Build a `StepCounter` component with state initialized to `0`.
* Add buttons for `+1`, `+5`, `-1`, and `Reset`. Prevent the count from going below `0` and use functional state updates (`setCount(prev => prev + 1)`).


9. **Number Analyzer: Even/Odd & Positive/Negative (State + Logic):**
* Build a `NumberAnalyzer` component where the user types a number and clicks `"Analyze"` (or updates live).
* Display three badges below the input:
* **Even** or **Odd**
* **Positive**, **Negative**, or **Zero**
* **Divisible by 5** (`Yes` / `No`)




10. **Live Theme & Font Size Customizer (Multiple States):**
* Create a `TextPreview` component with two state variables: `isDark` (`false`) and `fontSize` (`16`).
* Add a `"Toggle Dark/Light Mode"` button and `"Increase Font"` / `"Decrease Font"` buttons that dynamically update the inline styles of a sample paragraph.


11. **Show/Hide Accordion FAQ (Boolean State):**
* Build an `FaqItem` component that takes `question` and `answer` as props and manages an `isOpen` boolean state (`false` by default).
* Clicking the question toggles the visibility of the answer and switches a `+` icon to `-`.



---

### Phase 4: Form Handling with Controlled Forms (Tasks 12–14)

12. **Live Character & Word Counter (Controlled `<textarea>`):**
* Create a `FeedbackBox` component with a controlled `<textarea>` (`value` and `onChange` bound to state).
* Display live **Character Count**, **Word Count**, and a warning message in red if characters exceed `150`.


13. **Simple Bill & Discount Calculator (Multiple Controlled Inputs):**
* Build a `DiscountCalculator` form with controlled inputs for `billAmount` (₹) and `discountPercent` (%).
* On form submission (`onSubmit` with `e.preventDefault()`), calculate and display the **Discount Saved** and **Final Payable Amount**.


14. **Student Registration Form with Validation & Preview (Complete Controlled Form):**
* Create a `RegistrationForm` using a **single state object** (`formData = { fullName: "", email: "", course: "React", agreeTerms: false }`) handling text input, email input, `<select>` dropdown, and `<input type="checkbox">`.
* On submit:
* Prevent default page reload.
* Validate that `fullName` is not empty, `email` includes `"@"`, and `agreeTerms` is checked (show specific error messages if invalid).
* If valid, display a summary card of the submitted registration details and clear the form.

15. **ATM Cash Withdrawal Form (Controlled Input + Conditional Logic):**
* Build an `AtmWithdrawal` component with a controlled number input for `amount` (₹) and a hardcoded account balance state initialized to `₹10,000`.
* On form submit (`onSubmit`), prevent default reload and validate:
* Amount must be greater than `0` and a multiple of `100` (e.g., ₹500, ₹100).
* Amount cannot exceed the current balance.
* If valid, deduct the amount from the balance and display `"Withdrawn ₹[amount]. Remaining Balance: ₹[newBalance]"`.




16. **Password Strength & Confirm Password Checker (Real-Time Controlled Inputs):**
* Create a `SetPasswordForm` component with two controlled password inputs: `password` and `confirmPassword`.
* As the user types, display live feedback below the fields:
* Password strength (`"Weak"` if `< 6` chars, `"Medium"` if `6–9` chars, `"Strong"` if `10+` chars).
* Match status (`"Passwords Match"` in green or `"Passwords Do Not Match"` in red).
* Disable the `"Save Password"` submit button unless the password is at least 6 characters and both fields match.




17. **Radio Button & Dropdown Quiz Question (Controlled Radio Group):**
* Build a `QuizCard` component with a controlled radio button group (`name="answer"`) for a multiple-choice question (4 options) and a `"Submit Answer"` button.
* Prevent submitting if no option is selected (`selectedOption === ""`).
* On valid submit, display whether the chosen answer is `"Correct!"` or `"Wrong Answer, try again."` along with a `"Reset"` button to clear the selection.


18. **Expense Tracker Mini-Form (Controlled Form + State Array):**
* Create an `ExpenseTracker` component with controlled inputs for `title` (text), `amount` (number in ₹), and `category` (`<select>` with options: `"Food"`, `"Travel"`, `"Bills"`).
* On form submit, validate that `title` is non-empty and `amount > 0`, add the expense object to an `expenses` array in state, clear the inputs, and render the updated list of expenses along with the **Total Spent**.


19. **Multi-Checkbox Skill Selector (Controlled Checkboxes Array):**
* Build a `SkillSelector` form with a controlled text input for `candidateName` and four checkboxes: `"HTML"`, `"CSS"`, `"JavaScript"`, and `"React"`.
* Track selected skills in a state array (`selectedSkills`). Checking adds the skill; unchecking removes it.
* On submit, validate that a name is entered and at least 2 skills are checked, then display: `"[candidateName] selected: HTML, React"`.