<div align="center">

# 🎓 Examination System

### _Prepare. Focus. Give it your best._

A browser-based examination project built around a simple student journey:
**register → sign in → take a timed exam → see your result.**

<img src="https://img.shields.io/badge/HTML5-Structure-ea6c35?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS3-Interface-3974c6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
<img src="https://img.shields.io/badge/JavaScript-Exam%20logic-e8c943?style=for-the-badge&logo=javascript&logoColor=222222" alt="JavaScript">

</div>

---

## 🧭 The student journey

| 01 · 🪪 Register                                       | 02 · 🔐 Sign in                           | 03 · ⏱️ Take the exam                                                  | 04 · 🏁 Finish                                                |
| ------------------------------------------------------ | ----------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| Create an account with your name, email, and password. | Use the same email and password to enter. | Answer shuffled questions, move between them, and mark any for review. | Submit for a grade, or see a timeout page when time runs out. |

## 📋 Project requirements

### 🪪 Registration

- Collect first name, last name, email, password, and password confirmation.
- Require every field; names should contain alphabetical characters.
- Validate the email format.
- Require a password of at least **8 characters** and matching confirmation.
- After registration, show sign-in instead of allowing the student to register again.

### 🔐 Sign-in

- Require an email and password.
- Allow entry only when they match the student's registered details.

### 📝 Exam

- Build questions in JavaScript. Each question has question text and an array of answers; each answer has answer text and an `isCorrect` property.
- Display questions in a randomized order.
- Include a countdown/time indicator, question number, **Previous** and **Next** navigation, and a **Submit** button.
- Let students mark questions for review and jump to them from a marked-question list.
- On submission, show the student's grade and a message using their first and last name.
- If time runs out before submission, show a timeout message using their first and last name.

Example question shape:

```js
{
  questionText: "Which word completes the sentence?",
  answers: [
    { answerText: "has", isCorrect: true },
    { answerText: "have", isCorrect: false },
    { answerText: "having", isCorrect: false }
  ]
}
```

> The project brief does not specify the number of questions or the exam duration; these can be agreed on by the team.

## 🛠️ Tech stack

- **HTML** for the pages and form structure
- **CSS** for the interface and responsive layout
- **Vanilla JavaScript** for validation and exam behavior

## 🗂️ Project files

```text
📦 Examination-System
 ├── 🌐 index.html       Sign-in interface
 ├── 🎨 loginPage.css    Sign-in styles
 ├── ⚙️ loginPage.js     Current client-side sign-in validation
 ├── 📝 exam.html        Exam page placeholder
 └── 🖼️ images/          Interface images
```

## 🚧 Current progress

The repository currently contains the sign-in interface and basic client-side field validation. Registration, matching credentials to a registered account, the timed randomized exam, marked-question navigation, and grade/timeout pages are part of the project requirements and still need to be completed.

This is a front-end project with no backend authentication. Email checks can validate the address format, but confirming that an inbox actually exists requires a backend service. Do not use real passwords with this demo.

---

<div align="center">

Made with 💙 for curious minds and future high scorers.

</div>
