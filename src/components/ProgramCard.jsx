import { Link } from 'react-router-dom';

export default function ProgramCard({ program }) {
  const { id, title, category, description, image, stats } = program;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col hover:shadow-xl transition-shadow duration-300">
      {/* Program Header Image */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={image || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop'}
          alt={title}
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        {category && (
          <span className="absolute top-3 right-3 bg-amber-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
            {category}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-amber-600 transition-colors">
          {title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">
          {description}
        </p>

        {/* Impact Badge */}
        {stats && (
          <div className="bg-amber-50 border-l-4 border-amber-600 p-2.5 mb-5 rounded-r-md">
            <p className="text-xs font-semibold text-amber-950">
              Impact: <span className="font-bold text-amber-700">{stats}</span>
            </p>
          </div>
        )}

        {/* Detail Link */}
        <Link
          to={`/program/${id}`}
          className="inline-flex items-center justify-between font-bold text-amber-600 hover:text-amber-700 text-sm group pt-3 border-t border-gray-100"
        >
          <span>Learn More & Support</span>
          <svg
            className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}