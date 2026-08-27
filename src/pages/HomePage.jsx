import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import AddProgramForm from '../components/AddProgramForm';
import DonateModal from '../components/DonateModal';
import initialPrograms from '../data/programs.json';

export default function HomePage() {
  const { isAdmin } = useAuth();
  const [programs, setPrograms] = useState([]);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCustom = JSON.parse(localStorage.getItem('vg_custom_programs') || '[]');
      setPrograms([...savedCustom, ...initialPrograms]);
    } catch (error) {
      console.error('Error loading dynamic programs:', error);
      setPrograms(initialPrograms);
    }
  }, []);

  const handleProgramAdded = (newProgram) => {
    setPrograms((prev) => [newProgram, ...prev]);
  };

  return (
    <main className="bg-white text-slate-800 font-sans min-h-screen">
      
      {/* DONATE MODAL COMPONENT */}
      <DonateModal isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} />

      {/* 1. HERO SECTION WITH IMAGE BACKGROUND */}
      <section className="relative min-h-[520px] lg:min-h-[600px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop"
          alt="Bringing Hope To Children"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-wide leading-tight">
            BRINGING <span className="relative inline-block border-b-4 border-amber-400 pb-1">HOPE TO</span> CHILDREN IN NEED
          </h1>
          
          <div className="pt-4">
            <button
              onClick={() => setIsDonateOpen(true)}
              className="inline-block bg-[#f37847] hover:bg-[#e06534] text-white font-bold text-xs sm:text-sm tracking-widest uppercase px-8 py-3.5 shadow-md transition-colors rounded-sm"
            >
              DONATE NOW
            </button>
          </div>
        </div>
      </section>

      {/* 2. THREE-COLORED IMPACT & GOALS BANNER */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 sm:-mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 shadow-xl text-white">
          
          {/* Left Card: Teal Results */}
          <div className="bg-[#00b4a2] p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight leading-snug">
              THANK YOU FOR THE RESULTS WE ACHIEVED WITH YOU!
            </h2>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-teal-400/40">
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold block">6543</span>
                <span className="text-xs uppercase tracking-wider text-teal-100 font-medium">Helped Kids</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold block">356</span>
                <span className="text-xs uppercase tracking-wider text-teal-100 font-medium">Volunteers</span>
              </div>
            </div>
          </div>

          {/* Middle Card: Warm Gold Goals */}
          <div className="bg-[#e5be49] p-8 sm:p-10 text-slate-900 flex flex-col justify-between space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
              OUR GOALS
            </h2>
            <div className="space-y-2 text-xs sm:text-sm font-semibold">
              <div className="flex justify-between border-b border-amber-600/20 pb-1">
                <span>New School</span>
                <span className="text-slate-700">May 2026</span>
              </div>
              <div className="flex justify-between border-b border-amber-600/20 pb-1">
                <span>New Hospital</span>
                <span className="text-slate-700">July 2026</span>
              </div>
              <div className="flex justify-between border-b border-amber-600/20 pb-1">
                <span>Family Support</span>
                <span className="text-slate-700">220</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>New Uniforms</span>
                <span className="text-slate-700">855</span>
              </div>
            </div>
            <div>
              <button
                onClick={() => setIsDonateOpen(true)}
                className="inline-block bg-[#f37847] hover:bg-[#e06534] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-sm transition-colors"
              >
                DONATE NOW
              </button>
            </div>
          </div>

          {/* Right Card: Orange Volunteer */}
          <div className="bg-[#f37847] p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight">
                VOLUNTEER
              </h2>
              <p className="text-xs leading-relaxed text-orange-100">
                We believe that every child deserves a chance to thrive, and you can be a part of making that a reality. Sign up to volunteer with us today and help us bring joy to the lives of those who need it most.
              </p>
            </div>
            <div>
              <a
                href="#volunteer"
                className="inline-block bg-[#e5be49] hover:bg-[#d6ad37] text-slate-900 text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-sm transition-colors"
              >
                JOIN TEAM
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 3. HELP US SUPPORT CHARITY CAMPAIGNS */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Help Us Support Charity Campaigns
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              We provide structured educational resources, nutritional support, and immediate community care to children across rural and urban communities.
            </p>

            <ul className="space-y-4 pt-2">
              {[
                "Invest in your neighborhood",
                "Support people in extreme need",
                "Largest global crowdfunding community",
                "Share your love for community"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700">
                  <span className="w-6 h-6 rounded-full border border-[#f37847] text-[#f37847] flex items-center justify-center text-xs font-bold flex-shrink-0">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center">
            <div className="relative shadow-lg rounded-sm overflow-hidden max-w-md w-full">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop"
                alt="Child learning at chalkboard"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 4. MID-PAGE CTA BANNER */}
      <section className="relative py-20 bg-slate-900 text-white text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1600&auto=format&fit=crop"
          alt="Support background"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Your Support Can Change Lives: <br />
            Donate to Vishwa Gnani Trust Today
          </h2>
          <div>
            <button
              onClick={() => setIsDonateOpen(true)}
              className="inline-block bg-[#f37847] hover:bg-[#e06534] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 shadow-md transition-colors rounded-sm"
            >
              DONATE NOW
            </button>
          </div>
        </div>
      </section>

      {/* 5. OUR PROGRAMS FOR CHILDREN */}
      <section id="programs" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          
          {isAdmin && <AddProgramForm onProgramAdded={handleProgramAdded} />}

          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase tracking-wide">
              OUR PROGRAMS FOR CHILDREN
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div key={program.id} className="bg-white rounded-sm shadow-md overflow-hidden flex flex-col justify-between border border-slate-100">
                <div>
                  <div className="relative h-48">
                    <img
                      src={program.image || "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop"}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setIsDonateOpen(true)}
                      className="absolute bottom-0 left-0 right-0 bg-[#00b4a2] hover:bg-[#009b8c] text-white text-xs font-bold uppercase py-2 tracking-wider transition-colors text-center"
                    >
                      DONATE NOW
                    </button>
                  </div>
                  
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 uppercase tracking-tight">
                      {program.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {program.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={() => setIsDonateOpen(true)}
                    className="w-full text-center bg-[#e5be49] hover:bg-[#d6ad37] text-slate-900 text-xs font-bold uppercase py-2.5 tracking-wider transition-colors rounded-sm"
                  >
                    DONATE TO THIS PROGRAM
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