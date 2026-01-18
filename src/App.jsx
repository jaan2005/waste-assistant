import React, { useState } from 'react';
import { Leaf, Recycle, AlertTriangle, Search, Info, CheckCircle, Trash2, X } from 'lucide-react';

/**
 * AI SMART WASTE SEGREGATION ASSISTANT
 * -------------------------------------
 * This is a React prototype for the 1M1B AI for Sustainability Internship.
 * * CORE FEATURES:
 * 1. SDG 12 Alignment (Responsible Consumption).
 * 2. Simulated AI Logic (Simulates an LLM response).
 * 3. Responsible AI Transparency Modal.
 * * NOTE TO STUDENT:
 * In a real-world deployment, the `simulateAIAnalysis` function would be replaced
 * with a fetch call to the IBM Granite or OpenAI API.
 */

const App = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showResponsibleModal, setShowResponsibleModal] = useState(false);

  // --- 1. SIMULATED AI LOGIC (The "Brain") ---
  // This function mimics what a Prompt Engineer would set up in a real LLM.
  const simulateAIAnalysis = async (query) => {
    setLoading(true);
    setResult(null);

    // Simulate network delay for realism
    await new Promise(resolve => setTimeout(resolve, 1500));

    const q = query.toLowerCase();
    let analysis = {};

    // Keyword matching to simulate AI understanding
    if (q.includes('banana') || q.includes('apple') || q.includes('food') || q.includes('peel') || q.includes('vegetable') || q.includes('tea')) {
      analysis = {
        category: 'Biodegradable / Wet Waste',
        binColor: 'Green',
        binHex: 'bg-green-100 border-green-500 text-green-800',
        icon: <Leaf className="w-12 h-12 text-green-600" />,
        action: 'Throw in the Green Bin for composting.',
        impact: 'Composting organic waste reduces methane emissions in landfills (SDG 13).',
        confidence: '98%'
      };
    } else if (q.includes('plastic') || q.includes('bottle') || q.includes('paper') || q.includes('cardboard') || q.includes('can') || q.includes('glass')) {
      analysis = {
        category: 'Recyclable / Dry Waste',
        binColor: 'Blue',
        binHex: 'bg-blue-100 border-blue-500 text-blue-800',
        icon: <Recycle className="w-12 h-12 text-blue-600" />,
        action: 'Rinse if dirty, then place in the Blue Bin.',
        impact: 'Recycling saves energy and prevents resource depletion (SDG 12).',
        confidence: '95%'
      };
    } else if (q.includes('battery') || q.includes('phone') || q.includes('wire') || q.includes('charger') || q.includes('bulb') || q.includes('laptop')) {
      analysis = {
        category: 'E-Waste (Hazardous)',
        binColor: 'Red / Special Collection',
        binHex: 'bg-red-100 border-red-500 text-red-800',
        icon: <AlertTriangle className="w-12 h-12 text-red-600" />,
        action: 'DO NOT bin. Drop off at an E-Waste Collection Point.',
        impact: 'E-waste contains toxic chemicals that harm soil and water (SDG 6).',
        confidence: '99%'
      };
    } else {
      // Fallback for unknown items
      analysis = {
        category: 'Unsure / General Waste',
        binColor: 'Grey',
        binHex: 'bg-gray-100 border-gray-500 text-gray-800',
        icon: <Trash2 className="w-12 h-12 text-gray-600" />,
        action: 'Check local municipal rules. If unsure, treat as dry waste.',
        impact: 'Proper segregation prevents contamination of recyclable batches.',
        confidence: 'Low'
      };
    }

    setResult(analysis);
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    simulateAIAnalysis(input);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-100">
      
      {/* --- HEADER --- */}
      <header className="bg-emerald-700 text-white p-6 shadow-lg">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Recycle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">EcoSort AI</h1>
              <p className="text-emerald-100 text-sm">Smart Waste Segregation Assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-800/50 px-4 py-2 rounded-full border border-emerald-500/30">
            <span className="font-bold">SDG 12</span>
            <span className="text-xs opacity-90">Responsible Consumption</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-6 space-y-8">
        
        {/* --- INPUT SECTION --- */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center space-y-6">
          <h2 className="text-xl font-semibold text-slate-700">What are you throwing away today?</h2>
          
          <form onSubmit={handleSearch} className="relative max-w-lg mx-auto">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., Plastic bottle, Banana peel, Old batteries..."
              className="w-full pl-6 pr-14 py-4 rounded-full border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-lg shadow-sm"
            />
            <button 
              type="submit"
              disabled={loading || !input}
              className="absolute right-2 top-2 bottom-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>
          </form>

          <div className="flex flex-wrap justify-center gap-2 text-sm text-slate-500">
            <span>Try:</span>
            <button onClick={() => {setInput('Banana peel'); simulateAIAnalysis('Banana peel')}} className="hover:text-emerald-600 underline decoration-dotted">Banana peel</button>
            <button onClick={() => {setInput('Plastic Water Bottle'); simulateAIAnalysis('Plastic Water Bottle')}} className="hover:text-emerald-600 underline decoration-dotted">Plastic bottle</button>
            <button onClick={() => {setInput('AA Batteries'); simulateAIAnalysis('AA Batteries')}} className="hover:text-emerald-600 underline decoration-dotted">Old batteries</button>
          </div>
        </section>

        {/* --- RESULT CARD --- */}
        {result && (
          <div className={`transform transition-all duration-500 ${loading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <div className={`rounded-2xl border-l-8 shadow-md p-6 ${result.binHex} bg-white`}>
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="p-4 bg-white rounded-xl shadow-sm shrink-0">
                  {result.icon}
                </div>
                
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-70">Detected Category</h3>
                    <p className="text-2xl font-bold">{result.category}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white/60 p-4 rounded-lg">
                      <h4 className="font-semibold flex items-center gap-2 mb-1">
                        <Trash2 className="w-4 h-4" /> Recommended Bin
                      </h4>
                      <p className="text-lg">{result.binColor}</p>
                    </div>
                    <div className="bg-white/60 p-4 rounded-lg">
                      <h4 className="font-semibold flex items-center gap-2 mb-1">
                        <CheckCircle className="w-4 h-4" /> Action
                      </h4>
                      <p>{result.action}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/10">
                    <p className="text-sm italic font-medium flex gap-2">
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                      SDG Impact: {result.impact}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-center text-xs text-slate-400 mt-4">
              AI Confidence: {result.confidence} • Always verify with local municipal guidelines.
            </p>
          </div>
        )}

        {/* --- RESPONSIBLE AI SECTION (Mandatory) --- */}
        <section className="text-center pt-8">
          <button 
            onClick={() => setShowResponsibleModal(true)}
            className="text-slate-500 text-sm hover:text-emerald-600 flex items-center justify-center gap-2 mx-auto transition-colors"
          >
            <Info className="w-4 h-4" />
            Responsible AI & Transparency
          </button>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="mt-12 py-6 text-center text-slate-400 text-sm border-t border-slate-200">
        <p>1M1B AI for Sustainability Internship Prototype</p>
        <p>Built with React & Tailwind CSS</p>
      </footer>

      {/* --- MODAL --- */}
      {showResponsibleModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-emerald-700 text-white p-4 flex justify-between items-center">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Leaf className="w-5 h-5" /> Responsible AI Guidelines
              </h3>
              <button onClick={() => setShowResponsibleModal(false)} className="hover:bg-white/20 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-slate-600 text-sm leading-relaxed">
              <p>
                <strong>1. Transparency:</strong> This prototype simulates an AI model. In a live version, it would use computer vision or NLP to categorize waste. The goal is to assist, not replace, human judgment.
              </p>
              <p>
                <strong>2. Data Privacy:</strong> No user data or images are stored permanently. All processing happens in real-time to protect user privacy.
              </p>
              <p>
                <strong>3. Fairness & Bias:</strong> The model is designed to recognize diverse items found in Indian households and campuses to ensure it works for the local community context.
              </p>
              <p>
                <strong>4. Limitations:</strong> The AI may struggle with mixed waste (e.g., a paper cup with plastic lining). Users are advised to separate items manually.
              </p>
              <div className="bg-slate-100 p-3 rounded-lg mt-4 text-xs">
                <strong>Internship Note:</strong> This project aligns with <em>SDG 12: Responsible Consumption and Production</em> and <em>SDG 11: Sustainable Cities</em>.
              </div>
            </div>
            <div className="p-4 bg-slate-50 border-t flex justify-end">
              <button 
                onClick={() => setShowResponsibleModal(false)}
                className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;