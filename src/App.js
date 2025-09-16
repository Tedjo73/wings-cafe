import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard.js';
import Products from './pages/Products.js';
import Inventory from './pages/Inventory.js';
import Sales from './pages/Sales.js';
import Customers from './pages/Customers.js';
import Reporting from './pages/Reporting.js';

function App() {
  const navStyle = {
    padding: '1rem',
    background: '#333',
    color: '#fff',
    display: 'flex',
    gap: '1rem'
  };
  const linkStyle = { color: '#fff', textDecoration: 'none' };

  return (
    <Router>
      <nav style={navStyle}>
        <Link to="/" style={linkStyle}>Dashboard</Link>
        <Link to="/products" style={linkStyle}>Products</Link>
        <Link to="/inventory" style={linkStyle}>Inventory</Link>
        <Link to="/sales" style={linkStyle}>Sales</Link>
        <Link to="/customers" style={linkStyle}>Customers</Link>
        <Link to="/reporting" style={linkStyle}>Reporting</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/reporting" element={<Reporting />} />
      </Routes>
    </Router>
  );
}

export default App;
