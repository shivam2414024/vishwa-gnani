import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 border-t-4 border-amber-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-800">
          
          {/* Column 1: Organization Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-extrabold text-xl">
                VG
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Vishwa Gnani
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Dedicated to improving the quality of education and providing foundational learning support to children across India. Every child in school and learning well.
            </p>
            <div className="pt-2">
              <span className="inline-block bg-amber-900/40 text-amber-400 border border-amber-600/30 text-xs px-3 py-1 rounded-full font-medium">
                Tax Exempt under Section 80G
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-b-2 border-amber-600 inline-block pb-1">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-500 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-amber-500 transition-colors">
                  Our Programs
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-amber-500 transition-colors">
                  Impact & Reach
                </a>
              </li>
              <li>
                <a href="#reports" className="hover:text-amber-500 transition-colors">
                  Annual Financial Reports
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Get Involved */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-b-2 border-amber-600 inline-block pb-1">
              Get Involved
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#donate" className="hover:text-amber-500 transition-colors">
                  Make a Donation
                </a>
              </li>
              <li>
                <a href="#volunteer" className="hover:text-amber-500 transition-colors">
                  Volunteer With Us
                </a>
              </li>
              <li>
                <a href="#partnerships" className="hover:text-amber-500 transition-colors">
                  Corporate Partnerships (CSR)
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-amber-500 transition-colors">
                  Careers & Fellowships
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-lg mb-4 border-b-2 border-amber-600 inline-block pb-1">
              Contact Us
            </h3>
            <p className="text-sm text-gray-400">
              <strong className="text-white block">Headquarters:</strong>
              123 Education Lane, Learning Hub,<br />
              New Delhi, India - 110001
            </p>
            <p className="text-sm text-gray-400">
              <strong className="text-white">Email:</strong> info@vishwagnani.org
            </p>
            <p className="text-sm text-gray-400">
              <strong className="text-white">Phone:</strong> +91 11 2345 6789
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Vishwa Gnani Trust. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#fcra" className="hover:text-gray-400 transition-colors">FCRA Disclosure</a>
          </div>
        </div>
      </div>
    </footer>
  );
}