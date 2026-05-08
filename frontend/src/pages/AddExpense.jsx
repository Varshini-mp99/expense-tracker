import React, { useState } from 'react';
import API from '../api';

export const AddExpense = () => {
    const [form, setForm] = useState({ amount: '', category: 'Food', date: '', description: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/expenses', form);
            alert("Expense Added Successfully!");
        } catch (err) { alert("Failed to add expense"); }
    };

    return (
        <div className="dashboard">
            <div className="card">
                <h2>Add New Expense</h2>
                <form onSubmit={handleSubmit}>
                    <label>Amount</label>
                    <input type="number" onChange={e => setForm({...form, amount: e.target.value})} required />
                    <label>Category</label>
                    <select onChange={e => setForm({...form, category: e.target.value})}>
                        <option value="Food">Food</option>
                        <option value="Rent">Rent</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                    </select>
                    <label>Date</label>
                    <input type="date" onChange={e => setForm({...form, date: e.target.value})} required />
                    <label>Description (Optional)</label>
                    <textarea onChange={e => setForm({...form, description: e.target.value})} />
                    <button type="submit">Save Expense</button>
                </form>
            </div>
        </div>
    );
};