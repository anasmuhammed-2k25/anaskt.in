import './App.css';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ProfileProvider } from './ProfileContext';
import Portfolio from './page/Portfolio';

const Dashboard = lazy(() => import('./components/Dashboard/Dashboard'));
const AddSkills = lazy(() => import('./components/addSkill/AddSkill'));
const AddProjects = lazy(() => import('./components/AddProject/AddProjects'));
const AddExperience = lazy(() => import('./addExperiance/addexperiance'));
const ListSkills = lazy(() => import('./components/ListSkills'));
const ListProjects = lazy(() => import('./components/ListProjects'));
const ListExperience = lazy(() => import('./components/ListExperience'));
const EditProfile = lazy(() => import('./components/EditProfile'));
const Messages = lazy(() => import('./components/Messages'));

function App() {
  return (
    <ProfileProvider>
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#060405' }} />}>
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
      </Suspense>
    </ProfileProvider>
  );
}

export default App;
