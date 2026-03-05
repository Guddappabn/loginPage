import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
    const username = localStorage.getItem('username');
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('username');
        navigate('/');
    };

    return (
        <div style={styles.container}>
            <div style={styles.welcomeBox}>
                <h1 style={styles.title}>Welcome, {username}!</h1>
                <p style={styles.message}>You have successfully logged in.</p>
                <button onClick={handleLogout} style={styles.logoutButton}>
                    Logout
                </button>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        margin: 0,
        fontFamily: 'Arial, sans-serif'
    },
    welcomeBox: {
        backgroundColor: 'white',
        padding: '3rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        width: '100%',
        maxWidth: '500px'
    },
    title: {
        color: '#28a745',
        marginBottom: '1rem',
        fontSize: '2.5rem'
    },
    message: {
        color: '#666',
        marginBottom: '2rem',
        fontSize: '1.2rem'
    },
    logoutButton: {
        backgroundColor: '#dc3545',
        color: 'white',
        padding: '0.75rem 2rem',
        border: 'none',
        borderRadius: '4px',
        fontSize: '1rem',
        cursor: 'pointer',
        transition: 'background-color 0.3s'
    }
};

export default Welcome;
