import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTrash, FaEdit } from "react-icons/fa";
import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";
import "./Dashboard/dashboard.css";

import { API_URL, apiFetch } from '../api';

const getIcon = (iconName) => FaIcons[iconName] || SiIcons[iconName] || null;

const ListSkills = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", icon: "", category: "frontend" });

  const fetchSkills = async () => {
    try {
      const res = await apiFetch(`${API_URL}/skills`);
      const data = await res.json();
      if (data.success) setSkills(data.data);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) return;
    try {
      const res = await apiFetch(`${API_URL}/skills/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) setSkills((prev) => prev.filter((s) => s._id !== id));
    } catch {
      // ignore
    }
  };

  const startEdit = (skill) => {
    setEditingId(skill._id);
    setEditForm({
      name: skill.name,
      icon: skill.icon,
      category: skill.category || "frontend",
    });
  };

  const handleUpdate = async (id) => {
    try {
      const res = await apiFetch(`${API_URL}/skills/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (data.success) {
        setSkills((prev) => prev.map((s) => (s._id === id ? { ...s, ...editForm } : s)));
        setEditingId(null);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <button className="back-btn" onClick={() => navigate("/admin")}>
          <FaArrowLeft /> Back to Dashboard
        </button>
        <h1>
          All <span>Skills</span>
        </h1>
        <p>Manage and edit your skills in MongoDB</p>
      </div>

      <div className="dashboard-list-container">
        {skills.length === 0 ? (
          <div className="dashboard-list-empty">No skills found in database.</div>
        ) : (
          skills.map((skill) => {
            const IconComp = skill.icon ? getIcon(skill.icon) : null;
            return (
              <div key={skill._id} className="dashboard-list-item">
                {editingId === skill._id ? (
                  <div className="dashboard-edit-form">
                    <div className="dashboard-edit-row">
                      <input
                        type="text"
                        placeholder="Skill Name"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className="dashboard-edit-input"
                      />
                      <input
                        type="text"
                        placeholder="Icon Name (e.g. FaReact)"
                        value={editForm.icon}
                        onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })}
                        className="dashboard-edit-input"
                      />
                      <select
                        value={editForm.category}
                        onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                        className="dashboard-edit-input"
                      >
                        <option value="frontend">Frontend</option>
                        <option value="backend">Backend</option>
                        <option value="databases">Databases</option>
                        <option value="tools">Tools</option>
                      </select>
                    </div>
                    <div className="dashboard-edit-actions">
                      <button onClick={() => handleUpdate(skill._id)} className="dashboard-save-btn">
                        Save
                      </button>
                      <button onClick={() => setEditingId(null)} className="dashboard-cancel-btn">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="dashboard-list-item-header">
                    <div className="dashboard-list-item-content">
                      <div className="dashboard-skill-icon">
                        {IconComp ? <IconComp /> : <span>{skill.icon}</span>}
                      </div>
                      <div>
                        <h3 className="dashboard-list-item-title">{skill.name}</h3>
                        <span className="dashboard-list-item-subtitle">
                          {skill.category || "frontend"}
                        </span>
                      </div>
                    </div>

                    <div className="dashboard-list-item-actions">
                      <button onClick={() => startEdit(skill)} className="dashboard-action-btn">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(skill._id)} className="dashboard-action-btn delete">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ListSkills;
