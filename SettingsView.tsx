import React from 'react';

export default function SettingsView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">الإعدادات</h2>
        <p className="text-slate-500 mt-1">إعدادات الحساب، المظهر، الإشعارات والأمان</p>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center text-slate-500">
        شاشة الإعدادات وخصائص الحساب هنا.
      </div>
    </div>
  );
}
