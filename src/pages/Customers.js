import React, { useState, useEffect, useCallback } from 'react';

const API = 'http://localhost:3001';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });

  const fetchCustomers = useCallback(async () => {
    const res = await fetch(`${API}/customers`);
    const data = await res.json();
    setCustomers(data);
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name) return;

    await fetch(`${API}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    setForm({ name: '', phone: '', email: '' });
    fetchCustomers();
  };

  const handleDelete = async id => {
    await fetch(`${API}/customers/${id}`, { method: 'DELETE' });
    fetchCustomers();
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Customers</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <button type="submit">Add Customer</button>
      </form>

      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Phone</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.phone}</td>
              <td>{c.email}</td>
              <td>
                <button onClick={() => handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;
