import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import Dashboard from './pages/Dashboard';
import Investments from './pages/Investments';
import Wallet from './pages/Wallet'
import Stocks from './pages/Stocks';
import Portfolio from './pages/Profile';
import Transactions from './pages/Transactions';

export default function App() {
  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900 font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 pb-24 md:pb-0 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </main>

      <BottomNav />
    </div>
  );
}