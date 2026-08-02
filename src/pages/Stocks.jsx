import { TrendingUp, TrendingDown, Activity, Search, RotateCcw, ChevronDown } from 'lucide-react';

const featuredStocks = [
  { id: 1, symbol: 'NFLX', name: 'Netflix Inc.', category: 'Communication Services', price: '$1,211.64', change: '+$31.27 (+2.65%)', isPositive: true },
  { id: 2, symbol: 'STOCK-AAPS', name: 'Apple Inc.', category: 'Technology', price: '$229.35', change: '+$9.32 (+4.24%)', isPositive: true },
  { id: 3, symbol: 'META', name: 'Meta Platforms Inc.', category: 'Communication Services', price: '$769.30', change: '+$7.47 (+0.98%)', isPositive: true },
];

const allStocks = [
  { symbol: 'NFLX', name: 'Netflix Inc.', price: '$1,211.64', change: '+$31.27 (+2.65%)', volume: '2.1M', isPositive: true, logoBg: 'bg-red-600 text-white' },
  { symbol: 'STOCK-AAPS', name: 'Apple Inc.', price: '$229.35', change: '+$9.32 (+4.24%)', volume: '45.8M', isPositive: true, logoBg: 'bg-black text-white' },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: '$769.30', change: '+$7.47 (+0.98%)', volume: '12.4M', isPositive: true, logoBg: 'bg-blue-600 text-white' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: '$180.20', change: '-$0.36 (-0.20%)', volume: '32.1M', isPositive: false, logoBg: 'bg-amber-500 text-white' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: '$495.22', change: '+$45.02 (+10.00%)', volume: '130.1M', isPositive: true, logoBg: 'bg-emerald-600 text-white' },
];

export default function Stocks() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">Stock Marketplace</h1>

      {/* Dark Banner */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl md:text-2xl font-semibold tracking-wide">Stock Marketplace</h2>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Live
              </span>
            </div>
            <p className="text-slate-400 text-xs md:text-sm mt-1">Discover and trade stocks from leading companies</p>
            <p className="text-slate-500 text-[11px] mt-1">Last updated: 14:47:23</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-6 backdrop-blur-md w-full md:w-auto">
            <div>
              <span className="text-xs text-slate-400 block">Active Stocks</span>
              <span className="text-2xl font-bold tracking-tight">10</span>
              <div className="flex gap-4 text-xs text-slate-400 mt-2">
                <span>Gainers <strong className="text-emerald-400">9</strong></span>
                <span>Losers <strong className="text-rose-400">1</strong></span>
              </div>
            </div>
            <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-lg">
              <Activity size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Top Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Top Gainer</span>
            <span className="text-xl font-bold text-emerald-600 block mt-1">+4.24%</span>
            <span className="text-xs text-slate-500 font-semibold mt-0.5 block">STOCK-AAPS</span>
          </div>
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
            <TrendingUp size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Top Loser</span>
            <span className="text-xl font-bold text-rose-600 block mt-1">-0.20%</span>
            <span className="text-xs text-slate-500 font-semibold mt-0.5 block">AMZN</span>
          </div>
          <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
            <TrendingDown size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Most Active</span>
            <span className="text-xl font-bold text-slate-900 block mt-1">130.1M</span>
            <span className="text-xs text-slate-500 font-semibold mt-0.5 block">NVDA</span>
          </div>
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
            <Activity size={20} />
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Search</label>
            <input
              type="text"
              placeholder="Symbol or company name"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Sector</label>
            <div className="relative">
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg appearance-none bg-white pr-8 focus:outline-none focus:border-black">
                <option>All Sectors</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-3 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Industry</label>
            <div className="relative">
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg appearance-none bg-white pr-8 focus:outline-none focus:border-black">
                <option>All Industries</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-3 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Sort By</label>
            <div className="relative">
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg appearance-none bg-white pr-8 focus:outline-none focus:border-black">
                <option>Symbol</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-3 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-black text-white text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1 hover:bg-slate-800 transition-colors">
              <Search size={14} /> Search
            </button>
            <button className="border border-slate-200 text-slate-600 text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1 hover:bg-slate-50 transition-colors">
              <RotateCcw size={14} /> Clear
            </button>
          </div>
        </div>
      </div>

      {/* Featured Stocks */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Featured Stocks</h2>
        <p className="text-xs text-slate-400 -mt-2">Handpicked stocks for your portfolio</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredStocks.map((stock) => (
            <div key={stock.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-md">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{stock.symbol}</h3>
                  <p className="text-xs text-slate-500 font-medium">{stock.name}</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-slate-900 text-sm block">{stock.price}</span>
                  <span className={`text-xs font-semibold ${stock.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>{stock.change}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">{stock.category}</p>
              <button className="text-xs font-semibold text-blue-600 hover:underline mt-4 block">View Details</button>
            </div>
          ))}
        </div>
      </div>

      {/* All Stocks Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">All Stocks</h2>
          <p className="text-xs text-slate-400">10 stocks available</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3">Stock</th>
                <th className="pb-3 text-right">Price</th>
                <th className="pb-3 text-right">Change</th>
                <th className="pb-3 text-right">Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {allStocks.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${item.logoBg}`}>
                        {item.symbol.substring(0, 2)}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block">{item.symbol}</span>
                        <span className="text-[11px] text-slate-400">{item.name}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-right font-semibold text-slate-900">{item.price}</td>
                  <td className={`py-3 text-right font-semibold ${item.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {item.change}
                  </td>
                  <td className="py-3 text-right text-slate-500 font-medium">{item.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}