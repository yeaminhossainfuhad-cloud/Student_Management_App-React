import { useEffect, useState } from "react";

const EMPTY = { name: "", email: "", phone: "", department: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter the student's name.";
  if (!values.email.trim()) errors.email = "Enter an email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email, like name@example.com.";
  if (!values.phone.trim()) errors.phone = "Enter a phone number.";
  else if (!/^[0-9+\-\s()]{7,15}$/.test(values.phone))
    errors.phone = "Use 7–15 digits. You can include +, spaces or dashes.";
  if (!values.department.trim()) errors.department = "Enter a department.";
  return errors;
}

export default function StudentForm({ editingStudent, onAdd, onUpdate, onCancelEdit }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(editingStudent);

  // Fill the form when "Edit" is clicked, clear it when editing ends.
  useEffect(() => {
    setValues(editingStudent ? { ...editingStudent } : EMPTY);
    setErrors({});
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const clean = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      department: values.department.trim(),
    };

    if (isEditing) onUpdate(editingStudent.id, clean);
    else onAdd(clean);

    setValues(EMPTY);
  };

  const field = (name, label, type = "text", placeholder = "") => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={values[name]}
        onChange={handleChange}
        aria-invalid={Boolean(errors[name])}
        className={errors[name] ? "invalid" : ""}
      />
      {errors[name] && <span className="error">{errors[name]}</span>}
    </div>
  );

  return (
    <section className="panel">
      <h2>{isEditing ? "Edit student" : "Add student"}</h2>
      <form onSubmit={handleSubmit} noValidate>
        {field("name", "Student name", "text", "Ayesha Rahman")}
        {field("email", "Email", "email", "ayesha@example.com")}
        {field("phone", "Phone number", "tel", "+880 1712 345678")}
        {field("department", "Department", "text", "Computer Science")}

        <div className="actions">
          <button type="submit" className="btn primary">
            {isEditing ? "Save changes" : "Add student"}
          </button>
          {isEditing && (
            <button type="button" className="btn" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
