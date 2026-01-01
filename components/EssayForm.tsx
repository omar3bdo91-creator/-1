
import React, { useState } from 'react';
import { EssayType } from '../types';

interface EssayFormProps {
  onSubmit: (type: EssayType, title: string, content: string) => void;
  isLoading: boolean;
}

const EssayForm: React.FC<EssayFormProps> = ({ onSubmit, isLoading }) => {
  const [type, setType] = useState<EssayType>(EssayType.ARTICLE);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onSubmit(type, title, content);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label 
          className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
            type === EssayType.ARTICLE 
            ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm' 
            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold">مقال</span>
            <input 
              type="radio" 
              name="type" 
              value={EssayType.ARTICLE} 
              checked={type === EssayType.ARTICLE}
              onChange={() => setType(EssayType.ARTICLE)}
              className="hidden"
            />
          </div>
          <svg className={`w-6 h-6 ${type === EssayType.ARTICLE ? 'text-emerald-600' : 'text-slate-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" />
          </svg>
        </label>

        <label 
          className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
            type === EssayType.DIARY 
            ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm' 
            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold">يوميات</span>
            <input 
              type="radio" 
              name="type" 
              value={EssayType.DIARY} 
              checked={type === EssayType.DIARY}
              onChange={() => setType(EssayType.DIARY)}
              className="hidden"
            />
          </div>
          <svg className={`w-6 h-6 ${type === EssayType.DIARY ? 'text-emerald-600' : 'text-slate-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </label>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">عنوان الموضوع</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="أدخل عنوان موضوع التعبير هنا..."
          className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all placeholder:text-slate-300"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">محتوى النص</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="اكتب أو الصق موضوع التعبير الخاص بك هنا..."
          className="w-full h-80 p-6 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none leading-relaxed placeholder:text-slate-300"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !title.trim() || !content.trim()}
        className={`w-full py-4 rounded-xl text-lg font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
          isLoading 
          ? 'bg-slate-400 cursor-not-allowed' 
          : 'bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98]'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            جاري التحليل والتقييم...
          </>
        ) : (
          <>
            <span>تقييم النص الآن</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
};

export default EssayForm;
