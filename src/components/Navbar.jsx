import { Menu, X, Bell, User } from 'lucide-react';

export default function Navbar({ isMobileMenuOpen, setIsMobileMenuOpen }) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      {/* Brand Logo / Name */}
      <div className="flex items-center gap-2">
        <span className="font-bold tracking-wider text-base md:text-lg">ELITE AUTO</span>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* User Info (Desktop) */}
        <div className="hidden sm:flex items-center gap-2 text-xs">
          <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-300">
            <User size={16} />
          </div>
          <span className="font-medium text-slate-200">user test</span>
        </div>

        {/* Notifications Icon */}
        <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors">
          <Bell size={18} />
        </button>

        {/* Top-Right Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-200 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}