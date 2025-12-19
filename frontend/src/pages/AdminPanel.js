import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ProjectManagement from '../components/admin/ProjectManagement';
import ClientManagement from '../components/admin/ClientManagement';
import ContactList from '../components/admin/ContactList';
import SubscriberList from '../components/admin/SubscriberList';
import './AdminPanel.css';

const AdminPanel = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="admin-panel">
            <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <h2>Admin Panel</h2>
                </div>
                <nav className="sidebar-nav">
                    <Link to="/admin/projects">Projects</Link>
                    <Link to="/admin/clients">Clients</Link>
                    <Link to="/admin/contacts">Contact Forms</Link>
                    <Link to="/admin/subscribers">Subscribers</Link>
                    <Link to="/">Back to Site</Link>
                </nav>
            </div>
            
            <div className="admin-content">
                <Routes>
                    <Route path="projects" element={<ProjectManagement />} />
                    <Route path="clients" element={<ClientManagement />} />
                    <Route path="contacts" element={<ContactList />} />
                    <Route path="subscribers" element={<SubscriberList />} />
                </Routes>
            </div>
        </div>
    );
};

export default AdminPanel;