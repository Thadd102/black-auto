import { Activity, Filter, RotateCcw, ChevronDown } from 'lucide-react';

const transactionList = [
  {
    date: 'Jun 1, 2026',
    time: '12:18 PM',
    type: 'Deposit',
    typeBg: 'bg-emerald-100 text-emerald-700',
    crypto: 'BTC',
    amount: '$4,001.00',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
  },
  {
    date: 'May 9, 2026',
    time: '10:11 PM',
    type: 'Deposit',
    typeBg: 'bg-emerald-100 text-emerald-700',
    crypto: 'ETH',
    amount: '$4,851.00',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
  },
  {
    date: 'Apr 11, 2026',
    time: '12:44 AM',
    type: 'Withdrawal',
    typeBg: 'bg-rose-100 text-rose-700',
    crypto: 'BTC',
    amount: '$161.00',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
  },
  {
    date: 'Apr 10, 2026',
    time: '5:47 AM',
    type: 'Deposit',
    typeBg: 'bg-emerald-100 text-emerald-700',
    crypto: 'ETH',
    amount: '$201.00',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
  },
  {
    date: 'Apr 8, 2026',
    time: '2:20 PM',
    type: 'Withdrawal',
    typeBg: 'bg-rose-100 text-rose-700',
    crypto: 'BTC',
    amount: '$200.00',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
  },
  {
    date: 'Apr 3, 2026',
    time: '9:15 AM',
    type: 'Deposit',
    typeBg: 'bg-emerald-100 text-emerald-700',
    crypto: 'BTC',
    amount: '$5,001.00',
    status: 'Pending',
    statusBg: 'bg-amber-100 text-amber-800',
  },
];

export default function Transactions() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">
        Deposit & Withdrawal History
      </h1>

      {/* Hero Dark Banner */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold tracking-wide">
              Deposit & Withdrawal History
            </h2>
            <p className="text-slate-400 text-xs md:text-sm mt-1">
              Track all your funding and withdrawal activities
            </p>
          </div>

          {/* Stats Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-6 backdrop-blur-md w-full md:w-80">
            <div>
              <span className="text-xs text-slate-400 block mb-1">Total Transactions</span>
              <span className="text-2xl font-bold tracking-tight">13</span>
              <div className="flex gap-4 text-xs text-slate-400 mt-2">
                <span>
                  Deposits <strong className="text-slate-200">7</strong>
                </span>
                <span>
                  Withdrawals <strong className="text-slate-200">6</strong>
                </span>
              </div>
            </div>
            <div className="p-2.5 bg-slate-800 text-slate-300 rounded-lg">
              <Activity size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Type</label>
            <div className="relative">
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg appearance-none bg-white pr-8 focus:outline-none focus:border-black">
                <option>All Types</option>
                <option>Deposit</option>
                <option>Withdrawal</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-3 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Status</label>
            <div className="relative">
              <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg appearance-none bg-white pr-8 focus:outline-none focus:border-black">
                <option>All Status</option>
                <option>Pending</option>
                <option>Completed</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-3 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">From Date</label>
            <input
              type="date"
              placeholder="mm/dd/yyyy"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-black bg-white"
            />
          </div>

          <div className="flex gap-2 lg:col-span-2">
            <button className="flex-1 bg-black text-white text-xs font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors">
              <Filter size={14} /> Filter
            </button>
            <button className="border border-slate-200 text-slate-600 text-xs font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 hover:bg-slate-50 transition-colors">
              <RotateCcw size={14} /> Clear
            </button>
          </div>
        </div>
      </div>

      {/* Transactions Table Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 md:p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Deposit & Withdrawal Transactions</h2>
          <p className="text-xs text-slate-400">All funding and cash-out activities</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3">Date</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Crypto</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
              {transactionList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4">
                    <span className="font-semibold text-slate-900 block">{item.date}</span>
                    <span className="text-[11px] text-slate-400">{item.time}</span>
                  </td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 text-[11px] font-semibold rounded-md ${item.typeBg}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="py-4 font-bold text-slate-900">{item.crypto}</td>
                  <td className="py-4 font-bold text-slate-900">{item.amount}</td>
                  <td className="py-4 text-right">
                    <span className={`px-2.5 py-1 text-[11px] font-semibold rounded-md ${item.statusBg}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}