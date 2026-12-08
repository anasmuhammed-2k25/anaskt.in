import mongoose from "mongoose";

// SKILL
const skillSchema = new mongoose.Schema({
  name: String,
  icon: String,
  category: {
    type: String,
    default: "frontend"
  }
});

const Skill = mongoose.model("Skill", skillSchema);
export default Skill;

// PROJECT
const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: "Full-Stack"
    },
    description: {
      type: String,
      required: true
    },
    tags: {
      type: [String],
      default: []
    },
    github: {
      type: String,
      required: true
    },
    demo: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    thumbnail: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);

// EXPERIENCE
const experienceSchema = new mongoose.Schema(
  {
    year: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    company: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export const Experience = mongoose.model("Experience", experienceSchema);

// DYNAMIC SITE PROFILE (Hero, About, Contact, Resume)
const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: "MUHAMMED ANAS K.T" },
    role: { type: String, default: "FULL-STACK ENGINEER" },
    heroTagline: {
      type: String,
      default: "Turning Ideas Into Impactful\nDigital Experiences."
    },
    heroImage: { type: String, default: "/image/hero-waist-cutout.png" },
    aboutBio: {
      type: String,
      default:
        "Full Stack MERN Developer with hands-on experience building and shipping real-world web applications. Strong foundation in React.js, Node.js, Express.js, MongoDB, and PostgreSQL — turning clean, scalable code into functional products that make an impact."
    },
    aboutImage: { type: String, default: "/image/anas_hero_cutout.png" },
    yearsExp: { type: String, default: "2+" },
    projectsCount: { type: String, default: "15+" },
    commitment: { type: String, default: "100%" },
    resumeUrl: { type: String, default: "/Muhammed-Anas-KT-Resume.pdf" },
    email: { type: String, default: "muhammedanas8727@gmail.com" },
    phone: { type: String, default: "8075328727" },
    location: { type: String, default: "Mannarkkad, Palakkad, Kerala, India" },
    github: { type: String, default: "https://github.com/anasmuhammed-2k25" },
    linkedin: {
      type: String,
      default: "https://www.linkedin.com/in/muhammed-anas-kt-46a760387"
    }
  },
  { timestamps: true }
);

export const Profile = mongoose.model("Profile", profileSchema);

// CONTACT MESSAGES
const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true }
  },
  { timestamps: true }
);

export const ContactMessage = mongoose.model("ContactMessage", contactMessageSchema);
