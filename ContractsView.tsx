import React from 'react';
import { FileSignature, Plus, Edit3, History, Download, ExternalLink } from 'lucide-react';

export default function ContractsView() {
  const templates = [
    { title: 'عقد بيع عقار', uses: 124 },
    { title: 'عقد تأسيس شركة تضامن', uses: 85 },
    { title: 'عقد إيجار تجاري', uses: 210 },
    { title: 'اتفاقية عدم إفشاء معلومات (NDA)', uses: 45 },
  ];

  const recentContracts = [
    { id: 'CON-001', name: 'عقد شراكة - العيسائي والمنصور', type: 'عقد شراكة', date: '2024-03-12', status: 'مسودة' },
    { id: 'CON-002', name: 'عقد بيع أرض - حي الصافية', type: 'عقد بيع عقار', date: '2024-03-10', status: 'موقع' },
    { id: 'CON-003', name: 'عقد عمل مهندس استشاري', type: 'عقد عمل', date: '2024-03-05', status: 'بانتظار التوقيع' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">العقود الذكية</h2>
          <p className="text-slate-500 mt-1">إنشاء العقود من قوالب جاهزة، التعبئة التلقائية وتتبع التعديلات</p>
        </div>
        <button className="flex items-center gap-2 bg-accent-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-accent-700 transition">
          <Plus className="w-5 h-5" />
          صياغة عقد جديد
        </button>
      </div>

      {/* Templates Section */}
      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">النماذج الأكثر استخداماً</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {templates.map((tpl, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-accent-400 hover:shadow-md cursor-pointer transition-all group">
              <div className="p-3 bg-slate-50 rounded-lg text-slate-400 w-fit mb-4 group-hover:bg-accent-50 group-hover:text-accent-600">
                <FileSignature className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-1">{tpl.title}</h4>
              <p className="text-xs text-slate-500">{tpl.uses} استخدام</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Contracts */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800">أحدث العقود</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50">
              <tr>
                <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">معرف العقد</th>
                <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">اسم العقد</th>
                <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">النوع</th>
                <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">تاريخ الإنشاء</th>
                <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">الحالة</th>
                <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentContracts.map((contract) => (
                <tr key={contract.id} className="hover:bg-slate-50">
                  <td className="py-4 px-5 text-sm font-medium text-slate-900">{contract.id}</td>
                  <td className="py-4 px-5 text-sm font-semibold text-slate-700">{contract.name}</td>
                  <td className="py-4 px-5 text-sm text-slate-500">
                    <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md text-xs">{contract.type}</span>
                  </td>
                  <td className="py-4 px-5 text-sm text-slate-600">{contract.date}</td>
                  <td className="py-4 px-5">
                    <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${contract.status === 'موقع' ? 'bg-emerald-100 text-emerald-800' : 
                        contract.status === 'مسودة' ? 'bg-slate-200 text-slate-800' : 
                        'bg-blue-100 text-blue-800'}`}>
                      {contract.status}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-sm">
                    <div className="flex gap-2">
                       <button className="p-1.5 text-slate-400 hover:text-accent-600 bg-white border border-slate-200 rounded shadow-sm" title="تعديل">
                         <Edit3 className="w-4 h-4" />
                       </button>
                       <button className="p-1.5 text-slate-400 hover:text-blue-600 bg-white border border-slate-200 rounded shadow-sm" title="سجل التغييرات">
                         <History className="w-4 h-4" />
                       </button>
                       <button className="p-1.5 text-slate-400 hover:text-emerald-600 bg-white border border-slate-200 rounded shadow-sm" title="تحميل PDF">
                         <Download className="w-4 h-4" />
                       </button>
                    </div>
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
