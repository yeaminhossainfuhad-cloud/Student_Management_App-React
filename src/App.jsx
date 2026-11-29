import { useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

const STORAGE_KEY = "students";

// Load saved students once, when the app first renders.
function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [students, setStudents] = useState(loadStudents);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  // Bonus: save to LocalStorage whenever the list changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const addStudent = (data) => {
    setStudents((prev) => [{ id: crypto.randomUUID(), ...data }, ...prev]);
  };

  const updateStudent = (id, data) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudent?.id === id) setEditingStudent(null);
  };

  // Search by name (case-insensitive).
  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    return term
      ? students.filter((s) => s.name.toLowerCase().includes(term))
      : students;
  }, [students, search]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Management</h1>
        <p className="total">
          <strong>{students.length}</strong>{" "}
          {students.length === 1 ? "student" : "students"} enrolled
        </p>
      </header>

      <main className="layout">
        <StudentForm
          editingStudent={editingStudent}
          onAdd={addStudent}
          onUpdate={updateStudent}
          onCancelEdit={() => setEditingStudent(null)}
        />

        <section className="panel">
          <div className="list-head">
            <h2>Student list</h2>
            <input
              type="search"
              className="search"
              placeholder="Search by name"
              aria-label="Search students by name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <StudentList
            students={filteredStudents}
            hasStudents={students.length > 0}
            onEdit={setEditingStudent}
            onDelete={deleteStudent}
          />
        </section>
      </main>
    </div>
  );
}
