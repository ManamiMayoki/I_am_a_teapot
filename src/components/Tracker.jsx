import React, { useState } from 'react'; // Add this import

const Tracker = () => {
  const [medsTaken, setMedsTaken] = useState(false);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          💊 Medication Adherence
        </h3>
        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
          <div>
            <p className="font-medium text-blue-900">Morning Dosage</p>
            <p className="text-sm text-blue-700">8:00 AM • Fluoxetine 20mg</p>
          </div>
          <button 
            onClick={() => setMedsTaken(!medsTaken)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              medsTaken ? 'bg-green-500 text-white' : 'bg-white text-blue-600 border border-blue-200'
            }`}
          >
            {medsTaken ? 'Taken ✓' : 'Mark as Taken'}
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          🤝 Therapy Engagement
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-blue-400"></div>
            <p className="text-slate-600">Next Session: Thursday, 4:00 PM</p>
          </div>
          <button className="w-full py-2 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-blue-300 hover:text-blue-500 transition-all">
            + Log Session Reflection
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tracker; // Don't forget this!