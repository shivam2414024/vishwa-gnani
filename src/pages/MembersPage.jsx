import React, { useState, useEffect } from 'react';

export default function MembersPage() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/admin/members')
      .then(res => res.json())
      .then(data => {
        const roleHierarchy = {
          'President': 1,
          'Vice President': 2,
          'Secretary': 3,
          'Treasurer': 4,
          'Director': 5,
          'Member': 6,
          'Other': 7
        };

        const sorted = data.sort((a, b) => {
          return (roleHierarchy[a.role] || 99) - (roleHierarchy[b.role] || 99);
        });

        setMembers(sorted);
      })
      .catch(err => console.error('Error fetching members:', err));
  }, []);

  const getImageUrl = (imagePath, name) => {
    // If no path is present, return UI Avatar with initials
    if (!imagePath) {
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'Member')}&background=EE9665&color=fff&size=200`;
    }

    // If it's already a full external URL, return directly
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }

    // Normalize Windows backslashes (\) to forward slashes (/)
    let cleanPath = imagePath.replace(/\\/g, '/');

    // Strip leading server/ directory if present in stored path
    cleanPath = cleanPath.replace(/^server\//, '');

    // Ensure leading slash
    if (!cleanPath.startsWith('/')) {
      cleanPath = `/${cleanPath}`;
    }

    // Prepend /uploads if missing from path
    if (!cleanPath.startsWith('/uploads/')) {
      cleanPath = `/uploads${cleanPath}`;
    }

    return `http://localhost:5000${cleanPath}`;
  };

  return (
    <div className="min-h-screen bg-[#FBF6F0] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#95CBE7]/20 text-[#2C3238] text-xs font-bold uppercase tracking-widest border border-[#95CBE7]/40">
            Leadership & Guidance
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C3238] tracking-tight">
            Our Team Members
          </h2>
          <div className="w-16 h-1 bg-[#EE9665] mx-auto rounded-full" />
          <p className="text-sm text-[#2C3238]/80 leading-relaxed pt-2">
            Meet the dedicated leaders and passionate team behind Vishwa Gnani Trust. Together, we are committed to driving positive change, empowering communities, and ensuring impactful governance across all our educational and social initiatives.
          </p>
        </div>

        {members.length === 0 ? (
          <p className="text-center text-[#2C3238]/60 font-medium">No team members added yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {members.map((member) => {
              const rawImagePath = member.image || member.photo || '';

              return (
                <div 
                  key={member._id || member.id} 
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  {/* Image Container */}
                  <div className="w-full h-64 bg-white rounded-2xl overflow-hidden mb-4 border-2 border-[#BDC3E8]/40 shadow-sm flex items-center justify-center p-1 transition-all duration-500 ease-out group-hover:border-[#E57E51] group-hover:shadow-md group-hover:-translate-y-1.5">
                    <img 
                      src={getImageUrl(rawImagePath, member.name)} 
                      alt={member.name || 'Member'} 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name || 'Member')}&background=EE9665&color=fff&size=200`;
                      }}
                      className="w-full h-full object-cover rounded-xl transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Member Name */}
                  <h3 className="text-base font-bold text-[#2C3238] leading-snug transition-colors duration-300 ease-in-out group-hover:text-[#E57E51]">
                    {member.name}
                  </h3>
                  
                  {/* Role Badge */}
                  <span className="mt-1.5 px-3 py-0.5 rounded-full bg-[#EE9665]/15 text-[#E57E51] text-xs font-semibold tracking-wide border border-[#EE9665]/30">
                    {member.role}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}