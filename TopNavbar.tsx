import { Search, Bell } from 'lucide-react';

export default function TopNavbar() {
  const currentDate = new Date().toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shadow-sm shrink-0">
      <div className="flex items-center flex-1">
        <div className="relative w-96">
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full rounded-full border-none py-2 pr-10 pl-4 text-slate-900 bg-slate-100 placeholder:text-slate-400 focus:ring-2 focus:ring-accent-500 sm:text-sm focus:outline-none"
            placeholder="ابحث في القوانين، القضايا، أو العقود..."
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <button className="text-slate-500 hover:text-slate-700 transition-colors opacity-70 hover:opacity-100 p-1 cursor-pointer">
             <Bell className="w-6 h-6" />
          </button>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">3</span>
        </div>
        <div className="h-8 w-[1px] bg-slate-200"></div>
        <span className="text-sm font-medium text-slate-500">{currentDate}</span>
      </div>
    </header>
  );
}
