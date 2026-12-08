import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

export const DEFAULT_PROFILE = {
  name: 'MUHAMMED ANAS K.T',
  role: 'FULL-STACK ENGINEER',
  heroTagline: 'Turning Ideas Into Impactful\nDigital Experiences.',
  heroImage: '/image/hero-waist-cutout.png',
  aboutBio:
    'Full Stack MERN Developer with hands-on experience building and shipping real-world web applications. Strong foundation in React.js, Node.js, Express.js, MongoDB, and PostgreSQL — turning clean, scalable code into functional products that make an impact.',
  aboutImage: '/image/anas_hero_cutout.png',
  yearsExp: '2+',
  projectsCount: '15+',
  commitment: '100%',
  resumeUrl: '/Muhammed-Anas-KT-Resume.pdf',
  email: 'muhammedanas8727@gmail.com',
  phone: '8075328727',
  location: 'Mannarkkad, Palakkad, Kerala, India',
  github: 'https://github.com/anasmuhammed-2k25',
  linkedin: 'https://www.linkedin.com/in/muhammed-anas-kt-46a760387',
};

const ProfileContext = createContext({
  profile: DEFAULT_PROFILE,
  refreshProfile: () => {},
  resolveMediaUrl: (u) => u,
});

export const resolveMediaUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  if (path.startsWith('/images/') && API_URL) {
    return `${API_URL}${path}`;
  }
  return path;
};

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  const refreshProfile = useCallback(() => {
    if (!API_URL) return;
    fetch(`${API_URL}/profile`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && data?.data) {
          setProfile((prev) => ({
            ...prev,
            ...Object.fromEntries(
              Object.entries(data.data).filter(([, v]) => v !== undefined && v !== null && v !== '')
            ),
          }));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  return (
    <ProfileContext.Provider value={{ profile, refreshProfile, resolveMediaUrl }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);
