import React, { useState } from 'react';
import axios from 'axios';
import './Newsletter.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            await axios.post('http://localhost:5000/api/newsletter', { email });
            setMessage('Thank you for subscribing!');
            setEmail('');
        } catch (error) {
            setMessage(error.response?.data?.message || 'Something went wrong');
        }
        
        setTimeout(() => setMessage(''), 5000);
    };

    return (
        <section className="newsletter-section">
            <div className="container">
                <h2>Subscribe to Our Newsletter</h2>
                <p>Stay updated with our latest news and updates</p>
                
                <form onSubmit={handleSubmit} className="newsletter-form">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit">Subscribe</button>
                </form>
                
                {message && <p className="newsletter-message">{message}</p>}
            </div>
        </section>
    );
};

export default Newsletter;