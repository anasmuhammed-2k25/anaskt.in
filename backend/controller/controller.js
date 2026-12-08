import Skill, { Experience, Project, Profile, ContactMessage } from "../model/portfolioSchema.js";

// ➤ ADD SKILL
export const addnewskill = async (req, res) => {
  try {
    const { name, icon, category } = req.body;

    if (!name || !icon) {
      return res.json({
        success: false,
        message: "Name and icon are required"
      });
    }

    const skills = await Skill.findOne({ name });

    if (skills) {
      return res.json({
        success: false,
        message: "This skill already added"
      });
    }

    await Skill.create({
      name,
      icon,
      category: category || "frontend"
    });

    res.json({
      success: true,
      message: "Skill added"
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

// ➤ GET SKILLS
export const getskilllist = async (req, res) => {
  try {
    const skills = await Skill.find({});
    res.json({
      success: true,
      data: skills
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false
    });
  }
};

// ➤ ADD PROJECT
export const addProject = async (req, res) => {
  try {
    const { title, description, github, demo, category, thumbnailUrl } = req.body;
    const tags = req.body.tags ? JSON.parse(req.body.tags) : [];

    const mainImageFile = req.files?.image?.[0] || req.file;
    const thumbFile = req.files?.thumbnail?.[0];

    if (!mainImageFile && !thumbFile) {
      return res.json({ success: false, message: "Project image or thumbnail is required" });
    }

    const imagePath = mainImageFile
      ? `/images/${mainImageFile.filename}`
      : `/images/${thumbFile.filename}`;
    const thumbnailPath = thumbFile
      ? `/images/${thumbFile.filename}`
      : (thumbnailUrl || "");

    const newProject = await Project.create({
      title,
      category: category || "Full-Stack",
      description,
      tags,
      github,
      demo,
      image: imagePath,
      thumbnail: thumbnailPath
    });

    res.json({
      success: true,
      message: "Project added successfully",
      data: newProject
    });
  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ success: false });
  }
};

// ➤ GET ALL PROJECTS
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    console.log("FETCH ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

// ➤ ADD EXPERIENCE
export const addExperience = async (req, res) => {
  try {
    const { year, title, company, description } = req.body;

    if (!year || !title || !company || !description) {
      return res.json({
        success: false,
        message: "All fields required"
      });
    }

    const newExp = await Experience.create({
      year,
      title,
      company,
      description
    });

    res.json({
      success: true,
      message: "Experience added",
      data: newExp
    });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ success: false });
  }
};

// ➤ GET EXPERIENCE
export const getExperience = async (req, res) => {
  try {
    const data = await Experience.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data
    });
  } catch (err) {
    console.log("FETCH ERROR:", err);
    res.status(500).json({ success: false });
  }
};

// ================= DELETE & UPDATE ENDPOINTS =================

export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    await Skill.findByIdAndDelete(id);
    res.json({ success: true, message: "Skill deleted successfully" });
  } catch (error) {
    console.log("DELETE SKILL ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, category } = req.body;
    await Skill.findByIdAndUpdate(id, { name, icon, category });
    res.json({ success: true, message: "Skill updated successfully" });
  } catch (error) {
    console.log("UPDATE SKILL ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    await Project.findByIdAndDelete(id);
    res.json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    console.log("DELETE PROJECT ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, github, demo, category, thumbnailUrl } = req.body;
    let tags = [];
    if (req.body.tags) {
      tags = typeof req.body.tags === "string" ? JSON.parse(req.body.tags) : req.body.tags;
    }

    const updateData = { title, description, github, demo, tags };
    if (category) updateData.category = category;

    const mainImageFile = req.files?.image?.[0] || req.file;
    const thumbFile = req.files?.thumbnail?.[0];

    if (mainImageFile) {
      updateData.image = `/images/${mainImageFile.filename}`;
    }
    if (thumbFile) {
      updateData.thumbnail = `/images/${thumbFile.filename}`;
    } else if (thumbnailUrl !== undefined && thumbnailUrl !== "") {
      updateData.thumbnail = thumbnailUrl;
    }

    await Project.findByIdAndUpdate(id, updateData);
    res.json({ success: true, message: "Project updated successfully" });
  } catch (error) {
    console.log("UPDATE PROJECT ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteExperience = async (req, res) => {
  try {
    const { id } = req.params;
    await Experience.findByIdAndDelete(id);
    res.json({ success: true, message: "Experience deleted successfully" });
  } catch (error) {
    console.log("DELETE EXPERIENCE ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateExperience = async (req, res) => {
  try {
    const { id } = req.params;
    const { year, title, company, description } = req.body;
    await Experience.findByIdAndUpdate(id, { year, title, company, description });
    res.json({ success: true, message: "Experience updated successfully" });
  } catch (error) {
    console.log("UPDATE EXPERIENCE ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ================= BRIA RMBG3 BACKGROUND REMOVAL =================

export const removeBackground = async (req, res) => {
  try {
    const apiToken = process.env.BRIA_API_TOKEN;
    if (!apiToken) {
      return res.status(400).json({
        success: false,
        message: "BRIA_API_TOKEN is not configured in backend/.env"
      });
    }

    const { image } = req.body;
    if (!image) {
      return res.status(400).json({
        success: false,
        message: "Image URL is required"
      });
    }

    const briaRes = await fetch(
      "https://engine.prod.bria-api.com/v2/image/edit/remove_background",
      {
        method: "POST",
        headers: {
          api_token: apiToken,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          image,
          model: "RMBG3"
        })
      }
    );

    const data = await briaRes.json();
    if (!briaRes.ok) {
      return res.status(briaRes.status).json({
        success: false,
        message: data?.message || "Bria API request failed",
        data
      });
    }

    const imageUrl = data?.result?.image_url || data?.result_url || data?.image_url;
    res.json({
      success: true,
      imageUrl,
      data
    });
  } catch (error) {
    console.log("BRIA RMBG3 ERROR:", error);
    res.status(500).json({ success: false, message: "Background removal failed" });
  }
};

// ================= PROFILE (HERO / ABOUT / CONTACT / RESUME) =================

export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.json({ success: true, data: profile });
  } catch (error) {
    console.log("GET PROFILE ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile({});
    }

    const fields = [
      "name",
      "role",
      "heroTagline",
      "heroImage",
      "aboutBio",
      "aboutImage",
      "yearsExp",
      "projectsCount",
      "commitment",
      "resumeUrl",
      "email",
      "phone",
      "location",
      "github",
      "linkedin"
    ];

    fields.forEach((f) => {
      if (req.body[f] !== undefined) {
        profile[f] = req.body[f];
      }
    });

    if (req.files?.heroImage?.[0]) {
      profile.heroImage = `/images/${req.files.heroImage[0].filename}`;
    }
    if (req.files?.aboutImage?.[0]) {
      profile.aboutImage = `/images/${req.files.aboutImage[0].filename}`;
    }
    if (req.files?.resume?.[0]) {
      profile.resumeUrl = `/images/${req.files.resume[0].filename}`;
    }

    await profile.save();
    res.json({ success: true, message: "Profile updated successfully", data: profile });
  } catch (error) {
    console.log("UPDATE PROFILE ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ================= CONTACT MESSAGES =================

export const submitContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    const saved = await ContactMessage.create({ name, email, message });
    res.json({ success: true, message: "Message received", data: saved });
  } catch (error) {
    console.log("SUBMIT CONTACT ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getContactMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error) {
    console.log("GET MESSAGES ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteContactMessage = async (req, res) => {
  try {
    await ContactMessage.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Message deleted" });
  } catch (error) {
    console.log("DELETE MESSAGE ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
