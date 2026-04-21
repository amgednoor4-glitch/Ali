import React, { useState } from 'react';
import { FileText, Folder, Search, Filter, Book, Download, Star } from 'lucide-react';

export default function LibraryView() {
  const categories = [
    'القانون اليمني', 'القانون المدني', 'القانون الجزائي', 'الإجراءات الجزائية', 'القانون التجاري', 'الأحوال الشخصية'
  ];

  const documents = [
    { title: 'نص القانون المدني اليمني الجديد لعام 2023', type: 'نص قانون', category: 'القانون المدني', date: '2023-01-10', starred: true },
    { title: 'شرح قانون الإجراءات الجزائية - الجزء الأول', type: 'شرح فقهي', category: 'الإجراءات الجزائية', date: '2022-05-15', starred: false },
    { title: 'مذكرة دعوى إخلاء مأجور', type: 'نموذج', category: 'النماذج القانونية', date: '2024-02-01', starred: true },
    { title: 'مبادئ المحكمة العليا في القضايا التجارية', type: 'سوابق قضائية', category: 'القانون التجاري', date: '2023-11-20', starred: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">المكتبة القانونية</h2>
          <p className="text-slate-500 mt-1">تصفح القوانين، الشروح، النماذج والسوابق القضائية</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-2.5 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="ابحث في نصوص القوانين والمراجع..." 
              className="w-full pr-10 pl-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 font-medium">
            <Filter className="w-4 h-4" />
            تصفية النتائج
          </button>
        </div>
        
        <div className="p-6">
          <h3 className="text-sm border-b border-slate-100 pb-2 font-semibold text-slate-400 mb-4 tracking-wider">التصنيفات الرئيسية (اليمن)</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button key={cat} className="px-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-slate-700 text-sm font-medium hover:border-accent-500 hover:text-accent-600 transition-colors">
                {cat}
              </button>
            ))}
            <button className="px-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-slate-700 text-sm font-medium hover:border-accent-500 hover:text-accent-600 transition-colors">
              + المزيد
            </button>
          </div>

          <h3 className="text-lg font-semibold text-slate-800 mb-4">أحدث الإضافات</h3>
          <div className="grid gap-4">
            {documents.map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-accent-400 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-accent-50 group-hover:text-accent-600">
                    <Book className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-lg group-hover:text-accent-700 cursor-pointer">{doc.title}</h4>
                    <div className="flex gap-3 text-sm text-slate-500 mt-1">
                      <span className="px-2 py-0.5 bg-slate-100 rounded-md text-xs">{doc.type}</span>
                      <span>{doc.category}</span>
                      <span>{doc.date}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-slate-400 hover:text-amber-500">
                    <Star className={`w-5 h-5 ${doc.starred ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-primary-600 border border-slate-200 rounded-md hover:bg-slate-50">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
