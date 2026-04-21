import React from 'react';
import { DollarSign, TrendingUp, AlertTriangle, FileText, ArrowUpRight, ArrowDownRight, Users } from 'lucide-react';

export default function BillingView() {
  const stats = [
    { title: 'الرصيد المحصل هذا العام', value: '1,250,000 ريال', icon: DollarSign, trend: '+12.5%', isUp: true, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'الديون المتأخرة', value: '345,000 ريال', icon: AlertTriangle, trend: '+2.1%', isUp: false, color: 'text-red-600', bg: 'bg-red-100' },
    { title: 'قيد الانتظار', value: '45,000 ريال', icon: TrendingUp, trend: '-5.0%', isUp: false, color: 'text-amber-600', bg: 'bg-amber-100' },
    { title: 'إجمالي الموكلين النشطين', value: '42 موكل', icon: Users, trend: '+4', isUp: true, color: 'text-blue-600', bg: 'bg-blue-100' }
  ];

  const invoices = [
    { id: 'INV-2024-001', client: 'شركة الأفق المحدودة', amount: '150,000 ريال', date: '2024-03-01', dueDate: '2024-03-15', status: 'مدفوعة' },
    { id: 'INV-2024-002', client: 'مؤسسة التعاون', amount: '85,000 ريال', date: '2024-02-15', dueDate: '2024-03-01', status: 'متأخرة' },
    { id: 'INV-2024-003', client: 'سالم عبدالله', amount: '20,000 ريال', date: '2024-03-10', dueDate: '2024-03-24', status: 'معلقة' },
    { id: 'INV-2024-004', client: 'ورثة أحمد ناجي', amount: '120,000 ريال', date: '2024-01-20', dueDate: '2024-02-20', status: 'متأخرة' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">الفوترة والمالية</h2>
          <p className="text-slate-500 mt-1">تتبع التدفق النقدي، الفواتير المتأخرة، والمطالبات المالية</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-800 transition">
          <FileText className="w-5 h-5" />
          إنشاء فاتورة جديدة
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`flex items-center text-sm font-medium ${stat.isUp ? 'text-emerald-600' : 'text-red-500'}`}>
                {stat.trend}
                {stat.isUp ? <ArrowUpRight className="w-4 h-4 ml-1" /> : <ArrowDownRight className="w-4 h-4 ml-1" />}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              <p className="text-sm text-slate-500 mt-1">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invoices List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-slate-800">أحدث الفواتير</h3>
            <button className="text-sm text-accent-600 font-medium hover:text-accent-700">عرض الجميع</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-slate-50">
                <tr>
                  <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">الرقم</th>
                  <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">الموكل</th>
                  <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">المبلغ</th>
                  <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">تاريخ الاستحقاق</th>
                  <th className="py-3 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="py-3 px-5 text-sm font-medium text-slate-900">{inv.id}</td>
                    <td className="py-3 px-5 text-sm text-slate-600">{inv.client}</td>
                    <td className="py-3 px-5 text-sm font-semibold text-slate-700">{inv.amount}</td>
                    <td className="py-3 px-5 text-sm text-slate-600">{inv.dueDate}</td>
                    <td className="py-3 px-5">
                      <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${inv.status === 'مدفوعة' ? 'bg-emerald-100 text-emerald-800' : 
                          inv.status === 'متأخرة' ? 'bg-red-100 text-red-800' : 
                          'bg-amber-100 text-amber-800'}`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Debtors */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="p-5 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800">أعلى المدينين</h3>
          </div>
          <div className="p-5">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-800 text-sm">ورثة أحمد ناجي</p>
                  <p className="text-xs text-slate-500">2 فواتير متأخرة</p>
                </div>
                <div className="text-left">
                  <p className="font-bold text-red-600 text-sm">120,000 ريال</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                <div>
                  <p className="font-semibold text-slate-800 text-sm">مؤسسة التعاون</p>
                  <p className="text-xs text-slate-500">1 فاتورة متأخرة</p>
                </div>
                <div className="text-left">
                  <p className="font-bold text-red-600 text-sm">85,000 ريال</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                <div>
                  <p className="font-semibold text-slate-800 text-sm">علي الجابري</p>
                  <p className="text-xs text-slate-500">1 فاتورة متأخرة</p>
                </div>
                <div className="text-left">
                  <p className="font-bold text-red-600 text-sm">30,000 ريال</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-2 border border-slate-300 text-slate-700 bg-slate-50 hover:bg-slate-100 font-medium rounded-lg text-sm transition-colors">
              إرسال تذكير الدفع للجميع
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
