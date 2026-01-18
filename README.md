<img width="939" height="752" alt="image" src="https://github.com/user-attachments/assets/a82a9fa6-ab59-4406-8c81-086940bad66d" />

# File-Based-To-Do-Application
A simple **To-Do application built using Node.js, Express, EJS, and the File System (fs) module**.   This project is created as a **practice project** while learning backend fundamentals.  Instead of using a database, each task is stored as a **text file**, making it beginner-friendly and easy to understand.

## 🚀 Features
- Create tasks with a title and description
- View all created tasks on the home page
- Read full task details on a separate page
- File-based storage (no database)
- Clean and modern dark UI using Tailwind CSS

---

## 🛠 Tech Stack
- **Node.js**
- **Express.js**
- **EJS (Embedded JavaScript Templates)**
- **File System (fs)**
- **Tailwind CSS (CDN)**

---

## 📂 Project Structure
project
│
├── index.js
├── files
│ └── example.txt
│
├── views
│ ├── index.ejs
│ └── read.ejs
│
└── public


---

## ⚙️ How It Works
- Each task is saved as a `.txt` file inside the `files` folder
- File name = Task title
- File content = Task details
- Tasks are read dynamically using `fs.readdir()`
- Task details are shown using `fs.readFile()`

---

## ▶️ How to Run the Project
1. Clone the repository  
   ```bash
   git clone https://github.com/your-username/file-based-todo-app.git
Install dependencies

npm install
Start the server

node index.js
Open browser and visit

http://localhost:3000
🎯 Purpose of This Project
This project was built to:

Practice Express routing

Understand server-side rendering with EJS

Learn file handling using Node.js

Build confidence before moving to databases like MongoDB
