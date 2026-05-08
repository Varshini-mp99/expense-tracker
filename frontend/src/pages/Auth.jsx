import React, { useState } from 'react';
import API from '../api';
import { useNavigate, Link } from 'react-router-dom';

export const Auth = ({ type }) => {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const endpoint = type === 'signup' ? '/auth/signup' : '/auth/login';
            const { data } = await API.post(endpoint, form);
            localStorage.setItem('token', data.token);
            window.location.href = '/add'; // Refresh to update Nav
        } catch (err) { alert("Invalid Credentials or User Exists"); }
    };

    return (
        <div className="auth-container">
            <div className="card">
                <h2>{type === 'signup' ? 'Create Account' : 'Login'}</h2>
                <form onSubmit={handleSubmit}>
                    {type === 'signup' && <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} required />}
                    <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} required />
                    <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required />
                    <button type="submit">{type === 'signup' ? 'Sign Up' : 'Login'}</button>
                </form>
                <p>
                    {type === 'signup' ? "Already have an account?" : "New here?"} 
                    <Link to={type === 'signup' ? '/login' : '/signup'}> Click here</Link>
                </p>
            </div>
        </div>
    );
};