
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-xl shadow-inner">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">صحّح لي</h1>
            <p className="text-xs text-emerald-100 opacity-80">المصحح الآلي لمواضيع التعبير</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <span className="hover:text-emerald-200 cursor-pointer transition-colors">عن النظام</span>
          <span className="hover:text-emerald-200 cursor-pointer transition-colors">المعايير الرسمية</span>
          <div className="bg-emerald-500/30 px-3 py-1 rounded-full border border-emerald-400/30">
            للحادي عشر
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
