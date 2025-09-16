import React, { useState, useEffect, useCallback } from 'react';

const API = 'http://localhost:3001';

function Inventory() {
  const [products, setProducts] = useState([]);
  const [tx, setTx] = useState({ productId: '', type: 'out', qty: 1, note: '' });

  // fetchProducts wrapped in useCallback
  const fetchProducts = useCallback(async () => {
    const res = await fetch(`${API}/products`);
    const data = await res.json();
    setProducts(data);
    if (!tx.productId && data.length > 0) {
      setTx(t => ({ ...t, productId: data[0].id }));
    }
  }, [tx.productId]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleChange = e => {
    const { name, value } = e.target;
    setTx(t => ({ ...t, [name]: name === 'qty' ? Number(value) : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!tx.productId) return;

    // Record transaction
    await fetch(`${API}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...tx, date: new Date().toISOString() })
    });

    // Update product quantity
    const product = products.find(p => p.id === tx.productId);
    const newQty = product.quantity + (tx.type === 'in' ? tx.qty : -tx.qty);

    await fetch(`${API}/products/${tx.productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: newQty })
    });

    // Reset form and refresh products
    setTx(t => ({ ...t, qty: 1, note: '' }));
    fetchProducts();
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Inventory / Stock Transactions</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <select name="productId" value={tx.productId} onChange={handleChange}>
          {products.map(p => <option key={p.id} value={p.id}>{p.name} (qty: {p.quantity})</option>)}
        </select>

        <select name="type" value={tx.type} onChange={handleChange}>
          <option value="in">Stock In</option>
          <option value="out">Stock Out</option>
        </select>

        <input name="qty" type="number" min="1" value={tx.qty} onChange={handleChange} />
        <input name="note" placeholder="Note" value={tx.note} onChange={handleChange} />
        <button type="submit">Record</button>
      </form>

      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Quantity</th><th>Category</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td>{p.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Inventory;
