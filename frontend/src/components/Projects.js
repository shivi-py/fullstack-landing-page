import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/projects');
            setProjects(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching projects:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading projects...</div>;
    }

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title">Our Projects</h2>
                <p className="section-subtitle">
                    Explore our latest work and creative solutions
                </p>
                
                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project._id} className="project-card">
                            <div className="project-image">
                                <img 
                                    src={`http://localhost:5000/uploads/${project.image}`} 
                                    alt={project.name} 
                                />
                            </div>
                            <div className="project-content">
                                <h3>{project.name}</h3>
                                <p>{project.description}</p>
                                <button className="read-more-btn">Read More</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;