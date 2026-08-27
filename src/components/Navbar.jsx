import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAdmin, user, logout } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/#programs`;
      setIsSearchOpen(false);
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          
          {/* Logo & Stacked Brand Text */}
          <Link to="/" onClick={closeMenu} className="flex items-center space-x-2">
            <div className="bg-amber-500 text-white font-black px-2.5 py-1 rounded text-lg shadow-sm">
              VG
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm sm:text-base text-gray-900 tracking-tight leading-none">
                Vishwa
              </span>
              <span className="font-extrabold text-sm sm:text-base text-gray-900 tracking-tight leading-none">
                Gnani
              </span>
              <span className="text-[10px] font-bold text-amber-600 tracking-widest uppercase mt-0.5">
                TRUST
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Visible on Laptop / Desktop View Only) */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => `text-sm font-bold ${isActive ? 'text-amber-600 border-b-2 border-amber-600 pb-1' : 'text-gray-700 hover:text-amber-600'}`}
            >
              Home
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => `text-sm font-bold ${isActive ? 'text-amber-600 border-b-2 border-amber-600 pb-1' : 'text-gray-700 hover:text-amber-600'}`}
            >
              About Us
            </NavLink>
            <NavLink 
              to="/members" 
              className={({ isActive }) => `text-sm font-bold ${isActive ? 'text-amber-600 border-b-2 border-amber-600 pb-1' : 'text-gray-700 hover:text-amber-600'}`}
            >
              Members
            </NavLink>
            <a href="/#programs" className="text-sm font-bold text-gray-700 hover:text-amber-600">
              Programs
            </a>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => `text-sm font-bold ${isActive ? 'text-amber-600 border-b-2 border-amber-600 pb-1' : 'text-gray-700 hover:text-amber-600'}`}
            >
              Contact
            </NavLink>
            
            {isAdmin ? (
              <button
                onClick={logout}
                className="text-xs text-red-600 font-bold hover:underline"
              >
                Logout ({user?.name || 'Admin'})
              </button>
            ) : (
              <Link
                to="/login"
                className="text-xs text-gray-700 hover:text-amber-600 font-bold flex items-center space-x-1"
              >
                <span>🔒</span>
                <span>Society Login</span>
              </Link>
            )}
          </nav>

          {/* Action Area: Donate, Search, and Mobile Three-Dots Menu */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Donate Button */}
            <Link
              to="/about"
              className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-3.5 py-2 rounded uppercase tracking-wider shadow-sm transition-all"
            >
              DONATE
            </Link>

            {/* Circular Search Button */}
            <button
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setIsMenuOpen(false);
              }}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-400 text-gray-900 hover:bg-amber-500 transition-all shadow-sm"
              aria-label="Search"
            >
              <svg className="w-4 h-4 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
            </button>

            {/* Three Dots Menu Button (Hidden on Laptop / md View, Visible on Mobile Only) */}
            <div className="relative md:hidden">
              <button
                onClick={() => {
                  setIsMenuOpen(!isMenuOpen);
                  setIsSearchOpen(false);
                }}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
                aria-label="Menu"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
              </button>

              {/* Dropdown Menu Popover */}
              {isMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsMenuOpen(false)} 
                  />

                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-md shadow-2xl border border-gray-100 py-2 z-50">
                    <NavLink
                      to="/"
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `block px-5 py-2.5 text-xs font-bold uppercase tracking-wider border-b border-gray-100 transition-colors ${
                          isActive ? 'text-amber-600 bg-amber-50' : 'text-gray-800 hover:bg-gray-50'
                        }`
                      }
                    >
                      HOME
                    </NavLink>

                    <NavLink
                      to="/about"
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `block px-5 py-2.5 text-xs font-bold uppercase tracking-wider border-b border-gray-100 transition-colors ${
                          isActive ? 'text-amber-600 bg-amber-50' : 'text-gray-800 hover:bg-gray-50'
                        }`
                      }
                    >
                      ABOUT US
                    </NavLink>

                    <NavLink
                      to="/members"
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `block px-5 py-2.5 text-xs font-bold uppercase tracking-wider border-b border-gray-100 transition-colors ${
                          isActive ? 'text-amber-600 bg-amber-50' : 'text-gray-800 hover:bg-gray-50'
                        }`
                      }
                    >
                      MEMBERS
                    </NavLink>

                    <a
                      href="/#programs"
                      onClick={closeMenu}
                      className="block px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:bg-gray-50 border-b border-gray-100 transition-colors"
                    >
                      PROGRAMS
                    </a>

                    <NavLink
                      to="/contact"
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `block px-5 py-2.5 text-xs font-bold uppercase tracking-wider border-b border-gray-100 transition-colors ${
                          isActive ? 'text-amber-600 bg-amber-50' : 'text-gray-800 hover:bg-gray-50'
                        }`
                      }
                    >
                      CONTACT
                    </NavLink>

                    <div className="pt-2 px-3">
                      {isAdmin ? (
                        <div className="flex flex-col space-y-2">
                          <span className="text-[10px] text-center bg-amber-100 text-amber-800 font-bold py-1 rounded border border-amber-300">
                            {user?.name || 'Admin Active'}
                          </span>
                          <button
                            onClick={() => {
                              logout();
                              closeMenu();
                            }}
                            className="text-xs text-red-600 font-bold hover:underline py-1"
                          >
                            Logout
                          </button>
                        </div>
                      ) : (
                        <Link
                          to="/login"
                          onClick={closeMenu}
                          className="flex items-center justify-center space-x-1.5 w-full text-center text-xs text-gray-700 hover:text-amber-600 font-bold py-2 px-3 rounded hover:bg-gray-50 border border-gray-200 transition-all"
                        >
                          <span>🔒</span>
                          <span>SOCIETY LOGIN</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Search Bar Bar Dropdown */}
      {isSearchOpen && (
        <div className="bg-amber-50 border-b border-amber-200 py-3 px-4 shadow-inner">
          <form onSubmit={handleSearchSubmit} className="max-w-4xl mx-auto flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search initiatives, events, or programs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-2.5 text-sm border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
              autoFocus
            />
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-all"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </header>
  );
}