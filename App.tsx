
import React, { useState } from 'react';
import { EssayType, EvaluationResult } from './types';
import { evaluateEssay } from './geminiService';
import EssayForm from './components/EssayForm';
import ResultsDisplay from './components/ResultsDisplay';
import Header from './components/Header';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleEvaluate = async (type: EssayType, title: string, content: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const evaluation = await evaluateEssay(type, title, content);
      setResult(evaluation);
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء تقييم النص. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-12">
      <Header />
      
      <main className="container mx-auto px-4 max-w-4xl mt-8">
        {!result ? (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-4">
                ابدأ التقييم الآلي
              </h2>
              <EssayForm onSubmit={handleEvaluate} isLoading={loading} />
              
              {error && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              )}
            </div>
          </div>
        ) : (
          <ResultsDisplay result={result} onReset={reset} />
        )}
      </main>

      <footer className="mt-12 text-center text-slate-500 text-sm">
        <p>© 2024 نظام التقييم الآلي للغة العربية - الصف الحادي عشر</p>
      </footer>
    </div>
  );
};

export default App;
