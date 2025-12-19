import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminStyles.css';

const ProjectManagement = () => {
    const [projects, setProjects] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        description: ''
    });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        const response = await axios.get('http://localhost:5000/api/projects');
        setProjects(response.data);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        
        // Preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const data = new FormData();
        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('image', image);

        try {
            await axios.post('http://localhost:5000/api/projects', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchProjects();
            setFormData({ name: '', description: '' });
            setImage(null);
            setImagePreview(null);
            alert('Project added successfully!');
        } catch (error) {
            alert('Error adding project');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            await axios.delete(`http://localhost:5000/api/projects/${id}`);
            fetchProjects();
        }
    };

    return (
        <div className="admin-section">
            <h2>Project Management</h2>
            
            <form onSubmit={handleSubmit} className="admin-form">
                <h3>Add New Project</h3>
                
                <div className="form-group">
                    <label>Project Name</label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label>Project Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        required
                    />
                    {imagePreview && (
                        <img src={imagePreview} alt="Preview" className="image-preview" />
                    )}
                </div>
                
                <button type="submit" className="submit-btn">Add Project</button>
            </form>

            <div className="items-list">
                <h3>Existing Projects</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map((project) => (
                            <tr key={project._id}>
                                <td>
                                    <img 
                                        src={`http://localhost:5000/uploads/${project.image}`}
                                        alt={project.name}
                                        className="table-image"
                                    />
                                </td>
                                <td>{project.name}</td>
                                <td>{project.description.substring(0, 50)}...</td>
                                <td>
                                    <button 
                                        onClick={() => handleDelete(project._id)}
                                        className="delete-btn"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProjectManagement;