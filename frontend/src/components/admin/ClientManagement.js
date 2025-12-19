import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ClientManagement = () => {
    const [clients, setClients] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        designation: '',
        description: ''
    });
    const [image, setImage] = useState(null);

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        const response = await axios.get('http://localhost:5000/api/clients');
        setClients(response.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const data = new FormData();
        data.append('name', formData.name);
        data.append('designation', formData.designation);
        data.append('description', formData.description);
        data.append('image', image);

        try {
            await axios.post('http://localhost:5000/api/clients', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchClients();
            setFormData({ name: '', designation: '', description: '' });
            setImage(null);
            alert('Client added successfully!');
        } catch (error) {
            alert('Error adding client');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this client?')) {
            await axios.delete(`http://localhost:5000/api/clients/${id}`);
            fetchClients();
        }
    };

    return (
        <div className="admin-section">
            <h2>Client Management</h2>
            
            <form onSubmit={handleSubmit} className="admin-form">
                <h3>Add New Client</h3>
                
                <div className="form-group">
                    <label>Client Name</label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label>Designation</label>
                    <input
                        type="text"
                        placeholder="e.g., CEO, Designer, Developer"
                        value={formData.designation}
                        onChange={(e) => setFormData({...formData, designation: e.target.value})}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label>Testimonial/Description</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label>Client Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                        required
                    />
                </div>
                
                <button type="submit" className="submit-btn">Add Client</button>
            </form>

            <div className="items-list">
                <h3>Existing Clients</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Designation</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map((client) => (
                            <tr key={client._id}>
                                <td>
                                    <img 
                                        src={`http://localhost:5000/uploads/${client.image}`}
                                        alt={client.name}
                                        className="table-image round"
                                    />
                                </td>
                                <td>{client.name}</td>
                                <td>{client.designation}</td>
                                <td>{client.description.substring(0, 30)}...</td>
                                <td>
                                    <button 
                                        onClick={() => handleDelete(client._id)}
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

export default ClientManagement;