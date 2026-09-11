import React, { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [programTitle, setProgramTitle] = useState('');
  const [programDesc, setProgramDesc] = useState('');
  const [memberRole, setMemberRole] = useState('President');
  const [memberName, setMemberName] = useState('');
  const [memberImage, setMemberImage] = useState(null);
  const [members, setMembers] = useState([]);
  const [message, setMessage] = useState('');

  const fetchMembers = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/admin/members');
      const data = await res.json();
      setMembers(data);
    } catch (err) {
      console.error('Error fetching members:', err);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleAddProgram = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/admin/program', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: programTitle, description: programDesc })
      });
      const data = await res.json();
      setMessage(data.message || 'Program added successfully!');
      setProgramTitle('');
      setProgramDesc('');
    } catch (err) {
      setMessage('Error connecting to server');
    }
  };

  const handleUpdateMember = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', memberName);
    formData.append('role', memberRole);
    if (memberImage) {
      formData.append('image', memberImage);
    }

    try {
      const res = await fetch('http://localhost:5000/api/admin/member', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      setMessage(data.message || 'Member added/updated successfully!');
      setMemberName('');
      setMemberImage(null);
      e.target.reset();
      fetchMembers();
    } catch (err) {
      setMessage('Error connecting to server');
    }
  };

  const handleDeleteMember = async (id) => {
    if (!window.confirm('Are you sure you want to delete this member?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/admin/member/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      setMessage(data.message || 'Member removed successfully!');
      fetchMembers();
    } catch (err) {
      setMessage('Error deleting member');
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>
      {message && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">{message}</div>}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Add Program Form */}
        <form onSubmit={handleAddProgram} className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Program</h2>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Title</label>
            <input 
              type="text" 
              value={programTitle} 
              onChange={(e) => setProgramTitle(e.target.value)} 
              className="w-full p-2 border rounded" 
              required 
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Description</label>
            <textarea 
              value={programDesc} 
              onChange={(e) => setProgramDesc(e.target.value)} 
              className="w-full p-2 border rounded" 
              required 
            />
          </div>
          <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 font-semibold">
            Add Program
          </button>
        </form>

        {/* Update Member Form */}
        <form onSubmit={handleUpdateMember} className="bg-white p-6 rounded-lg shadow-md border">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Update / Add Team Member</h2>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Role Designation</label>
            <select 
              value={memberRole} 
              onChange={(e) => setMemberRole(e.target.value)} 
              className="w-full p-2 border rounded bg-white"
              required
            >
              <option value="President">President</option>
              <option value="Vice President">Vice President</option>
              <option value="Secretary">Secretary</option>
              <option value="Treasurer">Treasurer</option>
              <option value="Director">Director</option>
              <option value="Member">Member</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Name</label>
            <input 
              type="text" 
              value={memberName} 
              onChange={(e) => setMemberName(e.target.value)} 
              className="w-full p-2 border rounded" 
              required 
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Upload Image from Gallery</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => setMemberImage(e.target.files[0])} 
              className="w-full p-2 border rounded" 
            />
          </div>
          <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 font-semibold">
            Save Member
          </button>
        </form>
      </div>

      {/* Manage Existing Members Section */}
      <div className="bg-white p-6 rounded-lg shadow-md border">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Manage Current Team Members</h2>
        {members.length === 0 ? (
          <p className="text-gray-500">No members found.</p>
        ) : (
          <div className="divide-y">
            {members.map((member) => (
              <div key={member._id} className="py-3 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {member.image && (
                    <img 
                      src={member.image.startsWith('http') ? member.image : `http://localhost:5000/${member.image.replace(/^\/+/, '')}`} 
                      alt={member.name} 
                      className="w-10 h-10 object-cover rounded-full border"
                    />
                  )}
                  <div>
                    <span className="font-semibold text-gray-800 block">{member.name}</span>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2.5 py-0.5 rounded-full font-medium inline-block mt-1">
                      {member.role}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteMember(member._id)}
                  className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}