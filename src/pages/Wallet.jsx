import React, { useState } from 'react';
import { 
  Wallet, ArrowUpRight, ArrowDownLeft, TrendingUp, TrendingDown, 
  Clock, X, CheckCircle, Copy, AlertCircle 
} from 'lucide-react';

const recentActivities = [
  { id: 1, type: 'Deposit', asset: 'BTC', date: 'Jun 1, 2026', amount: '+$4,001.00', status: 'Pending', isPositive: true },
  { id: 2, type: 'Deposit', asset: 'ETH', date: 'May 9, 2026', amount: '+$4,851.00', status: 'Pending', isPositive: true },
  { id: 3, type: 'Withdrawal', asset: 'BTC', date: 'Apr 10, 2026', amount: '-$161.00', status: 'Pending', isPositive: false },
  { id: 4, type: 'Deposit', asset: 'ETH', date: 'Apr 10, 2026', amount: '+$201.00', status: 'Pending', isPositive: true },
];

export default function Dashboard() {
  // Modal state management
  const [activeModal, setActiveModal] = useState(null); // 'deposit' | 'withdraw' | null
  const [modalStep, setModalStep] = useState(1); // 1: Form input, 2: Payment Gateway/Details, 3: Success

  // Form values
  const [amount, setAmount] = useState('');
  const [selectedAsset, setSelectedAsset] = useState('BTC');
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
        {/* Deposit Trigger */}
        <div 
          onClick={() => openModal('deposit')}
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer group"
        >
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

        {/* Withdraw Trigger */}
        <div 
          onClick={() => openModal('withdraw')}
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer group"
        >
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
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Select Asset</label>
                      <select 
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      >
                        <option value="BTC">Bitcoin (BTC)</option>
                        <option value="ETH">Ethereum (ETH)</option>
                        <option value="USDT">Tether (USDT - TRC20)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Amount (USD)</label>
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
                      <span>Send exact amount to avoiding processing delays. Deposit updates automatically after 1 confirmation.</span>
                    </div>

                    <div className="text-center p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <p className="text-xs text-slate-500 mb-1">Send ${amount} in {selectedAsset} to:</p>
                      <p className="text-xs font-mono bg-white border border-slate-200 p-2.5 rounded-lg text-slate-800 break-all select-all font-semibold">
                        {selectedAsset === 'BTC' && '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'}
                        {selectedAsset === 'ETH' && '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'}
                        {selectedAsset === 'USDT' && 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE'}
                      </p>
                      <button 
                        onClick={() => handleCopy('0x71C7656EC7ab88b098defB751B7401B5f6d8976F')}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                      >
                        <Copy size={14} /> {copied ? 'Copied Address!' : 'Copy Wallet Address'}
                      </button>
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
                    <h4 className="font-bold text-lg text-slate-900">Deposit Submitted</h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Your deposit of ${amount} ({selectedAsset}) is now marked as pending.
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
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Select Asset</label>
                      <select 
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-medium focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      >
                        <option value="BTC">Bitcoin (BTC)</option>
                        <option value="ETH">Ethereum (ETH)</option>
                        <option value="USDT">Tether (USDT)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Withdrawal Amount ($)</label>
                      <input 
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-semibold focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                      <span className="text-[11px] text-slate-400 mt-1 block">Available balance: $2,343.00</span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Destination Address</label>
                      <input 
                        type="text"
                        placeholder={`Enter your ${selectedAsset} wallet address`}
                        value={withdrawAddress}
                        onChange={(e) => setWithdrawAddress(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      />
                    </div>

                    <button 
                      disabled={!amount || Number(amount) <= 0 || Number(amount) > 2343 || !withdrawAddress}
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
                        <span>Asset:</span>
                        <span className="font-semibold text-slate-900">{selectedAsset}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Amount:</span>
                        <span className="font-semibold text-slate-900">${amount}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Fee:</span>
                        <span className="font-semibold text-slate-900">$2.00</span>
                      </div>
                      <div className="border-t border-slate-200 pt-2 flex justify-between text-slate-800 font-bold">
                        <span>Total Deducted:</span>
                        <span>${(Number(amount) + 2).toFixed(2)}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500 mb-1">Destination Address:</p>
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
                      Your request to withdraw ${amount} to {withdrawAddress.slice(0, 6)}...{withdrawAddress.slice(-4)} is currently under review.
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