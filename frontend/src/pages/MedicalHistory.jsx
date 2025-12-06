import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './MedicalHistory.css';

const MedicalHistory = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('health-records');
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Temporarily show empty state - API endpoint may not be ready
        setLoading(false);
        // fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('/api/prescription-orders/my-orders');
            setOrders(response.data || []);
        } catch (error) {
            console.error('Error fetching orders:', error);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    const renderHealthRecords = () => {
        if (loading) {
            return <div className="loading-state">Loading...</div>;
        }

        if (orders.length === 0) {
            return (
                <div className="empty-state">
                    <div className="empty-icon">
                        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                            <rect x="30" y="20" width="60" height="80" rx="4" stroke="#cbd5e0" strokeWidth="2" fill="white" />
                            <line x1="40" y1="35" x2="80" y2="35" stroke="#cbd5e0" strokeWidth="2" />
                            <line x1="40" y1="45" x2="70" y2="45" stroke="#cbd5e0" strokeWidth="2" />
                            <line x1="40" y1="55" x2="75" y2="55" stroke="#cbd5e0" strokeWidth="2" />
                            <rect x="65" y="50" width="35" height="45" rx="3" stroke="#cbd5e0" strokeWidth="2" fill="white" />
                            <path d="M 70 65 L 75 70 L 85 60" stroke="#cbd5e0" strokeWidth="2" fill="none" />
                        </svg>
                    </div>
                    <h3 className="empty-title">No Data Found</h3>
                    <button
                        className="start-ordering-btn"
                        onClick={() => navigate('/dashboard')}
                    >
                        Start Ordering
                    </button>
                </div>
            );
        }

        return (
            <div className="records-list">
                {orders.map((order) => (
                    <div key={order._id} className="record-card">
                        <div className="record-header">
                            <h4>Order #{order.orderId}</h4>
                            <span className={`status-badge status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                                {order.status}
                            </span>
                        </div>
                        <div className="record-details">
                            <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                            <p><strong>Prescription:</strong> {order.prescriptionFile}</p>
                            {order.totalAmount && (
                                <p><strong>Amount:</strong> ₹{order.totalAmount.toFixed(2)}</p>
                            )}
                        </div>
                        {order.orderItems && order.orderItems.length > 0 && (
                            <div className="medicines-list">
                                <strong>Medicines:</strong>
                                <ul>
                                    {order.orderItems.map((item, idx) => (
                                        <li key={idx}>{item.name} - Qty: {item.quantity}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderHealthTrends = () => {
        return (
            <div className="empty-state">
                <div className="empty-icon">
                    <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                        <rect x="20" y="80" width="10" height="20" fill="#cbd5e0" rx="2" />
                        <rect x="35" y="60" width="10" height="40" fill="#cbd5e0" rx="2" />
                        <rect x="50" y="40" width="10" height="60" fill="#cbd5e0" rx="2" />
                        <rect x="65" y="55" width="10" height="45" fill="#cbd5e0" rx="2" />
                        <rect x="80" y="35" width="10" height="65" fill="#cbd5e0" rx="2" />
                        <path d="M 25 75 L 40 55 L 55 35 L 70 50 L 85 30" stroke="#e53e3e" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                    </svg>
                </div>
                <h3 className="empty-title">No Data Found</h3>
                <p className="empty-subtitle">Your health trends will appear here once you have order history</p>
                <button
                    className="start-ordering-btn"
                    onClick={() => navigate('/dashboard')}
                >
                    Start Ordering
                </button>
            </div>
        );
    };

    return (
        <div className="medical-history-container">
            <div className="medical-history-header">
                <h2>Medical History</h2>
            </div>

            <div className="tab-navigation">
                <button
                    className={`tab-btn ${activeTab === 'health-records' ? 'active' : ''}`}
                    onClick={() => setActiveTab('health-records')}
                >
                    Health Records
                </button>
                <button
                    className={`tab-btn ${activeTab === 'health-trends' ? 'active' : ''}`}
                    onClick={() => setActiveTab('health-trends')}
                >
                    Health Trends
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'health-records' ? renderHealthRecords() : renderHealthTrends()}
            </div>
        </div>
    );
};

export default MedicalHistory;
