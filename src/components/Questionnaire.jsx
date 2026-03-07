import React, { useState } from 'react'; // Add this import

const Questionnaire = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const questions = [
    { id: 1, text: "How would you rate your mood today?", type: "scale" },
    { id: 2, text: "How many hours of sleep did you get last night?", type: "number" },
    { id: 3, text: "Have you felt overwhelmed by tasks today?", type: "choice" }
  ];

  const handleNext = () => {
    if (step < questions.length - 1) setStep(step + 1);
    else onComplete();
  };

  return (
    <div className="bg-white max-w-2xl mx-auto p-8 rounded-3xl shadow-lg border border-slate-100">
      <div className="mb-8">
        <div className="h-1.5 w-full bg-slate-100 rounded-full">
          <div 
            className="h-1.5 bg-blue-500 rounded-full transition-all duration-500" 
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-xs text-slate-400 mt-2 uppercase tracking-wider font-bold">Step {step + 1} of {questions.length}</p>
      </div>

      <h2 className="text-2xl font-semibold text-slate-800 mb-6">{questions[step].text}</h2>
      
      <div className="space-y-4 mb-8">
        {questions[step].type === "scale" && (
          <input type="range" className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
        )}
        {questions[step].type === "choice" && (
          <div className="grid grid-cols-2 gap-4">
            {['Not at all', 'Somewhat', 'Very much', 'Extremely'].map(opt => (
              <button key={opt} className="p-4 border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all">
                {opt}
              </button>
            ))}
          </div>
        )}
        {questions[step].type === "number" && (
          <input type="number" placeholder="Enter hours..." className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
        )}
      </div>

      <button onClick={handleNext} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-md">
        {step === questions.length - 1 ? 'Finish Check-in' : 'Continue'}
      </button>
    </div>
  );
};

export default Questionnaire; // Don't forget this!