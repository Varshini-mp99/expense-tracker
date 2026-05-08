import React, { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import API from '../api';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

export const Stats = () => {
    const [expenses, setExpenses] = useState([]);
    const [filter, setFilter] = useState('month');

    useEffect(() => {
        API.get('/expenses').then(res => setExpenses(res.data));
    }, []);

    const getData = () => {
        const now = new Date();
        const filtered = expenses.filter(exp => {
            const d = new Date(exp.date);
            if (filter === 'day') return d.toDateString() === now.toDateString();
            if (filter === 'week') return (now - d) / 86400000 <= 7;
            if (filter === 'month') return d.getMonth() === now.getMonth();
            if (filter === 'year') return d.getFullYear() === now.getFullYear();
            return true;
        });

        const counts = {};
        filtered.forEach(e => counts[e.category] = (counts[e.category] || 0) + e.amount);

        return {
            labels: Object.keys(counts),
            datasets: [{ data: Object.values(counts), backgroundColor: ['red', 'blue', 'green', 'yellow'] }]
        };
    };

    return (
        <div>
            <button onClick={() => setFilter('day')}>Day</button>
            <button onClick={() => setFilter('week')}>Week</button>
            <button onClick={() => setFilter('month')}>Month</button>
            <button onClick={() => setFilter('year')}>Year</button>
            <div style={{ width: '300px' }}><Pie data={getData()} /></div>
        </div>
    );
};