import React, { useState } from 'react';
import { 
  TrendingUp, PieChart, BarChart3, Car, Wallet, ArrowUpRight, 
  Plus, Minus, X, CheckCircle, Copy, AlertCircle 
} from 'lucide-react';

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
  // Modal State
  const [activeModal, setActiveModal] = useState(null); // 'deposit' | 'withdraw' | null
  const [modalStep, setModalStep] = useState(1); // 1: Form, 2: Payment/Review, 3: Success

  // Form Inputs
  const [amount, setAmount] = useState('');
  const [selectedAsset, setSelectedAsset] = useState('USDT');
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [copied, setCopied] = useState(false);

  const openModal = (type) => {
    setActiveModal(type);
    setModalStep(1);
    setAmount('');
    setWithdrawAddress('');
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalStep(1);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
              <button 
                onClick={() => openModal('deposit')}
                className="flex items-center justify-center gap-1.5 py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Plus size={14} /> Deposit
              </button>
              <button 
                onClick={() => openModal('withdraw')}
                className="flex items-center justify-center gap-1.5 py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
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

      {/* ================= PAYMENT MODAL ENVIRONMENT ================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                {activeModal === 'deposit' ? 'Deposit Funds' : 'Withdraw Funds'}
              </h3>
              <button 
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* --- DEPOSIT ENVIRONMENT --- */}
            {activeModal === 'deposit' && (
              <>
                {modalStep === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Select Payment Method</label>
                      <select 
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      >
                        <option value="NGN">Bank Transfer (NGN)</option>
                        <option value="USDT">Tether (USDT - TRC20)</option>
                        <option value="BTC">Bitcoin (BTC)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Amount (NGN)</label>
                      <input 
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>

                    <button 
                      disabled={!amount || Number(amount) <= 0}
                      onClick={() => setModalStep(2)}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors mt-2"
                    >
                      Proceed to Payment
                    </button>
                  </div>
                )}

                {modalStep === 2 && (
                  <div className="space-y-4">
                    <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2 text-xs text-amber-800">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <span>Make payment to the account below. Deposits are processed automatically once confirmed.</span>
                    </div>

                    {selectedAsset === 'NGN' ? (
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2 text-xs text-slate-700">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Bank Name:</span>
                          <span className="font-bold text-slate-900">Kuda Bank</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Account Name:</span>
                          <span className="font-bold text-slate-900">Tesla Holdings Ltd</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                          <span className="text-slate-500">Account Number:</span>
                          <span className="font-mono font-bold text-slate-900 text-sm">2019482012</span>
                        </div>
                        <button 
                          onClick={() => handleCopy('2019482012')}
                          className="mt-2 w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 pt-1"
                        >
                          <Copy size={14} /> {copied ? 'Account Copied!' : 'Copy Account Number'}
                        </button>
                      </div>
                    ) : (
                      <div className="text-center p-4 bg-slate-50 border border-slate-100 rounded-xl">
                        <p className="text-xs text-slate-500 mb-1">Send funds to your {selectedAsset} address:</p>
                        <p className="text-xs font-mono bg-white border border-slate-200 p-2.5 rounded-lg text-slate-800 break-all font-semibold">
                          {selectedAsset === 'USDT' ? 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE' : '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'}
                        </p>
                        <button 
                          onClick={() => handleCopy('TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE')}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                        >
                          <Copy size={14} /> {copied ? 'Copied Address!' : 'Copy Wallet Address'}
                        </button>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button 
                        onClick={() => setModalStep(1)}
                        className="w-1/2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold py-3 rounded-xl transition-colors"
                      >
                        Back
                      </button>
                      <button 
                        onClick={() => setModalStep(3)}
                        className="w-1/2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition-colors"
                      >
                        I Have Paid
                      </button>
                    </div>
                  </div>
                )}

                {modalStep === 3 && (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle size={28} />
                    </div>
                    <h4 className="font-bold text-lg text-slate-900">Deposit Initiated</h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Your deposit of N {amount} is now pending approval and will reflect in your balance shortly.
                    </p>
                    <button 
                      onClick={closeModal}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-colors mt-4"
                    >
                      Done
                    </button>
                  </div>
                )}
              </>
            )}

            {/* --- WITHDRAWAL ENVIRONMENT --- */}
            {activeModal === 'withdraw' && (
              <>
                {modalStep === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Withdrawal Method</label>
                      <select 
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-medium focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      >
                        <option value="NGN">Local Bank Account (NGN)</option>
                        <option value="USDT">Tether (USDT)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Amount (NGN)</label>
                      <input 
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-semibold focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                      <span className="text-[11px] text-slate-400 mt-1 block">Available balance: N 756,483</span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                        {selectedAsset === 'NGN' ? 'Bank Account Number' : 'Wallet Address'}
                      </label>
                      <input 
                        type="text"
                        placeholder={selectedAsset === 'NGN' ? 'e.g. 0123456789' : 'Enter USDT address'}
                        value={withdrawAddress}
                        onChange={(e) => setWithdrawAddress(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>

                    <button 
                      disabled={!amount || Number(amount) <= 0 || Number(amount) > 756483 || !withdrawAddress}
                      onClick={() => setModalStep(2)}
                      className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors mt-2"
                    >
                      Review Withdrawal
                    </button>
                  </div>
                )}

                {modalStep === 2 && (
                  <div className="space-y-4">
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>Method:</span>
                        <span className="font-semibold text-slate-900">{selectedAsset}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Amount:</span>
                        <span className="font-semibold text-slate-900">N {amount}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Processing Fee:</span>
                        <span className="font-semibold text-slate-900">N 50.00</span>
                      </div>
                      <div className="border-t border-slate-200 pt-2 flex justify-between text-slate-800 font-bold">
                        <span>Total Deducted:</span>
                        <span>N {(Number(amount) + 50).toLocaleString()}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500 mb-1">Destination:</p>
                      <p className="text-xs font-mono bg-slate-100 p-2.5 rounded-lg text-slate-800 break-all font-semibold">
                        {withdrawAddress}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={() => setModalStep(1)}
                        className="w-1/2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold py-3 rounded-xl transition-colors"
                      >
                        Back
                      </button>
                      <button 
                        onClick={() => setModalStep(3)}
                        className="w-1/2 bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 rounded-xl transition-colors"
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                )}

                {modalStep === 3 && (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle size={28} />
                    </div>
                    <h4 className="font-bold text-lg text-slate-900">Withdrawal Requested</h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Your payout request for N {amount} is being processed.
                    </p>
                    <button 
                      onClick={closeModal}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-colors mt-4"
                    >
                      Done
                    </button>
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}