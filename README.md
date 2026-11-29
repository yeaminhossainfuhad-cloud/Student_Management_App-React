# Student Management App

A simple Student Management App built with **React** and **Vite**. Add, view, search, edit and delete students. Data is saved in the browser's LocalStorage.

## Features

- Add a student (name, email, phone, department) with form validation
- View all students in a responsive table (turns into cards on phones)
- Search students by name
- Delete a student (with a confirmation prompt)
- **Bonus:** edit a student
- **Bonus:** total student count
- **Bonus:** data persists in LocalStorage

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── main.jsx
├── App.jsx                  # State, LocalStorage, search, add/edit/delete logic
├── index.css                # Styling and responsive rules
└── components/
    ├── StudentForm.jsx      # Add / edit form with validation
    └── StudentList.jsx      # Table of students with Edit and Delete buttons
```

## Tech stack

React 18, Vite, plain CSS
