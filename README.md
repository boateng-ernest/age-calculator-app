# Pull Request Architecture Explained

## Age Calculator App: Code Structure Explained

This project follows a clean and organized structure, making it easy for beginners to understand how everything fits together. Here’s a breakdown of how the main file (`index.html`) is organized, along with helpful comments to guide you:

---

### 🟦 1. Head Section

- **Purpose:** Contains essential information and files needed before the content loads.
- **Includes:**
  - Page title
  - Meta tags for responsiveness and charset
  - Favicon (site icon)
  - **CSS/SASS Stylesheets** – For the look and feel of the app (like colors, fonts, layouts).
  - **Tailwind CSS** imported via CDN for utility classes
- **🌟 Tip from comments:**
  - All your style links should be placed here, _inside the head_.
  - Scripts (JS files) should NOT be in the head unless they need to change the initial DOM. Normally, add them at the end!

---

### 🟩 2. Body Section

- **Purpose:** Displays all the interactive content you see on the page.

#### a. `main` Container

- Acts as a box to hold everything (form + results).

#####  i. **Form Section**

- Lets users enter a day, month, and year.
- Each input has a label and a placeholder to guide users.
- Submit button (styled as a circle with an arrow).
- _Divider lines on both sides of the button make the form look neat._

#####  ii. **Result Section**

- Shows the calculated age after you submit the form.
- Displays years, months, and days in a big, bold font for clarity.
- Uses colored text and layout for easy reading.

#### b. **Script Tag**

- _Located at the very bottom, just before `</body>`._
- This is where your app’s logic lives (e.g., calculating the age when the user submits the form).
- **Reason:** Loading scripts last makes your page load faster and ensures all elements are ready to be used by JavaScript.

---

### 🗂️ Simplified Diagram

``` md
+------------------------+
|        HEAD            |  ← Stylesheets, meta, title
+------------------------+
|        BODY            |
|  +------------------+  |
|  |      MAIN        |  |
|  |  +----------+    |  |
|  |  |  FORM    |    |  | ← Inputs & button
|  |  +----------+    |  |
|  |  | RESULTS  |    |  | ← Shows age output
|  |  +----------+    |  |
|  +------------------+  |
|  |   SCRIPT.JS      |  | ← At the very bottom
+------------------------+
```

---

### 💡 Summary of The Architecture

- **Head:** Loads styles first.
- **Body:** Contains the visible content (`main`) and divides into a form and a results area.
- **Script:** Sits at the end for handling logic (like calculating the age).

**This layout keeps things organized, ensures fast loading, and makes your code easy to read and maintain—perfect for beginners!**
Use the comments in `index.html` as reminders for best practices!

### TODO

- **Error States:** Add error states for invalid inputs in form inputs, this includes:
  - Styling (text color, border color)
  - Error messages
- **Form Validation:** Add form validation to ensure the user enters a valid date. This includes:
  - Validation (date validation)
  - Error messages
- **Result Section:** Add result section to display the calculated age. This includes:
  - Styling (text color, border color)
  - Result messages
