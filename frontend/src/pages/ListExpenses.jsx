import React, { useState, useEffect } from 'react';
import API from '../api';

export const ListExpenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [month, setMonth] = useState(new Date().getMonth() + 1);

    useEffect(() => {
        API.get('/expenses').then(res => setExpenses(res.data));
    }, []);

    const filtered = expenses.filter(e => new Date(e.date).getMonth() + 1 === parseInt(month));

    return (
        <div className="dashboard">
            <h2>Monthly Expense List</h2>
            <select value={month} onChange={e => setMonth(e.target.value)}>
                <option value="1">January</option><option value="2">February</option>
                <option value="3">March</option><option value="4">April</option>
                <option value="5">May</option><option value="6">June</option>
                <option value="7">July</option><option value="8">August</option>
                <option value="9">September</option><option value="10">October</option>
                <option value="11">November</option><option value="12">December</option>
            </select>
            <table>
                <thead>
                    <tr><th>Date</th><th>Category</th><th>Amount</th><th>Description</th></tr>
                </thead>
                <tbody>
                    {filtered.map(exp => (
                        <tr key={exp._id}>
                            <td>{new Date(exp.date).toLocaleDateString()}</td>
                            <td>{exp.category}</td>
                            <td>${exp.amount}</td>
                            <td>{exp.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};