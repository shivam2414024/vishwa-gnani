import React, { useState } from 'react';

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState('contact');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Contact Form State
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Membership Form State
  const [membershipData, setMembershipData] = useState({
    name: '',
    email: '',
    phone: '',
    occupation: '',
    membershipType: 'Volunteer',
    address: '',
    reason: ''
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating email send action
    setTimeout(() => {
      setLoading(false);
      setStatusMessage({
        type: 'success',
        text: 'Thank you for reaching out to Vishwagnani Seva Trust! Your message has been recorded.'
      });
      setContactData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const handleMembershipSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setStatusMessage({
        type: 'success',
        text: 'Thank you for applying! We have received your membership application.'
      });
      setMembershipData({
        name: '',
        email: '',
        phone: '',
        occupation: '',
        membershipType: 'Volunteer',
        address: '',
        reason: ''
      });
    }, 1000);
  };

  return (
    <main className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
            Contact & Membership
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Reach out directly to Vishwagnani Seva Trust or apply to become a valued member.
          </p>
        </div>

        {/* Tab Toggle Controls */}
        <div className="flex justify-center space-x-3">
          <button
            type="button"
            onClick={() => { setActiveTab('contact'); setStatusMessage(null); }}
            className={`px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider transition-all ${
              activeTab === 'contact'
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Get In Touch
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('membership'); setStatusMessage(null); }}
            className={`px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider transition-all ${
              activeTab === 'membership'
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Become a Member
          </button>
        </div>

        {/* Response Notification Message */}
        {statusMessage && (
          <div
            className={`p-4 rounded-md max-w-2xl mx-auto text-sm font-semibold text-center border ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Location & Contact Details Card */}
          <div className="bg-white rounded-sm shadow-md p-6 sm:p-8 border border-slate-100 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wide border-b-2 border-amber-500 pb-2 inline-block">
                  Location
                </h2>
                <address className="not-italic text-sm text-slate-600 mt-4 leading-relaxed space-y-1">
                  <p className="font-extrabold text-slate-900 text-base">
                    Vishwagnani Seva Trust
                  </p>
                  <p>
                    #43, Mallathahalli Village, Near T B Narayanappa Lay Out 3rd Cross, Doddaballapur Town, Bangalore Rural District. 561203.
                  </p>
                </address>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-center space-x-2 text-slate-600">
                  <span className="text-amber-500 font-bold">Email:</span>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=vishwagnani@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-amber-600 font-medium text-slate-800"
                  >
                    vishwagnani@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-2 text-slate-600">
                  <span className="text-amber-500 font-bold">Phone:</span>
                  <a href="tel:9742134767" className="hover:text-amber-600 font-medium text-slate-800">
                    9742134767
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded overflow-hidden shadow-inner h-56 bg-slate-100 border border-slate-200">
              <iframe
                title="Vishwagnani Seva Trust Location"
                src="https://maps.google.com/maps?q=Doddaballapur+Town,+Bangalore+Rural+District&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          {activeTab === 'contact' && (
            <div className="bg-white rounded-sm shadow-md p-6 sm:p-8 border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wide border-b-2 border-amber-500 pb-2 inline-block mb-6">
                Get In Touch
              </h2>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Write your name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Write correct email address"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={contactData.subject}
                    onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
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
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500 resize-y"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider py-3 rounded shadow transition-colors disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          )}

          {/* Membership Form */}
          {activeTab === 'membership' && (
            <div className="bg-white rounded-sm shadow-md p-6 sm:p-8 border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wide border-b-2 border-amber-500 pb-2 inline-block mb-6">
                Apply For Membership
              </h2>

              <form onSubmit={handleMembershipSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={membershipData.name}
                    onChange={(e) => setMembershipData({ ...membershipData, name: e.target.value })}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Write your name"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={membershipData.email}
                      onChange={(e) => setMembershipData({ ...membershipData, email: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Write correct email address"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={membershipData.phone}
                      onChange={(e) => setMembershipData({ ...membershipData, phone: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Phone number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Occupation
                    </label>
                    <input
                      type="text"
                      required
                      value={membershipData.occupation}
                      onChange={(e) => setMembershipData({ ...membershipData, occupation: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="Your profession"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Membership Type
                    </label>
                    <select
                      value={membershipData.membershipType}
                      onChange={(e) => setMembershipData({ ...membershipData, membershipType: e.target.value })}
                      required
                      className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                    >
                      <option value="Volunteer">Volunteer Member</option>
                      <option value="Annual">Annual Member</option>
                      <option value="Life">Life Member</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Residential Address
                  </label>
                  <textarea
                    required
                    rows="2"
                    value={membershipData.address}
                    onChange={(e) => setMembershipData({ ...membershipData, address: e.target.value })}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Enter your full residential address"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Why do you want to join?
                  </label>
                  <textarea
                    rows="2"
                    value={membershipData.reason}
                    onChange={(e) => setMembershipData({ ...membershipData, reason: e.target.value })}
                    className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Briefly state your motivation to join our trust..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider py-3 rounded shadow transition-colors disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Apply For Membership'}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}