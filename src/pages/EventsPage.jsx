import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function EventsPage() {
  const { isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    description: '',
    image: ''
  });

  const defaultEvents = [
    {
      id: 1,
      title: 'Free Health Checkup Camp',
      date: 'February 15, 2026',
      description: 'Organized a free health checkup and medicine distribution camp for rural families.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Education Kit Distribution',
      date: 'January 10, 2026',
      description: 'Distributed books, stationery, and school bags to over 250 underprivileged children.',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop'
    }
  ];

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('vg_events') || '[]');
      setEvents([...saved, ...defaultEvents]);
    } catch {
      setEvents(defaultEvents);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    const newEvent = {
      id: Date.now(),
      ...formData,
      image: formData.image || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop'
    };

    const saved = JSON.parse(localStorage.getItem('vg_events') || '[]');
    const updated = [newEvent, ...saved];
    localStorage.setItem('vg_events', JSON.stringify(updated));

    setEvents([newEvent, ...events]);
    setFormData({ title: '', date: '', description: '', image: '' });
  };

  return (
    <main className="bg-[#FBF6F0] min-h-screen py-12 px-4 sm:px-8 text-[#2C3238]">
      <div className="max-w-6xl mx-auto space-y-10">
        
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E57E51]">
            Our Journey & Impact
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
            Past Events & Works
          </h1>
          <p className="text-sm text-[#2C3238]/70 max-w-xl mx-auto">
            Explore the meaningful events, community drives, and welfare projects conducted by Vishwagnani Seva Trust.
          </p>
        </div>

        {/* ADMIN EVENT CREATION FORM */}
        {isAdmin && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#BDC3E8]/40 shadow-md max-w-2xl mx-auto space-y-4">
            <h2 className="text-lg font-bold text-[#2C3238] uppercase tracking-wide">
              Add New Event (Admin)
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block font-semibold mb-1">Event Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Winter Clothing Drive"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:border-[#E57E51]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Date</label>
                  <input
                    type="text"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    placeholder="e.g. March 5, 2026"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:border-[#E57E51]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:border-[#E57E51]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write a summary of the event..."
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:border-[#E57E51]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#E57E51] hover:bg-[#EE9665] text-white font-bold py-2.5 rounded-xl transition shadow-sm"
              >
                Publish Event
              </button>
            </form>
          </div>
        )}

        {/* EVENTS LIST GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md border border-[#BDC3E8]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  {item.date && (
                    <span className="absolute bottom-3 left-3 bg-[#2C3238]/80 text-white text-[11px] font-semibold px-3 py-1 rounded-full backdrop-blur-xs">
                      {item.date}
                    </span>
                  )}
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-[#2C3238] uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#2C3238]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}