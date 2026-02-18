# PRODUCT SPECIFICATION: MathematiDaniela (Vite Version)

## 1. Project Overview
* **App Name:** MathematiDaniela (מתמטידניאלה)
* **Target Audience:** Elementary school children (Grades 1-4).
* **Tech Stack:** React + Vite, Tailwind CSS, Lucide-React icons.
* **Routing:** React Router DOM.
* **Language:** Hebrew (RTL interface).
* **Core Goal:** To teach the *method* of calculation (showing the work), not just the final result.

## 2. User Interface & Navigation
* **Home Screen:**
    * **Title:** "מתמטידניאלה" (Large, colorful, child-friendly font).
    * **Visual:** An illustration/icon of an Abacus (חשבונייה).
    * **Navigation Buttons:**
        1.  Even/Odd (זוגי/אי-זוגי)
        2.  Addition & Subtraction (חיבור וחיסור)
        3.  Multiplication & Division (כפל וחילוק)
        4.  Vertical Calculation (חישוב במאונך) - **Core Feature**

## 3. Module Specifications (The Logic)

### A. Even/Odd Numbers
* **Task:** Identify if a number is even or odd.
* **Pedagogy:** If the user mistakes, highlight the **units digit** to show why.

### B. Addition & Subtraction (Levels: 20, 100, 1000)
* **Pedagogical Feature:** "Bridging the Ten" (שבירת עשרת).
* **Visual Requirement:** Do not just show `8 + 5 = ?`.
    * Show the breakdown visually: `8 + [2] + [3] = 13`.
    * Explanation text: "First complete to 10, then add the rest."

### C. Vertical Multiplication (Long Multiplication) - CRITICAL UI
* **Constraint:** DO NOT use a single input field for the answer.
* **UI Requirement:** Implement a **Dynamic Grid (Matrix)** where each digit is a separate `<input>` box.
* **Visual Structure (Reference Diagram):**

      Row -1 (Carry):      [ ] [1]   <-- Small inputs above for "Zchira"
                           [3] [8] [4]
                         x [ ] [4] [1]
                         -------------
      Row 1 (Units):       [3] [8] [4]   <-- User fills 1 * 384
      Row 2 (Tens):    + [1] [5] [3] [6] [0] <-- User fills 4 * 384. MUST end with '0'.
                         -------------
      Row 3 (Sum):     = [1] [5] [7] [4] [4] <-- Final Addition

* **Validation Logic:** * The app must validate **every single cell**.
    * If the user forgets the placeholder '0' in Row 2, mark it red.
    * If the user misses the Carry-Over (Row -1), mark it red.

### D. Long Division (Standard Algorithm)
* **UI Requirement:** Step-by-step input fields.
    * Top Input: Quotient.
    * Middle Inputs: The result of multiplication.
    * Bottom Inputs: The result of subtraction (Remainder).
* **Visual Arrow:** Show an arrow dropping the next digit down.

## 4. Quiz & Scoring System
* **Session Length:** 20 Questions fixed.
* **Mode:** "Test Mode" - No red/green feedback *during* the test.
* **Completion:** A "Finish" button appears ONLY after Question 20.
* **Scoring Scale (Hebrew):**
    * 0-60: "לא מספיק"
    * 61-69: "מספיק"
    * 70-79: "טוב"
    * 80-89: "טוב מאוד"
    * 90-99: "מצוין"
    * 100: "מעולה!!!"
* **Summary Screen:** Must show a list of mistakes: "Your Answer" vs. "Correct Answer" + Pedagogical Explanation.

---
# CURSOR PROMPT (Instructions for AI)

Act as a Senior React Developer and EdTech Expert. 
I want to build "MathematiDaniela" using **Vite + React**.

Please read the specification above in this file carefully.

**Action Plan:**
1.  Initialize a **Vite** project with React and JavaScript/TypeScript.
2.  Install **Tailwind CSS**, **Lucide-React**, and **React Router DOM**.
3.  Set up `index.css` to support Hebrew (`dir="rtl"`).
4.  Create the **Home Screen** and the folder structure for the modules defined above.
5.  **CRITICAL:** When building the "Vertical Calculation" component, you MUST implement the **Grid Input System** exactly as described in the "Visual Structure" diagram in Section 3C. 
    * Use CSS Grid to align the inputs perfectly.
    * Ensure the "Carry Over" inputs are smaller and positioned above the numbers.

Start by setting up the project structure and the Home Screen.