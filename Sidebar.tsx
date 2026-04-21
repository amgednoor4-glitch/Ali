import { ViewType } from '../types';
import { LayoutDashboard, BookOpen, Scale, FileSignature, Bot, Receipt, Cloud, Settings, User } from 'lucide-react';

interface Props {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

const MENU_ITEMS = [
  { id: 'dashboard', label: 'الرئيسية', icon: LayoutDashboard },
  { id: 'library', label: 'المكتبة القانونية', icon: BookOpen },
  { id: 'cases', label: 'إدارة القضايا', icon: Scale },
  { id: 'contracts', label: 'العقود الذكية', icon: FileSignature },
  { id: 'ai', label: 'المساعد الذكي (AI)', icon: Bot },
  { id: 'billing', label: 'الفوترة والمالية', icon: Receipt },
  { id: 'cloud', label: 'التخزين السحابي', icon: Cloud },
  { id: 'settings', label: 'الإعدادات', icon: Settings },
];

export default function Sidebar({ currentView, setCurrentView }: Props) {
  return (
    <aside className="w-64 bg-primary-900 text-white flex flex-col shrink-0 shadow-2xl">
      <div className="p-6 border-b border-slate-700 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent-500 rounded flex items-center justify-center font-bold text-white">
            <Scale className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">المحامي الذكي</h1>
        </div>
      </div>
      
      <div className="flex-1 py-4 overflow-y-auto">
        <nav className="space-y-1 px-3">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-800 text-accent-500'
                    : 'text-slate-300 hover:bg-primary-800 opacity-80 hover:opacity-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 mt-auto border-t border-slate-700 bg-primary-950 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-400 border-2 border-accent-500 flex items-center justify-center overflow-hidden">
             <User className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0 text-right">
            <p className="text-sm font-semibold text-white truncate">أحمد المصعبي</p>
            <p className="text-xs text-slate-400">عضو نقابة المحامين</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
