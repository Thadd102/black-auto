import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, TrendingUp, BarChart3, PieChart } from 'lucide-react';

const mobileNavItems = [
  { name: 'Home', icon: LayoutDashboard, path: '/' },
  { name: 'Wallet', icon: Wallet, path: '/wallet' },
  { name: 'Invest', icon: TrendingUp, path: '/investments' },
  { name: 'Stocks', icon: BarChart3, path: '/stocks' },
  { name: 'Portfolio', icon: PieChart, path: '/portfolio' },
];

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center py-2 px-1 z-50">
      {mobileNavItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-200 ${
                isActive ? 'bg-blue-600 text-white shadow-md scale-105' : 'text-slate-500 hover:text-slate-900'
              }`
            }
          >
            <Icon size={18} />
            <span className="text-[10px] font-medium">{item.name}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}