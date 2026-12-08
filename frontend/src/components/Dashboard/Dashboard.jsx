import { useNavigate } from "react-router-dom";
import "./dashboard.css";
import Button from "../Button/Button";
import {
  FaCode,
  FaBriefcase,
  FaProjectDiagram,
  FaArrowLeft,
  FaList,
  FaUserEdit,
  FaEnvelopeOpenText,
} from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          <FaArrowLeft /> View Portfolio
        </button>
        <h1>
          Admin <span>Control Panel</span>
        </h1>
        <p>Manage every section of your portfolio dynamically</p>
      </div>

      <div className="dashboard-grid">
        {/* Profile, Hero, About, Resume */}
        <div className="dashboard-card">
          <div className="card-icon">
            <FaUserEdit />
          </div>
          <h2>Profile &amp; Content</h2>
          <p>Update Hero title &amp; tagline, About bio, stats, social links, portraits, and Resume PDF.</p>
          <div className="card-actions">
            <Button text="Edit Hero, About & Resume" onClick={() => navigate("/edit-profile")} />
          </div>
        </div>

        {/* Skills Card */}
        <div className="dashboard-card">
          <div className="card-icon">
            <FaCode />
          </div>
          <h2>Skills Management</h2>
          <p>Add new technical skills or update and categorize existing ones in MongoDB.</p>
          <div className="card-actions">
            <Button text="Add New Skill" onClick={() => navigate("/addSkill")} />
            <button className="btn-outline" onClick={() => navigate("/list-skills")}>
              <FaList style={{ marginRight: "8px" }} /> Show All Skills
            </button>
          </div>
        </div>

        {/* Projects Card */}
        <div className="dashboard-card">
          <div className="card-icon">
            <FaProjectDiagram />
          </div>
          <h2>Projects Management</h2>
          <p>Showcase new case-study spreads and update your database projects.</p>
          <div className="card-actions">
            <Button text="Add New Project" onClick={() => navigate("/add-project")} />
            <button className="btn-outline" onClick={() => navigate("/list-projects")}>
              <FaList style={{ marginRight: "8px" }} /> Show All Projects
            </button>
          </div>
        </div>

        {/* Experience Card */}
        <div className="dashboard-card">
          <div className="card-icon">
            <FaBriefcase />
          </div>
          <h2>Experience Management</h2>
          <p>Keep your internship, education, and career timeline up to date.</p>
          <div className="card-actions">
            <Button text="Add Experience" onClick={() => navigate("/add-experience")} />
            <button className="btn-outline" onClick={() => navigate("/list-experience")}>
              <FaList style={{ marginRight: "8px" }} /> Show All Experience
            </button>
          </div>
        </div>

        {/* Contact Messages Card */}
        <div className="dashboard-card">
          <div className="card-icon">
            <FaEnvelopeOpenText />
          </div>
          <h2>Contact Messages</h2>
          <p>Read and manage inquiries submitted from your portfolio Contact section.</p>
          <div className="card-actions">
            <Button text="View Messages" onClick={() => navigate("/messages")} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
