import { useState } from "react";
import { useData } from "../context/DataContext.jsx";

export default function AssignmentsPage({ user }) {
  const { data, addAssignment, submitAssignment, deleteAssignment, updateAssignment } = useData();

  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const handleFile = () => {
    setModalOpen(true);
    setEditMode(false);
    setForm({ title: "", description: "", dueDate: "" });
  };

  const handleSave = () => {
    if (!form.title || !form.description || !form.dueDate) {
      alert("Please fill all fields");
      return;
    }

    if (editMode) {
      updateAssignment(selectedAssignment.id, form);
      alert("Assignment Updated");
    } else {
      addAssignment(form);
      alert("Assignment Added");
    }

    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!selectedAssignment) return alert("Select assignment!");
    deleteAssignment(selectedAssignment.id);
    alert("Assignment Deleted");
    setSelectedAssignment(null);
  };

  const submitWork = () => {
    submitAssignment({
      assignmentId: selectedAssignment.id,
      studentName: user,
      answer: "Submitted",
    });

    alert("Submitted Successfully!");
  };

  return (
    <div className="page">
      <h1>📝 Assignments</h1>

      <button onClick={handleFile} className="submit-btn">➕ Add Assignment</button>

      <select
        className="selector"
        onChange={(e) =>
          setSelectedAssignment(
            data.assignments.find((a) => a.id === e.target.value)
          )
        }
      >
        <option>Select Assignment</option>
        {data.assignments.map((a) => (
          <option key={a.id} value={a.id}>
            {a.title} — {a.dueDate}
          </option>
        ))}
      </select>

      {selectedAssignment && (
        <div className="card">
          <h3>{selectedAssignment.title}</h3>
          <p>{selectedAssignment.description}</p>
          <p>📅 Due: {selectedAssignment.dueDate}</p>

          <button className="submit-btn" onClick={submitWork}>Submit Assignment</button>
          <button className="submit-btn" onClick={() => {
            setEditMode(true);
            setModalOpen(true);
            setForm(selectedAssignment);
          }}>✏ Edit</button>

          <button className="submit-btn" style={{ background: "red" }} onClick={handleDelete}>🗑 Delete</button>
        </div>
      )}

      {modalOpen && (
        <div className="modal">
          <div className="modal-box">
            <h2>{editMode ? "Edit Assignment" : "Add Assignment"}</h2>

            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="login-input"
            />

            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="textbox"
            />

            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              className="selector"
            />

            <button className="submit-btn" onClick={handleSave}>💾 Save</button>
            <button className="submit-btn" style={{ background: "#777" }} onClick={() => setModalOpen(false)}>❌ Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
