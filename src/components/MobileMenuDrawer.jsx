import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  LineChart,
  PieChart,
  ArrowRightLeft,
  Briefcase,
  Box,
  User,
  LogOut,
  X
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Wallet', path: '/wallet', icon: Wallet },
  { name: 'Investments', path: '/investments', icon: TrendingUp },
  { name: 'Stocks', path: '/stocks', icon: LineChart },
  { name: 'Portfolio', path: '/portfolio', icon: PieChart },
  { name: 'Transactions', path: '/transactions', icon: ArrowRightLeft },
  { name: 'Investment Dashboard', path: '/investment-dashboard', icon: Briefcase },
  { name: 'Inventory', path: '/inventory', icon: Box },
  { name: 'Profile Settings', path: '/profile', icon: User },
];

export default function MobileMenuDrawer({ isOpen, onClose }) {
  const location = useLocation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-md text-white transition-opacity duration-300">
      {/* Top Bar with Close Button */}
      <div className="flex items-center justify-between p-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-300">
            <User size={20} />
          </div>
          <div>
            <span className="font-bold text-sm block">user test</span>
            <span className="text-xs text-slate-400">user@mail.com</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 transition-colors"
        >
          <X size={22} />
        </button>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2 px-3">
          Navigation Menu
        </span>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white text-slate-950 font-bold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Bottom Logout Button */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={onClose}
          className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
        >
          <span className="flex items-center gap-3">
            <LogOut size={18} /> Logout
          </span>
        </button>
      </div>
    </div>
  );
}