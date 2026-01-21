
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { UserManagement } from './components/UserManagement';
import { ProjectManagement } from './components/ProjectManagement';
import { ProposalGeneration } from './components/ProposalGeneration';
import { User, AuthState, Project } from './types';

// Initial owner account
const INITIAL_USERS: User[] = [
  {
    id: '1',
    email: 'admin@sssolar.com',
    password: 'admin',
    role: 'admin',
    name: 'Owner Admin',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    email: 'saurabhvanjari2019@gmail.com',
    password: 'Saurabh@123',
    role: 'admin',
    name: 'Owner Admin',
    createdAt: new Date().toISOString()
  }
];

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('sss_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('sss_projects');
    return saved ? JSON.parse(saved) : [];
  });

  const [auth, setAuth] = useState<AuthState>(() => {
    const savedAuth = localStorage.getItem('sss_auth');
    return savedAuth ? JSON.parse(savedAuth) : { user: null, isAuthenticated: false };
  });

  useEffect(() => {
    localStorage.setItem('sss_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('sss_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('sss_auth', JSON.stringify(auth));
  }, [auth]);

  const handleLogin = (email: string, pass: string) => {
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
      setAuth({ user, isAuthenticated: true });
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setAuth({ user: null, isAuthenticated: false });
  };

  const addUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const addProject = (p: Project) => {
    setProjects(prev => [...prev, p]);
  };

  const updateProject = (updated: Project) => {
    setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  return (
    <HashRouter>
      <Routes>
        <Route 
          path="/login" 
          element={
            auth.isAuthenticated ? 
            <Navigate to="/dashboard" /> : 
            <LoginForm onLogin={handleLogin} />
          } 
        />
        
        <Route 
          path="/dashboard" 
          element={
            auth.isAuthenticated ? 
            <Dashboard user={auth.user!} projects={projects} onLogout={handleLogout} /> : 
            <Navigate to="/login" />
          } 
        />

        <Route 
          path="/projects/create" 
          element={
            auth.isAuthenticated ? 
            <ProjectManagement 
              mode="create" 
              projects={projects} 
              onAddProject={addProject} 
              onLogout={handleLogout} 
              user={auth.user!} 
            /> : 
            <Navigate to="/login" />
          } 
        />

        <Route 
          path="/projects/list" 
          element={
            auth.isAuthenticated ? 
            <ProjectManagement 
              mode="list" 
              projects={projects} 
              onAddProject={addProject} 
              onUpdateProject={updateProject}
              onLogout={handleLogout} 
              user={auth.user!} 
            /> : 
            <Navigate to="/login" />
          } 
        />

        <Route 
          path="/project-proposals/generate" 
          element={
            auth.isAuthenticated ? 
            <ProposalGeneration 
              projects={projects} 
              onLogout={handleLogout} 
              user={auth.user!} 
            /> : 
            <Navigate to="/login" />
          } 
        />

        <Route 
          path="/users" 
          element={
            auth.isAuthenticated && auth.user?.role === 'admin' ? 
            <UserManagement 
              users={users} 
              onAddUser={addUser} 
              onDeleteUser={deleteUser} 
              onLogout={handleLogout}
              currentUser={auth.user!}
            /> : 
            <Navigate to="/login" />
          } 
        />

        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
