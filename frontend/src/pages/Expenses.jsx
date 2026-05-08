import React, { useState, useEffect } from 'react';
import API from '../api';

export const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [form, setForm] = useState({ amount: '', category: 'Food', date: '', description: '' });
    const [month, setMonth] = useState(new Date().getMonth() + 1);

    const fetchExpenses = async () => {
        const { data } = await API.get('/expenses');
        setExpenses(data);
    };

    useEffect(() => { fetchExpenses(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await API.post('/expenses', form);
        fetchExpenses();
    };

    const filtered = expenses.filter(exp => new Date(exp.date).getMonth() + 1 === parseInt(month));

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="number" placeholder="Amount" onChange={e => setForm({...form, amount: e.target.value})} required />
                <select onChange={e => setForm({...form, category: e.target.value})}>
                    <option value="Food">Food</option><option value="Rent">Rent</option><option value="Health">Health</option>
                </select>
                <input type="date" onChange={e => setForm({...form, date: e.target.value})} required />
                <input placeholder="Description" onChange={e => setForm({...form, description: e.target.value})} />
                <button type="submit">Add</button>
            </form>
            <hr />
            <h3>Monthwise View</h3>
            <select onChange={e => setMonth(e.target.value)} value={month}>
                {[...Array(12).keys()].map(m => <option key={m+1} value={m+1}>Month {m+1}</option>)}
            </select>
            <ul>
                {filtered.map(exp => <li key={exp._id}>{exp.date.split('T')[0]} - {exp.category}: ${exp.amount}</li>)}
            </ul>
        </div>
    );
};