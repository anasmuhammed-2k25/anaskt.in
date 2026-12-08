import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./addskill.css";
import Input from "../Input/Input";
import Button from "../Button/Button";

import { API_URL, apiFetch } from '../../api';

const AddSkill = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    icon: "",
    category: "frontend",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    let newErrors = {};
    if (!form.name.trim()) newErrors.name = "Skill name is required";
    if (!form.icon.trim()) newErrors.icon = "Icon name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = async () => {
    setSuccess("");
    if (!validate()) return;

    try {
      const res = await apiFetch(`${API_URL}/skills`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        setErrors({ api: data.message });
        return;
      }

      setForm({ name: "", icon: "", category: "frontend" });
      setErrors({});
      setSuccess("Skill added successfully ✅");
    } catch {
      setErrors({ api: "Could not reach backend server." });
    }
  };

  return (
    <div className="add-skill-container">
      <button className="admin-back-link" onClick={() => navigate("/admin")}>
        <FaArrowLeft /> Back to Dashboard
      </button>

      <div className="card">
        <h2>Add Skill</h2>

        <Input
          label="Skill Name"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="e.g. React.js"
          className={errors.name ? "error" : ""}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}

        <Input
          label="Icon Name"
          value={form.icon}
          onChange={(e) => handleChange("icon", e.target.value)}
          placeholder="e.g. SiReact or FaNodeJs"
          className={errors.icon ? "error" : ""}
        />
        {errors.icon && <span className="error-text">{errors.icon}</span>}

        <div className="input-group">
          <label>Category</label>
          <select
            className="admin-select"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="databases">Databases</option>
            <option value="tools">Tools</option>
          </select>
        </div>

        {errors.api && <span className="error-text">{errors.api}</span>}

        <Button text="Add Skill" onClick={handleAdd} />

        {success && <p className="success-text">{success}</p>}
      </div>
    </div>
  );
};

export default AddSkill;
