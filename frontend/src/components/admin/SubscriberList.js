import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SubscriberList = () => {
    const [subscribers, setSubscribers] = useState([]);

    useEffect(() => {
        fetchSubscribers();
    }, []);

    const fetchSubscribers = async () => {
        const response = await axios.get('http://localhost:5000/api/newsletter');
        setSubscribers(response.data);
    };

    return (
        <div className="admin-section">
            <h2>Newsletter Subscribers</h2>
            <p>Total Subscribers: {subscribers.length}</p>
            
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Email Address</th>
                        <th>Subscribed Date</th>
                    </tr>
                </thead>
                <tbody>
                    {subscribers.map((subscriber, index) => (
                        <tr key={subscriber._id}>
                            <td>{index + 1}</td>
                            <td>{subscriber.email}</td>
                            <td>{new Date(subscriber.subscribedAt).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SubscriberList;