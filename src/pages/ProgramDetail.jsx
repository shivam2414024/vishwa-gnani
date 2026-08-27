import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import initialPrograms from '../data/programs.json';

export default function ProgramDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [program, setProgram] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    category: '',
    image: '',
    description: '',
    stats: ''
  });

  // Load program from localStorage or initial JSON
  useEffect(() => {
    try {
      const savedCustom = JSON.parse(localStorage.getItem('vg_custom_programs') || '[]');
      const allPrograms = [...savedCustom, ...initialPrograms];
      const found = allPrograms.find((p) => String(p.id) === String(id));

      if (found) {
        setProgram(found);
        setEditForm(found);
      } else if (allPrograms.length > 0) {
        setProgram(allPrograms[0]);
        setEditForm(allPrograms[0]);
      }
    } catch (error) {
      console.error('Error loading program details:', error);
    }
  }, [id]);

  // Handle Input Changes in Edit Mode
  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Handle Direct Photo Upload in Edit Mode
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Updates to LocalStorage
  const handleSaveUpdates = (e) => {
    e.preventDefault();
    try {
      const savedCustom = JSON.parse(localStorage.getItem('vg_custom_programs') || '[]');
      
      // Check if it's already in custom storage or initial JSON
      const existingIndex = savedCustom.findIndex((p) => String(p.id) === String(id));

      let updatedList;
      if (existingIndex >= 0) {
        // Update existing custom program
        savedCustom[existingIndex] = { ...editForm, id };
        updatedList = savedCustom;
      } else {
        // Promote a built-in JSON program to custom editable storage
        const newCustomEntry = { ...editForm, id };
        updatedList = [newCustomEntry, ...savedCustom];
      }

      localStorage.setItem('vg_custom_programs', JSON.stringify(updatedList));
      setProgram(editForm);
      setIsEditing(false);
      alert('Program updated successfully!');
    } catch (err) {
      console.error('Failed to update program:', err);
    }
  };

  // Delete Program Activity
  const handleDeleteProgram = () => {
    if (window.confirm('Are you sure you want to delete this program/activity?')) {
      try {
        const savedCustom = JSON.parse(localStorage.getItem('vg_custom_programs') || '[]');
        const updatedList = savedCustom.filter((p) => String(p.id) === String(id));
        localStorage.setItem('vg_custom_programs', JSON.stringify(updatedList));
        navigate('/');
      } catch (err) {
        console.error('Failed to delete:', err);
      }
    }
  };

  if (!program) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Program not found.</h2>
        <Link to="/" className="text-amber-600 font-bold hover:underline mt-4 inline-block">← Return to Home</Link>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <div className="flex justify-between items-center mb-6">
        <Link to="/" className="text-amber-600 font-bold hover:underline">
          ← Back to Home
        </Link>
        <div className="space-x-3">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold py-2 px-4 rounded-lg shadow transition-all"
          >
            {isEditing ? 'Cancel Editing' : '✏️ Edit Program & Notes'}
          </button>
          <button
            onClick={handleDeleteProgram}
            className="bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold py-2 px-4 rounded-lg border border-red-200 transition-all"
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 p-8">
        {!isEditing ? (
          // VIEW MODE
          <div>
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-80 object-cover rounded-xl mb-6 shadow-md"
            />
            <span className="bg-amber-100 text-amber-800 text-xs font-bold uppercase px-3 py-1 rounded-full">
              {program.category}
            </span>
            <h1 className="text-3xl font-extrabold text-gray-900 mt-4 mb-4">{program.title}</h1>
            <p className="text-gray-700 leading-relaxed text-lg mb-8 whitespace-pre-line">{program.description}</p>
            
            <div className="bg-amber-50 p-6 rounded-xl border border-amber-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="font-bold text-amber-950">Milestone Impact</h3>
                <p className="text-amber-700 font-extrabold text-xl">{program.stats}</p>
              </div>
              <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-md shadow transition-all">
                Support This Initiative
              </button>
            </div>
          </div>
        ) : (
          // EDIT & UPDATE MODE
          <form onSubmit={handleSaveUpdates} className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">Edit Program Activities & Notes</h2>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Program Title</label>
              <input
                type="text"
                name="title"
                required
                value={editForm.title}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                <select
                  name="category"
                  value={editForm.category}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Education">Education</option>
                  <option value="Vocational Training">Vocational Training</option>
                  <option value="Early Childhood">Early Childhood</option>
                  <option value="Community Support">Community Support</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Impact Milestone Stats</label>
                <input
                  type="text"
                  name="stats"
                  value={editForm.stats}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Upload New Photo (Device)</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-amber-100 file:text-amber-700 hover:file:bg-amber-200 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Or Paste Image URL</label>
              <input
                type="url"
                name="image"
                value={editForm.image}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Program Notes & Activity Log</label>
              <textarea
                name="description"
                required
                rows="6"
                value={editForm.description}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex justify-end space-x-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-300 font-bold text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 px-8 rounded-lg shadow transition-all"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}