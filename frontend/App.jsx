import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Auth } from './src/pages/Auth';
import { AddExpense } from './src/pages/AddExpense';
import { ListExpenses } from './src/pages/ListExpenses';
import { Stats } from './src/pages/Stats';
import './src/App.css';

// Protected Route Component
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

function App() {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <Router>
      {localStorage.getItem('token') && (
        <nav>
          <Link to="/add">Add Expense</Link>
          <Link to="/list">List Expenses</Link>
          <Link to="/stats">Charts</Link>
          <button onClick={handleLogout} style={{width: 'auto', background: 'red'}}>Logout</button>
        </nav>
      )}
      <Routes>
        <Route path="/login" element={<Auth type="login" />} />
        <Route path="/signup" element={<Auth type="signup" />} />
        
        <Route path="/add" element={<PrivateRoute><AddExpense /></PrivateRoute>} />
        <Route path="/list" element={<PrivateRoute><ListExpenses /></PrivateRoute>} />
        <Route path="/stats" element={<PrivateRoute><Stats /></PrivateRoute>} />
        
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
export default App;