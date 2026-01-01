
import React from 'react';
import { EvaluationResult } from '../types';

interface ResultsDisplayProps {
  result: EvaluationResult;
  onReset: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, onReset }) => {
  const getScoreColor = (score: number, max: number) => {
    const ratio = score / max;
    if (ratio >= 0.8) return 'text-emerald-600';
    if (ratio >= 0.5) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number, max: number) => {
    const ratio = score / max;
    if (ratio >= 0.8) return 'bg-emerald-50 border-emerald-100';
    if (ratio >= 0.5) return 'bg-amber-50 border-amber-100';
    return 'bg-red-50 border-red-100';
  };

  if (result.isOffTopic) {
    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-red-100 text-center p-12">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
           <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-red-600 mb-4">خروج عن الموضوع</h2>
        <p className="text-slate-600 mb-8 max-w-lg mx-auto leading-relaxed">
          {result.feedback}
        </p>
        <button 
          onClick={onReset}
          className="bg-slate-800 text-white px-8 py-3 rounded-xl hover:bg-slate-900 transition-all font-bold"
        >
          حاول مرة أخرى
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Overview Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">نتيجة التقييم</h2>
            <p className="text-slate-500">بناءً على المعايير الرسمية للصف الحادي عشر</p>
          </div>
          <div className={`flex items-baseline gap-2 p-6 rounded-2xl border ${getScoreBg(result.totalScore, result.maxTotal)}`}>
            <span className={`text-6xl font-black ${getScoreColor(result.totalScore, result.maxTotal)}`}>
              {result.totalScore}
            </span>
            <span className="text-2xl font-bold text-slate-400">/ {result.maxTotal}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
            <h4 className="text-slate-500 text-sm font-bold mb-2">الأفكار</h4>
            <div className="text-2xl font-black text-slate-800">{result.ideasScore} <span className="text-sm text-slate-400">/ 6</span></div>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
            <h4 className="text-slate-500 text-sm font-bold mb-2">الأساليب</h4>
            <div className="text-2xl font-black text-slate-800">{result.stylesScore} <span className="text-sm text-slate-400">/ 6</span></div>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
            <h4 className="text-slate-500 text-sm font-bold mb-2">اللغة</h4>
            <div className="text-2xl font-black text-slate-800">{result.languageScore} <span className="text-sm text-slate-400">/ 3</span></div>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">تفاصيل الدرجات</h3>
          <div className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded font-bold">15 معيار</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="p-4 text-slate-500 font-semibold text-sm">المؤشر</th>
                <th className="p-4 text-slate-500 font-semibold text-sm text-center">الدرجة</th>
                <th className="p-4 text-slate-500 font-semibold text-sm">ملاحظات المصحح</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.detailedScores.map((detail, idx) => (
                <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                  <td className="p-4 font-medium text-slate-700">{detail.criterion}</td>
                  <td className="p-4 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full font-bold text-sm ${getScoreBg(detail.score, detail.maxScore)} ${getScoreColor(detail.score, detail.maxScore)}`}>
                      {detail.score} / {detail.maxScore}
                    </span>
                  </td>
                  <td className="p-4 text-slate-500 text-sm">{detail.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Feedback Section */}
        <div className="bg-emerald-50 rounded-2xl shadow-sm p-8 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            تغذية راجعة عامة
          </h3>
          <div className="text-emerald-900 leading-loose whitespace-pre-wrap">
            {result.feedback}
          </div>
        </div>

        {/* Linguistic Corrections */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              تصويبات لغوية مقترحة
            </h3>
          </div>
          <div className="p-6 flex-grow overflow-y-auto max-h-[400px] space-y-4">
            {result.corrections.length > 0 ? (
              result.corrections.map((corr, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="line-through text-red-400 font-medium">{corr.original}</span>
                    <svg className="w-4 h-4 text-slate-400 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                    <span className="text-emerald-600 font-bold">{corr.replacement}</span>
                  </div>
                  <p className="text-xs text-slate-500">{corr.explanation}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-slate-400">
                <svg className="w-12 h-12 mx-auto mb-3 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>لم يتم رصد أخطاء لغوية بارزة تستدعي التصويب</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-8">
        <button 
          onClick={onReset}
          className="bg-slate-800 text-white px-10 py-4 rounded-2xl hover:bg-slate-900 transition-all font-bold shadow-lg flex items-center gap-3 active:scale-[0.98]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          تقييم موضوع جديد
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
