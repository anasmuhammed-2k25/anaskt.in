import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTrash, FaEdit } from "react-icons/fa";
import "./Dashboard/dashboard.css";

import { API_URL, apiFetch } from '../api';
const FALLBACK_IMG = "/image/ChatGPT Image Apr 26, 2026, 07_44_44 PM.png";

const resolveImg = (img) => {
  if (!img) return FALLBACK_IMG;
  if (img.startsWith("http") || img.startsWith("/image/")) return img;
  return `${API_URL}${img}`;
};

const ListProjects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    category: "Full-Stack",
    description: "",
    tags: "",
    github: "",
    demo: "",
    image: null,
    thumbnail: null,
    thumbnailUrl: "",
  });

  const fetchProjects = async () => {
    try {
      const res = await apiFetch(`${API_URL}/projects`);
      const data = await res.json();
      if (data.success) setProjects(data.data);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await apiFetch(`${API_URL}/projects/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch {
      // ignore
    }
  };

  const startEdit = (project) => {
    setEditingId(project._id);
    setEditForm({
      title: project.title,
      category: project.category || "Full-Stack",
      description: project.description,
      tags: (project.tags || []).join(", "),
      github: project.github,
      demo: project.demo,
      image: null,
      thumbnail: null,
      thumbnailUrl: project.thumbnail || "",
    });
  };

  const handleUpdate = async (id) => {
    try {
      const formData = new FormData();
      formData.append("title", editForm.title);
      formData.append("category", editForm.category);
      formData.append("description", editForm.description);
      const tagsArray = editForm.tags.split(",").map((t) => t.trim()).filter(Boolean);
      formData.append("tags", JSON.stringify(tagsArray));
      formData.append("github", editForm.github);
      formData.append("demo", editForm.demo);
      if (editForm.image) formData.append("image", editForm.image);
      if (editForm.thumbnail) {
        formData.append("thumbnail", editForm.thumbnail);
      } else if (editForm.thumbnailUrl) {
        formData.append("thumbnailUrl", editForm.thumbnailUrl);
      }

      const res = await apiFetch(`${API_URL}/projects/${id}`, {
        method: "PUT",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setEditingId(null);
        fetchProjects();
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
          All <span>Projects</span>
        </h1>
        <p>Manage projects, thumbnails, and showcase images</p>
      </div>

      <div className="dashboard-list-container">
        {projects.length === 0 ? (
          <div className="dashboard-list-empty">No projects found in database.</div>
        ) : (
          projects.map((project) => (
            <div key={project._id} className="dashboard-list-item">
              {editingId === project._id ? (
                <div className="dashboard-edit-form">
                  <div className="dashboard-edit-row">
                    <input
                      type="text"
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      placeholder="Title"
                      className="dashboard-edit-input"
                    />
                    <input
                      type="text"
                      value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                      placeholder="Category"
                      className="dashboard-edit-input"
                    />
                  </div>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    placeholder="Description"
                    className="dashboard-edit-input"
                  />
                  <input
                    type="text"
                    value={editForm.tags}
                    onChange={(e) => setEditForm({ ...editForm, tags: e.target.value })}
                    placeholder="Tags (comma separated)"
                    className="dashboard-edit-input"
                  />
                  <div className="dashboard-edit-row">
                    <input
                      type="text"
                      value={editForm.github}
                      onChange={(e) => setEditForm({ ...editForm, github: e.target.value })}
                      placeholder="GitHub URL"
                      className="dashboard-edit-input"
                    />
                    <input
                      type="text"
                      value={editForm.demo}
                      onChange={(e) => setEditForm({ ...editForm, demo: e.target.value })}
                      placeholder="Demo URL"
                      className="dashboard-edit-input"
                    />
                  </div>
                  <div className="dashboard-edit-row">
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <label className="dashboard-field-label">Upload New Thumbnail</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setEditForm({ ...editForm, thumbnail: e.target.files[0] })}
                        className="dashboard-edit-input"
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <label className="dashboard-field-label">Or Thumbnail URL</label>
                      <input
                        type="text"
                        value={editForm.thumbnailUrl}
                        onChange={(e) => setEditForm({ ...editForm, thumbnailUrl: e.target.value })}
                        placeholder="https://... or /images/..."
                        className="dashboard-edit-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="dashboard-field-label">Upload Main Showcase Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setEditForm({ ...editForm, image: e.target.files[0] })}
                      className="dashboard-edit-input"
                    />
                  </div>
                  <div className="dashboard-edit-actions">
                    <button onClick={() => handleUpdate(project._id)} className="dashboard-save-btn">
                      Save Changes
                    </button>
                    <button onClick={() => setEditingId(null)} className="dashboard-cancel-btn">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="dashboard-list-item-header">
                  <div className="dashboard-list-item-content">
                    <img
                      src={resolveImg(project.thumbnail || project.image)}
                      alt={project.title}
                      className="dashboard-project-img"
                      onError={(e) => {
                        e.target.src = FALLBACK_IMG;
                      }}
                    />
                    <div className="dashboard-list-item-content col">
                      <h3 className="dashboard-list-item-title">{project.title}</h3>
                      <span className="dashboard-list-item-subtitle">
                        {project.category || "Full-Stack"}
                        {project.thumbnail ? " · Custom Thumbnail" : ""}
                      </span>
                      <p className="dashboard-list-item-desc">
                        {project.description?.substring(0, 110)}...
                      </p>
                      <div className="dashboard-tags">
                        {project.tags?.map((t, i) => (
                          <span key={i} className="dashboard-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="dashboard-list-item-actions">
                    <button onClick={() => startEdit(project)} className="dashboard-action-btn">
                      <FaEdit />
                    </button>
                    <button onClick={() => handleDelete(project._id)} className="dashboard-action-btn delete">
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

export default ListProjects;
