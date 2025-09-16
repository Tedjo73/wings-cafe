import React, { useEffect, useState, useCallback } from 'react';

const API = 'http://localhost:3001';

function Reporting() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [lowStockThreshold] = useState(5); // fixed threshold, no setter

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

  useEffect(() => {
    fetchProducts();
    fetchSales();
  }, [fetchProducts, fetchSales]);

  const totalSales = sales.reduce((acc, s) => acc + s.quantity, 0);
  const lowStock = products.filter(p => p.quantity <= lowStockThreshold);

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Reporting</h1>

      <div style={{ marginBottom: '1rem' }}>
        <h2>Summary</h2>
        <p>Total Products: {products.length}</p>
        <p>Total Sales Transactions: {sales.length}</p>
        <p>Total Items Sold: {totalSales}</p>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <h2>Low Stock Products (≤ {lowStockThreshold})</h2>
        {lowStock.length === 0 ? <p>All products are sufficiently stocked.</p> :
          <table border="1" cellPadding="6">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Quantity</th><th>Category</th></tr>
            </thead>
            <tbody>
              {lowStock.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.quantity}</td>
                  <td>{p.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        }
      </div>
    </div>
  );
}

export default Reporting;
