# 📚 StudySync – Smart Study & Consistency Tracker

## 🚀 Overview

**StudySync** is a full-stack web application designed to help students build structured study habits, track performance, and gain actionable insights to improve consistency and efficiency.

It transforms raw study data into meaningful analytics using a combination of tracking, visualization, and rule-based insights.

---

## 🎯 Features

### 🔐 Authentication

* User Signup & Login using Firebase Authentication
* Secure user-specific data storage

### 📅 Daily Planner

* Add, delete, and manage daily study tasks
* Mark tasks as completed/incomplete

### 📊 Study Session Tracker

* Log study sessions with:

  * Topic
  * Time spent
  * Problems attempted
  * Correct answers

### 📈 Dashboard

* Total study time
* Accuracy percentage
* Task completion overview

### 📊 Data Visualization

* Performance trends using charts
* Accuracy tracking over time

### 🧠 Insights Engine

* Detect weak topics (low accuracy)
* Identify inconsistency (missed days)
* Provide improvement suggestions

---

## 🏗️ Tech Stack

* **Frontend:** React (Vite), Tailwind CSS
* **Backend:** Firebase Authentication
* **Database:** Firestore
* **Charts:** Recharts

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── AddTask.jsx
│   ├── TaskList.jsx
│   ├── AddSession.jsx
│   ├── SessionList.jsx
│   ├── Chart.jsx
│   ├── Insights.jsx
│
├── pages/
│   ├── Auth.jsx
│   ├── Dashboard.jsx
│
├── utils/
│   └── stats.js
│
├── firebase.js
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-username/studysync.git
cd studysync
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Firebase

Create a `firebase.js` file and add your config:

```js
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
};
```

### 4. Run the App

```bash
npm run dev
```

---

## 🌐 Deployment

You can deploy using platforms like:

* Netlify
* Firebase Hosting

Build the project:

```bash
npm run build
```

---

## 📊 Data Model

### User

* userId
* email

### Task

* id
* title
* completed
* date
* userId

### Study Session

* id
* topic
* timeSpent
* problemsAttempted
* correctAnswers
* date
* userId

---

## 🧠 Insight Logic

* Accuracy < 50% → Weak topic detection
* No activity for 2–3 days → Inconsistency alert
* Incomplete tasks → Suggest completion

---

## 📦 Future Enhancements

* AI-based recommendations
* Personalized learning plans
* Advanced analytics (efficiency, streaks)
* Integration with coding platforms

---

## 📸 Screenshots

*Add screenshots here (Dashboard, Charts, Insights UI)*

---

## 📈 Success Metrics

* Daily active users
* Study consistency (streaks)
* Task completion rate
* Engagement with insights

---

