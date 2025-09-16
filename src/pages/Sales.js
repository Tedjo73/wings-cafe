import React, { useState, useEffect, useCallback } from 'react';

const API = 'http://localhost:3001';

function Sales() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [form, setForm] = useState({ productId: '', quantity: 1, note: '' });

  const fetchProducts = useCallback(async () => {
    const res = await fetch(`${API}/products`);
    const data = await res.json();
    setProducts(data);
    if (!form.productId && data.length > 0) setForm(f => ({ ...f, productId: data[0].id }));
  }, [form.productId]);

  const fetchSales = useCallback(async () => {
    const res = await fetch(`${API}/sales`);
    const data = await res.json();
    setSales(data);
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchSales();
  }, [fetchProducts, fetchSales]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: name === 'quantity' ? Number(value) : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.productId || form.quantity < 1) return;

    const product = products.find(p => p.id === form.productId);
    if (!product || product.quantity < form.quantity) {
      alert('Not enough stock!');
      return;
    }

    // Record sale
    const saleRecord = { ...form, date: new Date().toISOString() };
    await fetch(`${API}/sales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(saleRecord)
    });

    // Deduct stock
    await fetch(`${API}/products/${form.productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: product.quantity - form.quantity })
    });

    setForm(f => ({ ...f, quantity: 1, note: '' }));
    fetchProducts();
    fetchSales();
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Sales</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <select name="productId" value={form.productId} onChange={handleChange}>
          {products.map(p => <option key={p.id} value={p.id}>{p.name} (qty: {p.quantity})</option>)}
        </select>

        <input type="number" name="quantity" min="1" value={form.quantity} onChange={handleChange} />
        <input name="note" placeholder="Note" value={form.note} onChange={handleChange} />
        <button type="submit">Record Sale</button>
      </form>

      <h2>Sales History</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Product</th><th>Qty</th><th>Date</th><th>Note</th>
          </tr>
        </thead>
        <tbody>
          {sales.map(s => {
            const product = products.find(p => p.id === s.productId);
            return (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{product ? product.name : 'Unknown'}</td>
                <td>{s.quantity}</td>
                <td>{new Date(s.date).toLocaleString()}</td>
                <td>{s.note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Sales;
