import { Wallet, ArrowUpRight, ArrowDownLeft, TrendingUp, TrendingDown, Clock } from 'lucide-react';

const recentActivities = [
  { id: 1, type: 'Deposit', asset: 'BTC', date: 'Jun 1, 2026', amount: '+$4,001.00', status: 'Pending', isPositive: true },
  { id: 2, type: 'Deposit', asset: 'ETH', date: 'May 9, 2026', amount: '+$4,851.00', status: 'Pending', isPositive: true },
  { id: 3, type: 'Withdrawal', asset: 'BTC', date: 'Apr 10, 2026', amount: '-$161.00', status: 'Pending', isPositive: false },
  { id: 4, type: 'Deposit', asset: 'ETH', date: 'Apr 10, 2026', amount: '+$201.00', status: 'Pending', isPositive: true },
];

export default function Dashboard() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">Wallet</h1>
      </div>

      {/* Main Balance Card */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold tracking-wide">Wallet Balance</h2>
            <p className="text-slate-400 text-sm mt-1">Your available funds for investing</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center gap-4 w-full md:w-auto">
            <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-lg">
              <Wallet size={24} />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Available Balance</span>
              <span className="text-2xl font-bold tracking-tight">$2,343</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer group">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-200">
              +
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Deposit Funds</h3>
              <p className="text-xs text-slate-500">Add money to your wallet</p>
            </div>
          </div>
          <div className="flex items-center text-sm font-medium text-emerald-600 gap-1 group-hover:underline">
            Add Funds <ArrowUpRight size={16} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer group">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-lg group-hover:bg-rose-600 group-hover:text-white transition-colors duration-200">
              -
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Withdraw Funds</h3>
              <p className="text-xs text-slate-500">Transfer money out</p>
            </div>
          </div>
          <div className="flex items-center text-sm font-medium text-rose-600 gap-1 group-hover:underline">
            Withdraw <ArrowDownLeft size={16} />
          </div>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-medium text-slate-500 block">Deposits This Month</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-bold text-slate-900">$0.00</span>
            <span className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg"><TrendingUp size={16} /></span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-medium text-slate-500 block">Withdrawals This Month</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-bold text-slate-900">$0.00</span>
            <span className="p-1.5 bg-rose-50 text-rose-600 rounded-lg"><TrendingDown size={16} /></span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-medium text-slate-500 block">Invested This Month</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-bold text-slate-900">$0.00</span>
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><Clock size={16} /></span>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivities.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-100">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base ${item.isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {item.isPositive ? '+' : '-'}
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-900">{item.type}</h4>
                  <p className="text-xs text-slate-500">{item.asset} &bull; {item.date}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`block font-bold text-sm ${item.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>{item.amount}</span>
                <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-medium bg-amber-50 text-amber-700 rounded-full border border-amber-200">{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}