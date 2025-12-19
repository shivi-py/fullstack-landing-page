import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Clients.css';

const Clients = () => {
    const [clients, setClients] = useState([]);

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/clients');
            setClients(response.data);
        } catch (error) {
            console.error('Error fetching clients:', error);
        }
    };

    return (
        <section id="clients" className="clients-section">
            <div className="container">
                <h2 className="section-title">Happy Clients</h2>
                <p className="section-subtitle">
                    What our clients say about us
                </p>
                
                <div className="clients-grid">
                    {clients.map((client) => (
                        <div key={client._id} className="client-card">
                            <div className="client-image">
                                <img 
                                    src={`http://localhost:5000/uploads/${client.image}`} 
                                    alt={client.name} 
                                />
                            </div>
                            <p className="client-description">"{client.description}"</p>
                            <h4 className="client-name">{client.name}</h4>
                            <span className="client-designation">{client.designation}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Clients;