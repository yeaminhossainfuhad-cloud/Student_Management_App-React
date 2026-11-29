export default function StudentList({ students, hasStudents, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <p className="empty">
        {hasStudents
          ? "No students match that name. Try a different search."
          : "No students yet. Add the first one using the form."}
      </p>
    );
  }

  const handleDelete = (student) => {
    if (window.confirm(`Delete ${student.name}?`)) onDelete(student.id);
  };

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td data-label="Name" className="name">{s.name}</td>
              <td data-label="Email">{s.email}</td>
              <td data-label="Phone">{s.phone}</td>
              <td data-label="Department">
                <span className="tag">{s.department}</span>
              </td>
              <td data-label="Actions" className="col-actions">
                <button className="btn small" onClick={() => onEdit(s)}>
                  Edit
                </button>
                <button className="btn small danger" onClick={() => handleDelete(s)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
