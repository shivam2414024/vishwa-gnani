import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <main className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
            Contact Us
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Have questions or want to get involved? Reach out to us below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Location & Details Card */}
          <div className="bg-white rounded-sm shadow-md p-6 sm:p-8 border border-slate-100 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wide border-b-2 border-amber-500 pb-2 inline-block">
                  Location
                </h2>
                <address className="not-italic text-sm text-slate-600 mt-4 leading-relaxed space-y-1">
                  <p className="font-semibold text-slate-800">Vishwa Gnani Trust</p>
                  <p>T.B. Narayanappa Layout</p>
                  <p>3rd Cross, Mallatahalli Village</p>
                  <p>Doddaballapur Town, Bangalore Rural District</p>
                </address>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-center space-x-2 text-slate-600">
                  <span className="text-amber-500 font-bold">Email:</span>
                  <a href="mailto:vgst1923@gmail.com" className="hover:text-amber-600">
                    vgst1923@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-2 text-slate-600">
                  <span className="text-amber-500 font-bold">Phone:</span>
                  <a href="tel:+919876543210" className="hover:text-amber-600">
                    +91 98765 43210
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Location Map */}
            <div className="mt-8 rounded overflow-hidden shadow-inner h-52 bg-slate-100 border border-slate-200">
              <iframe
                title="Vishwa Gnani Trust Location"
                src="https://maps.google.com/maps?q=Doddaballapur+Town,+Bangalore+Rural+District&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="bg-white rounded-sm shadow-md p-6 sm:p-8 border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wide border-b-2 border-amber-500 pb-2 inline-block mb-6">
              Get In Touch
            </h2>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded text-sm text-center">
                Thank you for reaching out! We will get back to you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider py-3 rounded shadow transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}