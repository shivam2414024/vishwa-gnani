import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import AddProgramForm from '../components/AddProgramForm';
import DonateModal from '../components/DonateModal';
import initialPrograms from '../data/programs.json';

export default function HomePage() {
  const auth = useAuth();
  const isAdmin = auth?.isAdmin || false;
  const [programs, setPrograms] = useState([]);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCustom = JSON.parse(localStorage.getItem('vg_custom_programs') || '[]');
      const defaultPrograms = Array.isArray(initialPrograms) ? initialPrograms : [];
      setPrograms([...savedCustom, ...defaultPrograms]);
    } catch (error) {
      console.error('Error loading dynamic programs:', error);
      setPrograms(Array.isArray(initialPrograms) ? initialPrograms : []);
    }
  }, []);

  const handleProgramAdded = (newProgram) => {
    setPrograms((prev) => [newProgram, ...prev]);
  };

  return (
    <main className="bg-[#FBF6F0] text-[#2C3238] font-sans min-h-screen relative selection:bg-[#EE9665]/20 selection:text-[#E57E51] overflow-x-hidden">
      
      {/* DONATE MODAL COMPONENT */}
      <DonateModal isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} />

      {/* FLOATING CTA BUTTON */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsDonateOpen(true)}
          className="group flex items-center gap-3 bg-[#EE9665] hover:bg-[#E57E51] text-white font-bold text-sm tracking-wide px-6 py-3.5 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 border border-white/20"
          aria-label="Make a Donation"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
          <span>Support Our Cause</span>
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center justify-center bg-[#2C3238] text-white overflow-hidden py-16">
        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop"
          alt="Bringing Hope To Children"
          className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105 transition-transform duration-1000"
        />

        {/* Floating Pastel Accents */}
        <div className="absolute top-12 left-10 w-48 h-48 rounded-full bg-[#95CBE7]/20 blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-16 right-12 w-64 h-64 rounded-full bg-[#EE9665]/20 blur-3xl pointer-events-none animate-pulse" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#95CBE7]/20 border border-[#95CBE7]/40 text-[#95CBE7] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full backdrop-blur-md shadow-inner">
            <span className="w-2 h-2 rounded-full bg-[#95CBE7] animate-ping" />
            <span>Trial Nanny & Child Care Program</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-tight text-white drop-shadow-md">
            BRINGING <span className="relative inline-block text-[#EE9665] border-b-4 border-[#C5A55D] pb-1">HOPE TO</span> CHILDREN IN NEED
          </h1>
          
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto font-normal leading-relaxed">
            Every child deserves a warm environment to learn, grow, and express themselves. Discover how we empower communities together.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#programs"
              className="inline-block bg-[#E57E51] hover:bg-[#EE9665] text-white font-bold text-xs sm:text-sm tracking-wider uppercase px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              Explore Our Programs
            </a>
            <a
              href="#volunteer"
              className="inline-block bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm tracking-wider uppercase px-8 py-3.5 rounded-full border border-white/30 backdrop-blur-md hover:border-white/60 transition-all duration-200"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* 2. THREE-COLORED IMPACT & GOALS BANNER */}
      <section className="max-w-6xl mx-auto px-4 -mt-12 sm:-mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 rounded-3xl overflow-hidden shadow-2xl border border-white/40">
          
          {/* Left Card: Light Teal Blue */}
          <div className="bg-[#6BB5C8] p-8 sm:p-10 text-white flex flex-col justify-between space-y-6 hover:brightness-105 transition-all">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-white/80">Impact Reached</span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-snug">
                Thank you for the results we achieved together!
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/25">
              <div>
                <span className="text-3xl sm:text-4xl font-black block tracking-tight">6,543</span>
                <span className="text-[11px] uppercase tracking-wider text-white/90 font-bold">Helped Kids</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-black block tracking-tight">356</span>
                <span className="text-[11px] uppercase tracking-wider text-white/90 font-bold">Volunteers</span>
              </div>
            </div>
          </div>

          {/* Middle Card: Soft Lavender / Periwinkle */}
          <div className="bg-[#BDC3E8] p-8 sm:p-10 text-[#2C3238] flex flex-col justify-between space-y-6 hover:brightness-105 transition-all">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#2C3238]/70">Vision Roadmap</span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#2C3238]">
                Our Annual Goals
              </h2>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm font-semibold">
              <div className="flex justify-between border-b border-[#2C3238]/15 pb-1.5">
                <span>New School</span>
                <span className="text-[#2C3238]/80 font-bold">May 2026</span>
              </div>
              <div className="flex justify-between border-b border-[#2C3238]/15 pb-1.5">
                <span>New Hospital</span>
                <span className="text-[#2C3238]/80 font-bold">July 2026</span>
              </div>
              <div className="flex justify-between border-b border-[#2C3238]/15 pb-1.5">
                <span>Family Support</span>
                <span className="text-[#2C3238]/80 font-bold">220 Families</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>New Uniforms</span>
                <span className="text-[#2C3238]/80 font-bold">855 Kits</span>
              </div>
            </div>
          </div>

          {/* Right Card: Soft Apricot / Peach Orange */}
          <div id="volunteer" className="bg-[#EE9665] p-8 sm:p-10 text-white flex flex-col justify-between space-y-6 hover:brightness-105 transition-all">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-white/80">Get Involved</span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
                Become A Volunteer
              </h2>
              <p className="text-xs leading-relaxed text-white/90 font-medium">
                We believe every child deserves a chance to thrive. Sign up to volunteer with us today and help us bring joy to young lives.
              </p>
            </div>
            <div>
              <button
                onClick={() => setIsDonateOpen(true)}
                className="inline-block bg-[#FBF6F0] hover:bg-white text-[#2C3238] text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                Join Team
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. HELP US SUPPORT CHARITY CAMPAIGNS */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#E57E51]/10 px-3.5 py-1 rounded-full text-[#E57E51] font-bold text-xs uppercase tracking-widest border border-[#E57E51]/20">
              <span className="w-2 h-2 rounded-full bg-[#E57E51]" />
              First Day & Community Growth
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#2C3238] tracking-tight leading-tight">
              Help Us Support Essential Community Programs
            </h2>
            
            <p className="text-xs sm:text-sm text-[#2C3238]/80 leading-relaxed font-medium">
              We provide structured educational resources, nutritional support, and immediate community care to children across rural and urban communities.
            </p>

            <ul className="space-y-3.5 pt-2">
              {[
                "Invest directly in your immediate neighborhood",
                "Support children and families facing extreme need",
                "Join a global community driving positive local change",
                "Share your love and passion for early care & development"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-bold text-[#2C3238]">
                  <span className="w-6 h-6 rounded-full bg-[#BDC3E8] text-[#2C3238] flex items-center justify-center text-xs font-black flex-shrink-0 shadow-xs">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center">
            <div className="relative group rounded-3xl overflow-hidden max-w-md w-full border-4 border-[#C5A55D] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop"
                alt="Child learning at chalkboard"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C3238]/50 via-transparent to-transparent" />
            </div>
          </div>

        </div>
      </section>

      {/* 4. UPCOMING SCHOOL ACTIVITIES */}
      <section className="py-20 bg-gradient-to-r from-[#6BB5C8] to-[#59A3B6] text-white shadow-inner">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
            Upcoming School Activities
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Your Dedicated Engagement Can Transform Futures Today
          </h2>
          <p className="text-xs sm:text-sm text-white/90 max-w-xl mx-auto leading-relaxed font-medium">
            Partner with Vishwa Gnani Trust in organizing interactive workshops, sports programs, and learning sessions for our kids.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setIsDonateOpen(true)}
              className="inline-block bg-[#2C3238] hover:bg-[#1f2429] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* 5. OUR PROGRAMS FOR CHILDREN */}
      <section id="programs" className="py-24 bg-[#FBF6F0]">
        <div className="max-w-6xl mx-auto px-4">
          
          {isAdmin && <AddProgramForm onProgramAdded={handleProgramAdded} />}

          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E57E51]">
              Select A Plan & Explore
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#2C3238] uppercase tracking-tight">
              Our Programs For Children
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, idx) => (
              <div 
                key={program.id || idx} 
                className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col justify-between border border-[#BDC3E8]/30"
              >
                <div>
                  <div className="relative h-52 border-b-2 border-[#C5A55D] overflow-hidden">
                    <img
                      src={program.image || "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop"}
                      alt={program.title || "Program"}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 bg-[#95CBE7] text-[#2C3238] font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-sm border border-white/40">
                      Active Program
                    </span>
                  </div>
                  
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-[#2C3238] uppercase tracking-tight group-hover:text-[#E57E51] transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-xs text-[#2C3238]/70 leading-relaxed line-clamp-3">
                      {program.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={() => setIsDonateOpen(true)}
                    className="w-full text-center bg-[#FBF6F0] group-hover:bg-[#EE9665] text-[#2C3238] group-hover:text-white text-xs font-bold uppercase py-3 rounded-full tracking-wider transition-all duration-300 border border-[#BDC3E8]/40 group-hover:border-[#EE9665]"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}