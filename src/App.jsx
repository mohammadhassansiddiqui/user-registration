import React, { useState } from 'react';

function App() {
  // 1. State for the form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Developer'
  });

  // 2. State for the list of users
  const [users, setUsers] = useState([]);

  // Handle input changes dynamically
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Add new user with a unique ID
    setUsers([...users, { ...formData, id: Date.now() }]);

    // Reset form
    setFormData({ name: '', email: '', role: 'Developer' });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 text-center">Team Registry</h1>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-10 flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="John Doe"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="john@example.com"
            />
          </div>
          <div className="w-40">
            <label className="block text-sm font-medium text-slate-600 mb-1">Role</label>
            <select 
              name="role" 
              value={formData.role} 
              onChange={handleChange}
              className="w-full border rounded-lg p-2 outline-none"
            >
              <option>Developer</option>
              <option>Designer</option>
              <option>Manager</option>
            </select>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
            Add User
          </button>
        </form>

        {/* Display Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user.id} className="bg-white p-5 rounded-xl shadow border-t-4 border-blue-500 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
                  {user.role}
                </div>
              </div>
              <h2 className="text-xl font-bold text-slate-800">{user.name}</h2>
              <p className="text-slate-500 text-sm mb-4">{user.email}</p>
              <button 
                onClick={() => setUsers(users.filter(u => u.id !== user.id))}
                className="text-red-500 text-sm hover:underline"
              >
                Remove Member
              </button>
            </div>
          ))}
        </div>

        {users.length === 0 && (
          <p className="text-center text-slate-400 mt-10 italic">No team members registered yet.</p>
        )}
      </div>
    </div>
  );
}

export default App;