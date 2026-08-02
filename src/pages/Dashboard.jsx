import { TrendingUp, PieChart, BarChart3, Car, Wallet, ArrowUpRight, Plus, Minus } from 'lucide-react';

const stats = [
  {
    title: 'Portfolio Value',
    value: '$78,663',
    subtitle: 'All assets combined',
    icon: TrendingUp,
    iconColor: 'text-emerald-500 bg-emerald-50',
    subColor: 'text-emerald-600',
  },
  {
    title: 'Investments',
    value: '$63,250',
    subtitle: 'Current market value',
    icon: PieChart,
    iconColor: 'text-blue-500 bg-blue-50',
    subColor: 'text-blue-600',
  },
  {
    title: 'Stock Holdings',
    value: '$15,413',
    subtitle: 'Current value',
    icon: BarChart3,
    iconColor: 'text-purple-500 bg-purple-50',
    subColor: 'text-purple-600',
  },
  {
    title: 'Tesla Vehicles',
    value: '4',
    subtitle: 'In your garage',
    icon: Car,
    iconColor: 'text-rose-500 bg-rose-50',
    subColor: 'text-rose-600',
  },
];

const recentOrders = [
  {
    id: 1,
    title: 'new (2025)',
    date: 'Jan 5, 2026',
    price: '$100',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'new (2025)',
    date: 'Jan 5, 2026',
    price: '$100',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
    image: 'https://images.unsplash.com/photo-1560361586-8242b1fc06c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bGF0ZXN0JTIwY2Fyc3xlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    id: 3,
    title: 'sdfsff (2026)',
    date: 'Jan 3, 2026',
    price: '$100',
    status: 'Completed',
    statusBg: 'bg-emerald-100 text-emerald-800',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=150&auto=format&fit=crop&q=80',
  },
];

const stocks = [
  { symbol: 'NVDA', name: 'NVIDIA', price: '$495.22', change: '+10%', isPositive: true },
  { symbol: 'AAPL', name: 'Apple', price: '$189.84', change: '-4%', isPositive: false },
  { symbol: 'TSLA', name: 'Tesla', price: '$248.48', change: '+2.5%', isPositive: true },
  { symbol: 'AMZN', name: 'Amazon', price: '$145.24', change: '+1.2%', isPositive: true },
];

export default function Dashboard() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">Dashboard</h1>

      {/* Hero Welcome Banner */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-wide">Welcome back, Thaddeus</h2>
            <p className="text-slate-400 text-sm mt-1 max-w-md">
              Track your investments, manage your portfolio, and explore opportunities.
            </p>
          </div>

          {/* Available Balance Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 w-full lg:w-80 backdrop-blur-md">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs text-slate-400 block">Available Balance</span>
                <span className="text-2xl font-bold tracking-tight">N 756,483</span>
              </div>
              <div className="p-2 bg-slate-800 text-slate-300 rounded-lg">
                <Wallet size={25} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              <button className="flex items-center justify-center gap-1.5 py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg transition-colors">
                <Plus size={14} /> Deposit
              </button>
              <button className="flex items-center justify-center gap-1.5 py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg transition-colors">
                <Minus size={14} /> Withdraw
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-4 md:p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">{item.title}</span>
                <div className={`p-2 rounded-lg ${item.iconColor}`}>
                  <Icon size={16} />
                </div>
              </div>
              <div className="text-xl md:text-2xl font-bold text-slate-900">{item.value}</div>
              <span className={`text-[11px] font-medium block mt-1 ${item.subColor}`}>
                {item.subtitle}
              </span>
            </div>
          );
        })}
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-lg font-bold text-slate-900">Recent Orders</h2>
          <button className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1">
            View All <ArrowUpRight size={14} />
          </button>
        </div>
        <p className="text-xs text-slate-400 mb-4">Your latest Tesla purchases</p>

        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-100 transition-colors">
              <div className="flex items-center gap-3">
                <img
                  src={order.image}
                  alt={order.title}
                  className="w-14 h-10 object-cover rounded-lg border border-slate-200"
                />
                <div>
                  <h4 className="font-semibold text-sm text-slate-900">{order.title}</h4>
                  <p className="text-xs text-slate-400">{order.date}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="block font-bold text-sm text-slate-900">{order.price}</span>
                <span className={`inline-block mt-1 px-2.5 py-0.5 text-[10px] font-semibold rounded-md ${order.statusBg}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Overview Section */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 md:p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Market Overview</h2>
        <p className="text-xs text-slate-400 mb-4">Top stocks performance</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {stocks.map((stock, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-200/60 flex items-center justify-center font-bold text-xs text-slate-700">
                  {stock.symbol}
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-900">{stock.name}</h4>
                  <p className="text-xs text-slate-500">{stock.price}</p>
                </div>
              </div>

              <span className={`text-xs font-bold ${stock.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stock.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}