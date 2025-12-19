import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ContactList = () => {
    const [contacts, setContacts] = useState([]);

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        const response = await axios.get('http://localhost:5000/api/contact');
        setContacts(response.data);
    };

    return (
        <div className="admin-section">
            <h2>Contact Form Submissions</h2>
            
            <table>
                <thead>
                    <tr>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>City</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((contact) => (
                        <tr key={contact._id}>
                            <td>{contact.fullName}</td>
                            <td>{contact.email}</td>
                            <td>{contact.mobile}</td>
                            <td>{contact.city}</td>
                            <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ContactList;