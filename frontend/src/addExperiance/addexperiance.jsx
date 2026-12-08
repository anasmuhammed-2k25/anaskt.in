import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./addexperience.css";
import Input from "../components/Input/Input";
import Button from "../components/Button/Button";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const AddExperience = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    year: "",
    title: "",
    company: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    let newErrors = {};
    if (!form.year.trim()) newErrors.year = "Year is required";
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.company.trim()) newErrors.company = "Institution is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = async () => {
    setSuccess("");
    if (!validate()) return;

    try {
      const res = await fetch(`${API_URL}/experience`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        setErrors({ api: data.message });
        return;
      }

      setForm({ year: "", title: "", company: "", description: "" });
      setErrors({});
      setSuccess("Experience added successfully ✅");
    } catch {
      setErrors({ api: "Could not reach backend server." });
    }
  };

  return (
    <div className="add-exp-container">
      <button className="admin-back-link" onClick={() => navigate("/admin")}>
        <FaArrowLeft /> Back to Dashboard
      </button>

      <div className="card">
        <h2>Add Experience</h2>

        <Input
          label="Year (e.g. 2025 - 2026)"
          value={form.year}
          onChange={(e) => handleChange("year", e.target.value)}
        />
        {errors.year && <span className="error-text">{errors.year}</span>}

        <Input
          label="Title (Course / Role)"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}

        <Input
          label="Institution / Company"
          value={form.company}
          onChange={(e) => handleChange("company", e.target.value)}
        />
        {errors.company && <span className="error-text">{errors.company}</span>}

        <Input
          label="Description"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
        {errors.description && <span className="error-text">{errors.description}</span>}

        {errors.api && <span className="error-text">{errors.api}</span>}

        <Button text="Add Experience" onClick={handleAdd} />

        {success && <p className="success-text">{success}</p>}
      </div>
    </div>
  );
};

export default AddExperience;
