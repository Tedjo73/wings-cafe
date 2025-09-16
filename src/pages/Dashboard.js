import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const API = 'http://localhost:3001';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [lowStock] = useState(5);

  const navigate = useNavigate();

  const fetchProducts = useCallback(async () => {
    const res = await fetch(`${API}/products`);
    const data = await res.json();
    setProducts(data);
  }, []);

  const fetchSales = useCallback(async () => {
    const res = await fetch(`${API}/sales`);
    const data = await res.json();
    setSales(data);
  }, []);

  const fetchCustomers = useCallback(async () => {
    const res = await fetch(`${API}/customers`);
    const data = await res.json();
    setCustomers(data);
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchSales();
    fetchCustomers();
  }, [fetchProducts, fetchSales, fetchCustomers]);

  const totalItemsSold = sales.reduce((acc, s) => acc + s.quantity, 0);
  const lowStockProducts = products.filter(p => p.quantity <= lowStock);

  const cardStyle = {
    background: '#eee',
    padding: '1rem',
    flex: '1',
    cursor: 'pointer',
    textAlign: 'center',
    borderRadius: '6px'
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Wings Café Dashboard</h1>

      <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        <div style={cardStyle} onClick={() => navigate('/products')}>
          <h3>Total Products</h3>
          <p>{products.length}</p>
        </div>
        <div style={cardStyle} onClick={() => navigate('/sales')}>
          <h3>Total Sales</h3>
          <p>{sales.length}</p>
        </div>
        <div style={cardStyle} onClick={() => navigate('/sales')}>
          <h3>Items Sold</h3>
          <p>{totalItemsSold}</p>
        </div>
        <div style={cardStyle} onClick={() => navigate('/inventory')}>
          <h3>Low Stock Products</h3>
          <p>{lowStockProducts.length}</p>
        </div>
        <div style={cardStyle} onClick={() => navigate('/customers')}>
          <h3>Total Customers</h3>
          <p>{customers.length}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
