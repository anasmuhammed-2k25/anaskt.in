import './App.css';
import { Route, Routes } from 'react-router-dom';
import { ProfileProvider } from './ProfileContext';
import Portfolio from './page/Portfolio';
import Dashboard from './components/Dashboard/Dashboard';
import AddSkills from './components/addSkill/AddSkill';
import AddProjects from './components/AddProject/AddProjects';
import AddExperience from './addExperiance/addexperiance';
import ListSkills from './components/ListSkills';
import ListProjects from './components/ListProjects';
import ListExperience from './components/ListExperience';
import EditProfile from './components/EditProfile';
import Messages from './components/Messages';

function App() {
  return (
    <ProfileProvider>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/addSkill" element={<AddSkills />} />
        <Route path="/add-project" element={<AddProjects />} />
        <Route path="/add-experience" element={<AddExperience />} />
        <Route path="/list-skills" element={<ListSkills />} />
        <Route path="/list-projects" element={<ListProjects />} />
        <Route path="/list-experience" element={<ListExperience />} />
      </Routes>
    </ProfileProvider>
  );
}

export default App;
