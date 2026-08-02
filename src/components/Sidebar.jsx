import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, TrendingUp, BarChart3, PieChart, ArrowLeftRight, Package, LogOut } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Wallet', icon: Wallet, path: '/wallet' },
  { name: 'Investments', icon: TrendingUp, path: '/investments' },
  { name: 'Stocks', icon: BarChart3, path: '/stocks' },
  { name: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
   { name: 'Portfolio', icon: PieChart, path: '/portfolio' },
 // { name: 'Inventory', icon: Package, path: '/inventory' },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-black text-white h-screen sticky top-0 justify-between p-4 shrink-0">
      <div>
        <div className="flex items-center gap-2 mb-8 px-2 font-bold text-xl tracking-wider">
          <span className="text-white">BLACK AUTO</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive ? 'bg-white text-black font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`
                }
              >
                <Icon size={18} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <button className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-slate-900 rounded-lg transition-colors">
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}