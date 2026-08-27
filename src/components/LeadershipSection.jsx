// Image Imports
import React from 'react';

// Assets
import presidentImg from '../assets/president.jpeg';
import vpVijayImg from '../assets/vp.jpeg';
import vpNagarajuImg from '../assets/vpnagaraju.jpeg';
import secretaryImg from '../assets/secretaryrajendra.jpeg';
import treasurerImg from '../assets/treasurernarayanappa.jpeg';
import director1Img from '../assets/director1chikkana.jpeg';
import director2Img from '../assets/director2hucchappa.jpeg';
import director3Img from '../assets/director3sathish.jpeg';
import director4Img from '../assets/director4narasimhamurthy.jpeg';
import director5Img from '../assets/director5venkateshhm.jpeg';

const leadershipData = {
  president: {
    name: 'Narayanappa P',
    role: 'President',
    image: presidentImg
  },
  vicePresidents: [
    {
      name: 'Vijay Kumar',
      role: 'Vice-President',
      image: vpVijayImg
    },
    {
      name: 'Nagaraju B',
      role: 'Vice-President',
      image: vpNagarajuImg
    }
  ],
  executives: [
    {
      name: 'Rajendra K H',
      role: 'Secretary',
      image: secretaryImg
    },
    {
      name: 'Narayanappa',
      role: 'Treasurer',
      image: treasurerImg
    }
  ],
  directors: [
    { name: 'Chikkanna', role: 'Director', image: director1Img },
    { name: 'Hucchappa', role: 'Director', image: director2Img },
    { name: 'Sathish', role: 'Director', image: director3Img },
    { name: 'Narasimha Murthy K', role: 'Director', image: director4Img },
    { name: 'Venkatesh H M', role: 'Director', image: director5Img }
  ]
};

export default function LeadershipSection() {
  return (
    <section className="pt-6 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
          Our Leadership & Governance
        </h1>
        <div className="w-14 h-1 bg-amber-500 mx-auto rounded-full" />
        <p className="text-sm text-slate-600 pt-1">
          Meet the dedicated visionaries and trustees driving Vishwa Gnani Trust forward.
        </p>
      </div>

      {/* 1. President Card */}
      <div className="flex justify-center">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center max-w-xs w-full group">
          <div className="w-44 h-52 mx-auto mb-4 overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
            <img
              src={leadershipData.president.image}
              alt={leadershipData.president.name}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <span className="inline-block mb-2 bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full shadow-sm">
            {leadershipData.president.role}
          </span>
          <h2 className="text-xl font-extrabold text-slate-900">
            {leadershipData.president.name}
          </h2>
        </div>
      </div>

      {/* 2. Vice Presidents Grid */}
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Vice Presidents
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {leadershipData.vicePresidents.map((vp, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group"
            >
              <div className="w-36 h-44 mx-auto mb-4 overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                <img
                  src={vp.image}
                  alt={vp.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h4 className="text-lg font-bold text-slate-900">
                {vp.name}
              </h4>
              <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mt-1">
                {vp.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Executive Officers Grid */}
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Executive Officers
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {leadershipData.executives.map((exec, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group"
            >
              <div className="w-36 h-44 mx-auto mb-4 overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                <img
                  src={exec.image}
                  alt={exec.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h4 className="text-lg font-bold text-slate-900">
                {exec.name}
              </h4>
              <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mt-1">
                {exec.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Board of Directors Grid */}
      <div className="space-y-6 pt-8 border-t border-slate-200">
        <div className="text-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Board of Directors
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {leadershipData.directors.map((dir, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-center group"
            >
              <div className="w-28 h-32 mx-auto mb-3 overflow-hidden rounded-lg bg-slate-100 border border-slate-100">
                <img
                  src={dir.image}
                  alt={dir.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h4 className="text-sm font-bold text-slate-900 line-clamp-1">
                {dir.name}
              </h4>
              <p className="text-[11px] text-amber-600 uppercase font-semibold mt-0.5">
                {dir.role}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}