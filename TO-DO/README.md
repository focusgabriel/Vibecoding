# 📝 Todo App

A simple and clean **Todo List Web App** built using **HTML, CSS, and Vanilla JavaScript**.
This app allows users to manage daily tasks with persistent storage using **localStorage**.

---

## 🚀 Features

* ➕ Add new tasks
* ✅ Mark tasks as completed
* 🗑️ Delete tasks
* ⌨️ Press **Enter key** to add tasks quickly
* 💾 Saves tasks in **localStorage** (data persists after refresh)
* 🎨 Clean and responsive UI

---

## 🗂️ Project Structure

```
Todo-App/
│
├── index.html      # App structure
├── style.css       # Styling
├── app.js          # Functionality
└── README.md       # Documentation
```

---

## 🧠 How It Works

### 1. Adding Tasks

* User types into the input field and clicks **Add** or presses Enter.
* A new task object is created:

```
{ text: "Task name", completed: false }
```

---

### 2. Rendering Tasks

* Tasks are dynamically displayed using JavaScript.
* Each task appears as a list item (`<li>`).

---

### 3. Marking as Completed

* Clicking a task toggles its `completed` state.
* A CSS class is applied to show a strikethrough effect.

---

### 4. Deleting Tasks

* Each task has a delete button.
* Clicking it removes the task from the list.

---

### 5. Local Storage (Persistence)

* Tasks are saved in the browser using:

```
localStorage.setItem("tasks", JSON.stringify(tasks));
```

* When the page reloads, tasks are retrieved:

```
JSON.parse(localStorage.getItem("tasks"))
```

---

## 🛠️ How to Run

1. Download or clone the project
2. Open the project folder
3. Double-click `index.html` or open it in your browser

> ✅ No installation or server required

---

## 📌 Example Usage

1. Type a task like: `Buy groceries`
2. Click **Add**
3. Click the task to mark it complete
4. Click **X** to delete it
5. Refresh the page → your tasks remain saved

---

## 🔮 Future Improvements

* ✏️ Edit tasks
* 🔍 Filter tasks (All / Completed / Active)
* 🌙 Dark / Light mode toggle
* 📅 Due dates and reminders
* 📱 Better mobile responsiveness

---

## 👨‍💻 Author

Built using Vanilla JavaScript for learning and practice.

---

## 📄 License

Free to use and modify for personal or educational purposes.
