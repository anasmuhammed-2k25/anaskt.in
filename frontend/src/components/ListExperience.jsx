import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTrash, FaEdit } from "react-icons/fa";
import "./Dashboard/dashboard.css";
import { API_URL, apiFetch } from '../api';

const ListExperience = () => {
  const navigate = useNavigate();
  const [experience, setExperience] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    year: "",
    title: "",
    company: "",
    description: "",
  });

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    try {
      const res = await apiFetch(`${API_URL}/experience`);
      const data = await res.json();
      if (data.success) {
        setExperience(data.data);
      }
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this experience?")) return;
    try {
      const res = await apiFetch(`${API_URL}/experience/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setExperience(experience.filter((e) => e._id !== id));
      } else {
        alert("Failed to delete experience");
      }
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  const startEdit = (exp) => {
    setEditingId(exp._id);
    setEditForm({
      year: exp.year,
      title: exp.title,
      company: exp.company,
      description: exp.description,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleUpdate = async (id) => {
    try {
      const res = await apiFetch(`${API_URL}/experience/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (data.success) {
        setExperience(
          experience.map((e) =>
            e._id === id ? { ...e, ...editForm } : e
          )
        );
        setEditingId(null);
      } else {
        alert("Failed to update experience");
      }
    } catch (err) {
      console.log("Update error:", err);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <button className="back-btn" onClick={() => navigate("/admin")}>
          <FaArrowLeft /> Back to Dashboard
        </button>
        <h1>All Experience</h1>
        <p>Manage and edit your professional experience</p>
      </div>

      <div className="dashboard-list-container">
        {experience.length === 0 ? (
          <div className="dashboard-list-empty">No experience found.</div>
        ) : (
          experience.map((exp) => (
            <div key={exp._id} className="dashboard-list-item">
              {editingId === exp._id ? (
                <div className="dashboard-edit-form">
                  <input
                    type="text"
                    placeholder="Year (e.g., 2022 - 2024)"
                    value={editForm.year}
                    onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                    className="dashboard-edit-input"
                  />
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="dashboard-edit-input"
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={editForm.company}
                    onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                    className="dashboard-edit-input"
                  />
                  <textarea
                    placeholder="Description"
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="dashboard-edit-input"
                  />
                  <div className="dashboard-edit-actions">
                    <button
                      onClick={() => handleUpdate(exp._id)}
                      className="dashboard-save-btn"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="dashboard-cancel-btn"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="dashboard-list-item-header">
                  <div className="dashboard-list-item-content col">
                    <h3 className="dashboard-list-item-title">{exp.title} <span style={{ color: "var(--c-text-muted)", fontSize: "1rem" }}>@ {exp.company}</span></h3>
                    <p className="dashboard-list-item-subtitle">{exp.year}</p>
                    <p className="dashboard-list-item-desc" style={{ marginTop: "10px" }}>{exp.description}</p>
                  </div>

                  <div className="dashboard-list-item-actions">
                    <button
                      onClick={() => startEdit(exp)}
                      className="dashboard-action-btn"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(exp._id)}
                      className="dashboard-action-btn delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListExperience;
