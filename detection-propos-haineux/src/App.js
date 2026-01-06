import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    setCharCount(text.length);
  }, [text]);

/*   const analyzeText = async () => {
    if (!text.trim()) {
      setError('Veuillez entrer un texte à analyser');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      // Simulation avec un délai pour voir l'animation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const data = {
        isHateful: Math.random() > 0.5,
        confidence: (Math.random() * 100).toFixed(2),
        categories: [
          { name: 'Racisme', score: (Math.random() * 100).toFixed(2), color: '#EF4444' },
          { name: 'Sexisme', score: (Math.random() * 100).toFixed(2), color: '#F59E0B' },
          { name: 'Homophobie', score: (Math.random() * 100).toFixed(2), color: '#8B5CF6' },
          { name: 'Transphobie', score: (Math.random() * 100).toFixed(2), color: '#EC4899' },
          { name: 'Religion', score: (Math.random() * 100).toFixed(2), color: '#10B981' },
          { name: 'Handicap', score: (Math.random() * 100).toFixed(2), color: '#3B82F6' }
        ]
      };

      setResult(data);
    } catch (err) {
      setError('Une erreur est survenue lors de l\'analyse');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
 */
 
  const analyzeText = async () => {
  if (!text.trim()) {
    setError("Veuillez entrer un texte à analyser");
    return;
  }

  setIsLoading(true);
  setError(null);

  try {
    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });

    const data = await response.json();

    setResult({
      isHateful: data.label === "hate",
      confidence: (data.confidence * 100).toFixed(2),
      categories: [] // optionnel si pas encore géré
    });

  } catch (err) {
    setError("Erreur de connexion à l'API");
  } finally {
    setIsLoading(false);
  }
};

  const resetAnalysis = () => {
    setText('');
    setResult(null);
    setError(null);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-blue-50 to-indigo-50'} py-8 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div className="text-left">
            <h1 className={`text-4xl font-bold bg-gradient-to-r ${darkMode ? 'from-blue-400 to-purple-500' : 'from-indigo-600 to-purple-600'} bg-clip-text text-transparent`}>
              HateSpeech AI
            </h1>
            <p className={`mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Détection avancée de discours haineux
            </p>
          </div>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-3 rounded-full transition-all duration-300 ${darkMode ? 'bg-gray-800 hover:bg-gray-700 text-yellow-300' : 'bg-white hover:bg-gray-100 text-gray-700 shadow-md'}`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <div className={`rounded-2xl shadow-xl p-8 ${darkMode ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700' : 'bg-white/80 backdrop-blur-sm border border-white/20'}`}>
            <div className="mb-8">
              <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Analyse de texte
              </h2>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                Collez ou tapez votre texte ci-dessous pour détecter les propos haineux
              </p>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label htmlFor="text-input" className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Texte à analyser
                </label>
                <span className={`text-sm ${charCount > 1000 ? 'text-red-500' : darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {charCount}/1000 caractères
                </span>
              </div>
              
              <div className="relative">
                <textarea
                  id="text-input"
                  rows={8}
                  className={`w-full px-4 py-4 rounded-xl border-2 transition-all duration-300 ${
                    darkMode 
                      ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500 focus:border-purple-500' 
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500'
                  } shadow-sm focus:outline-none focus:ring-2 focus:ring-opacity-20 focus:ring-indigo-500`}
                  placeholder="Exemple: Entrez ici le texte que vous souhaitez analyser..."
                  value={text}
                  onChange={(e) => {
                    if (e.target.value.length <= 1000) {
                      setText(e.target.value);
                    }
                  }}
                  disabled={isLoading}
                />
                
                {isLoading && (
                  <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] rounded-xl flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={resetAnalysis}
                className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200'
                }`}
                disabled={isLoading}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Effacer tout
                </div>
              </button>
              
              <button
                onClick={analyzeText}
                disabled={isLoading || !text.trim()}
                className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-[1.02] ${
                  isLoading || !text.trim()
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
                } text-white shadow-lg`}
              >
                <div className="flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Analyse en cours...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Lancer l'analyse
                    </>
                  )}
                </div>
              </button>
            </div>

            {error && (
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-500/20 rounded-lg">
                    <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-red-600 dark:text-red-400">{error}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className={`rounded-2xl shadow-xl p-8 ${darkMode ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700' : 'bg-white/80 backdrop-blur-sm border border-white/20'}`}>
            <div className="mb-8">
              <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Résultats de l'analyse
              </h2>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                {result ? 'Détails de la détection' : 'Les résultats apparaîtront ici après analyse'}
              </p>
            </div>

            {!result ? (
              <div className="flex flex-col items-center justify-center h-[400px]">
                <div className={`w-24 h-24 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} flex items-center justify-center mb-6`}>
                  <svg className={`w-12 h-12 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Aucune analyse effectuée. <br />
                  Entrez un texte et cliquez sur "Lancer l'analyse" pour commencer.
                </p>
              </div>
            ) : (
              <>
                {/* Main Result Card */}
                <div className={`rounded-xl p-6 mb-8 animate-fade-in ${
                  result.isHateful 
                    ? 'bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20' 
                    : 'bg-gradient-to-r from-green-500/10 to-emerald-600/10 border border-green-500/20'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-full ${result.isHateful ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                        {result.isHateful ? (
                          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        ) : (
                          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <h3 className={`text-xl font-bold ${result.isHateful ? 'text-red-700 dark:text-red-400' : 'text-green-700 dark:text-green-400'}`}>
                          {result.isHateful ? '🚨 Propos haineux détectés' : '✅ Aucun propos haineux'}
                        </h3>
                        <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                          Confiance: <span className="font-bold">{result.confidence}%</span>
                        </p>
                      </div>
                    </div>
                    
                    <div className={`px-4 py-2 rounded-full ${result.isHateful ? 'bg-red-500/20 text-red-700 dark:text-red-300' : 'bg-green-500/20 text-green-700 dark:text-green-300'}`}>
                      {result.isHateful ? '⚠️ Risque Élevé' : '🛡️ Sécurisé'}
                    </div>
                  </div>
                </div>

               
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Analyse sécurisée & confidentielle
              </div>
              <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Temps de réponse: 1-5 secondes
              </div>
            </div>
            
            <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
              Hate speech AI utilise un modèle avancé de machine learning pour détecter les discours haineux.
              <br className="hidden sm:block" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;