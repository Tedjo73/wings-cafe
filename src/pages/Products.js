import React, { useEffect, useState } from 'react';

const API = 'http://localhost:3001';

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', category: '', price: 0, quantity: 0 });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch(`${API}/products`);
    const data = await res.json();
    setProducts(data);
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: name === 'price' || name === 'quantity' ? Number(value) : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await fetch(`${API}/products/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
    } else {
      await fetch(`${API}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
    }
    setForm({ name: '', description: '', category: '', price: 0, quantity: 0 });
    setEditingId(null);
    fetchProducts();
  };

  const handleEdit = product => {
    setForm(product);
    setEditingId(product.id);
  };

  const handleDelete = async id => {
    await fetch(`${API}/products/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Product Management</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" />
        <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price" min="0" />
        <input type="number" name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity" min="0" />
        <button type="submit">{editingId ? 'Update' : 'Add'} Product</button>
      </form>

      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Qty</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>M{p.price}</td>
              <td>{p.quantity}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;
