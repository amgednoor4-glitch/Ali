import React from 'react';
import { Plus, MoreVertical, Search, Calendar, Folder } from 'lucide-react';

export default function CasesView() {
  const cases = [
    { id: '2024-001', title: 'فسخ عقد إيجار', client: 'محمد علي', court: 'محكمة غرب الأمانة', status: 'منظورة', nextDate: '2024-03-15' },
    { id: '2024-002', title: 'تصفية تركة', client: 'ورثة أحمد ناجي', court: 'محكمة الاستئناف', status: 'تأجيل', nextDate: '2024-03-20' },
    { id: '2023-089', title: 'مطالبة تجارية', client: 'شركة النور', court: 'المحكمة التجارية', status: 'قيد الدراسة', nextDate: '-' },
    { id: '2023-112', title: 'دعوى عمالية', client: 'سالم عبدالله', court: 'اللجنة التحكيمية', status: 'مردودة', nextDate: '-' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">إدارة القضايا</h2>
          <p className="text-slate-500 mt-1">متابعة وتحديث حالة جميع القضايا الموكلة إليك</p>
        </div>
        <button className="flex items-center gap-2 bg-accent-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-accent-700 transition">
          <Plus className="w-5 h-5" />
          إنشاء ملف قضية
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-2.5 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="بحث بالرقم، اسم الموكل، أو موضوع القضية..." 
              className="w-full pr-10 pl-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none"
            />
          </div>
          <select className="border border-slate-300 rounded-lg px-4 py-2 bg-white text-slate-700 focus:ring-2 focus:ring-accent-500 outline-none">
            <option>جميع الحالات</option>
            <option>منظورة</option>
            <option>قيد الدراسة</option>
            <option>مردودة</option>
            <option>منتهية</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-3 px-6 text-sm font-semibold text-slate-600">رقم الملف</th>
                <th className="py-3 px-6 text-sm font-semibold text-slate-600">موضوع الدعوى</th>
                <th className="py-3 px-6 text-sm font-semibold text-slate-600">الموكل</th>
                <th className="py-3 px-6 text-sm font-semibold text-slate-600">المحكمة</th>
                <th className="py-3 px-6 text-sm font-semibold text-slate-600">الجلسة القادمة</th>
                <th className="py-3 px-6 text-sm font-semibold text-slate-600">الحالة</th>
                <th className="py-3 px-6 text-sm font-semibold text-slate-600">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {cases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-slate-900">{c.id}</td>
                  <td className="py-4 px-6 text-sm text-slate-700">
                    <div className="flex items-center gap-2">
                       <Folder className="w-4 h-4 text-slate-400" />
                       {c.title}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">{c.client}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">{c.court}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    {c.nextDate !== '-' ? (
                      <span className="flex items-center gap-1.5 pt-1 text-slate-700">
                        <Calendar className="w-4 h-4 text-accent-500" />
                        {c.nextDate}
                      </span>
                    ) : '-'}
                  </td>
                  <td className="py-4 px-6 text-sm">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium
                      ${c.status === 'منظورة' ? 'bg-blue-100 text-blue-700' : 
                        c.status === 'قيد الدراسة' ? 'bg-slate-100 text-slate-700' : 
                        c.status === 'تأجيل' ? 'bg-amber-100 text-amber-700' : 
                        'bg-red-100 text-red-700'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
