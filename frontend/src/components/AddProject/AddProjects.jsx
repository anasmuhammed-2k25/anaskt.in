import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./addprojects.css";
import Input from "../Input/Input";
import Button from "../Button/Button";

import { API_URL, apiFetch } from '../../api';

const AddProjects = () => {
  const navigate = useNavigate();
  const fileRef = useRef();
  const thumbRef = useRef();

  const [form, setForm] = useState({
    title: "",
    category: "Full-Stack",
    description: "",
    tags: "",
    github: "",
    demo: "",
    image: "",
    thumbnailPreview: "",
    thumbnailUrl: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFilePreview = (e, previewKey) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, [previewKey]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    let newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.github.trim()) newErrors.github = "GitHub link is required";
    if (!form.demo.trim()) newErrors.demo = "Demo link is required";
    if (!fileRef.current?.files[0] && !thumbRef.current?.files[0]) {
      newErrors.image = "Upload at least a Project Image or Thumbnail";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = async () => {
    setSuccess("");
    if (!validate()) return;

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("category", form.category || "Full-Stack");
      formData.append("description", form.description);
      formData.append("github", form.github);
      formData.append("demo", form.demo);
      formData.append(
        "tags",
        JSON.stringify(
          form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : []
        )
      );

      if (fileRef.current?.files[0]) {
        formData.append("image", fileRef.current.files[0]);
      }
      if (thumbRef.current?.files[0]) {
        formData.append("thumbnail", thumbRef.current.files[0]);
      } else if (form.thumbnailUrl.trim()) {
        formData.append("thumbnailUrl", form.thumbnailUrl.trim());
      }

      const res = await apiFetch(`${API_URL}/projects`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!data.success) {
        setErrors({ api: data.message });
        return;
      }

      setForm({
        title: "",
        category: "Full-Stack",
        description: "",
        tags: "",
        github: "",
        demo: "",
        image: "",
        thumbnailPreview: "",
        thumbnailUrl: "",
      });

      if (fileRef.current) fileRef.current.value = "";
      if (thumbRef.current) thumbRef.current.value = "";
      setErrors({});
      setSuccess("Project & Thumbnail added successfully ✅");
    } catch {
      setErrors({ api: "Could not reach backend server." });
    }
  };

  const activeThumb = form.thumbnailPreview || form.thumbnailUrl;

  return (
    <div className="add-project-container">
      <button className="admin-back-link" onClick={() => navigate("/admin")}>
        <FaArrowLeft /> Back to Dashboard
      </button>

      <div className="card">
        <h2>Add Project</h2>

        <Input
          label="Title"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}

        <Input
          label="Category"
          value={form.category}
          onChange={(e) => handleChange("category", e.target.value)}
          placeholder="e.g. Full-Stack MERN"
        />

        <Input
          label="Description"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
        {errors.description && <span className="error-text">{errors.description}</span>}

        <Input
          label="Tags (comma separated)"
          value={form.tags}
          onChange={(e) => handleChange("tags", e.target.value)}
          placeholder="React.js, Node.js, MongoDB"
        />

        <Input
          label="GitHub Link"
          value={form.github}
          onChange={(e) => handleChange("github", e.target.value)}
        />
        {errors.github && <span className="error-text">{errors.github}</span>}

        <Input
          label="Live Demo Link"
          value={form.demo}
          onChange={(e) => handleChange("demo", e.target.value)}
        />
        {errors.demo && <span className="error-text">{errors.demo}</span>}

        {/* Dedicated Thumbnail Section */}
        <div className="thumbnail-upload-box">
          <div className="input-group">
            <label>Project Thumbnail (Card Cover)</label>
            <input
              type="file"
              accept="image/*"
              ref={thumbRef}
              onChange={(e) => handleFilePreview(e, "thumbnailPreview")}
            />
          </div>
          <Input
            label="Or Paste Thumbnail URL"
            value={form.thumbnailUrl}
            onChange={(e) => handleChange("thumbnailUrl", e.target.value)}
            placeholder="https://..."
          />
          {activeThumb && (
            <img src={activeThumb} alt="Thumbnail preview" className="preview-img" />
          )}
        </div>

        {/* Main Showcase Image */}
        <div className="input-group">
          <label>Main Project Screenshot / Image</label>
          <input
            type="file"
            accept="image/*"
            ref={fileRef}
            onChange={(e) => handleFilePreview(e, "image")}
          />
        </div>
        {errors.image && <span className="error-text">{errors.image}</span>}

        {form.image && <img src={form.image} alt="Main preview" className="preview-img" />}

        <Button text="Add Project" onClick={handleAdd} />

        {errors.api && <p className="error-text">{errors.api}</p>}
        {success && <p className="success-text">{success}</p>}
      </div>
    </div>
  );
};

export default AddProjects;
