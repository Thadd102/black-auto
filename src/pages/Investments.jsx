import { TrendingUp, Search, ChevronDown, ArrowUpRight } from 'lucide-react';

const featuredPlans = [
  { id: 1, title: 'Tesla Growth Fund', tag: 'Aggressive', tagColor: 'bg-rose-100 text-rose-700', sub: 'Tesla-Focused', nav: '$35.5000', returnVal: '+9.23%', min: '$100.00' },
  { id: 2, title: 'Sustainable Energy ETF', tag: 'Moderate', tagColor: 'bg-amber-100 text-amber-700', sub: 'ESG', nav: '$18.7500', returnVal: '+0.00%', min: '$50.00' },
  { id: 3, title: 'Aggressive Growth Fund', tag: 'Aggressive', tagColor: 'bg-rose-100 text-rose-700', sub: 'Growth', nav: '$32.4000', returnVal: '+0.00%', min: '$200.00' },
];

const allPlans = [
  { id: 1, title: 'Aggressive Growth Fund', tag: 'Aggressive', tagColor: 'bg-rose-100 text-rose-700', sub: 'Growth', nav: '$32.4000', returnVal: '+0.00%', min: '$200' },
  { id: 2, title: 'Conservative Bond Fund', tag: 'Conservative', tagColor: 'bg-emerald-100 text-emerald-700', sub: 'Conservative', nav: '$10.4500', returnVal: '+0.00%', min: '$750' },
  { id: 3, title: 'Conservative Income Fund', tag: 'Conservative', tagColor: 'bg-emerald-100 text-emerald-700', sub: 'Income', nav: '$12.8000', returnVal: '+0.00%', min: '$500' },
  { id: 4, title: 'Dividend Income Fund', tag: 'Moderate', tagColor: 'bg-amber-100 text-amber-700', sub: 'Income', nav: '$14.6000', returnVal: '+0.00%', min: '$1,000' },
  { id: 5, title: 'ESG Balanced Fund', tag: 'Moderate', tagColor: 'bg-amber-100 text-amber-700', sub: 'Balanced', nav: '$22.1500', returnVal: '+0.00%', min: '$150' },
  { id: 6, title: 'Global Equity Fund', tag: 'Aggressive', tagColor: 'bg-rose-100 text-rose-700', sub: 'Growth', nav: '$28.9000', returnVal: '+0.00%', min: '$300' },
];

export default function Investments() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">Investment Plans</h1>

      {/* Hero Header Card */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold tracking-wide">Investment Plans</h2>
            <p className="text-slate-400 text-sm mt-1 max-w-md">Discover and invest in diversified portfolios designed for growth</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-6 backdrop-blur-md w-full md:w-auto">
            <div>
              <span className="text-xs text-slate-400 block">Available Plans</span>
              <span className="text-2xl font-bold tracking-tight">10</span>
              <div className="flex gap-4 text-xs text-slate-400 mt-2">
                <span>Categories <strong className="text-white">6</strong></span>
                <span>Featured <strong className="text-white">3</strong></span>
              </div>
            </div>
            <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-lg">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-sm flex items-center justify-between cursor-pointer hover:border-slate-300 transition-colors">
        <div className="flex items-center gap-2 text-slate-600 font-medium text-sm">
          <Search size={18} />
          <span>Search & Filters</span>
        </div>
        <ChevronDown size={18} className="text-slate-400" />
      </div>

      {/* Featured Plans Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Featured Plans</h2>
          <button className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1">
            View All Featured <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredPlans.map((plan) => (
            <div key={plan.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex justify-between items-start gap-2 mb-1">
                <h3 className="font-bold text-slate-900 text-base">{plan.title}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${plan.tagColor}`}>{plan.tag}</span>
              </div>
              <p className="text-xs text-slate-400 mb-4">{plan.sub}</p>

              <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                <div className="flex justify-between"><span className="text-slate-500">Current NAV:</span><span className="font-semibold text-slate-900">{plan.nav}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">1Y Return:</span><span className="font-semibold text-emerald-600">{plan.returnVal}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Min Investment:</span><span className="font-semibold text-slate-900">{plan.min}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Investment Plans Section */}
      <div className="space-y-4 pt-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">All Investment Plans</h2>
          <p className="text-xs text-slate-400">Showing 1 to 6 of 10 plans</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {allPlans.map((plan) => (
            <div key={plan.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md">
              <div>
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 text-sm">{plan.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${plan.tagColor}`}>{plan.tag}</span>
                </div>
                <p className="text-xs text-slate-400 mb-4">{plan.sub}</p>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between"><span className="text-slate-500">NAV:</span><span className="font-semibold text-slate-900">{plan.nav}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Return:</span><span className="font-semibold text-emerald-600">{plan.returnVal}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Min:</span><span className="font-semibold text-slate-900">{plan.min}</span></div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-3 border-t border-slate-100">
                <button className="text-xs font-semibold text-blue-600 hover:underline">View Details</button>
                <button className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors">Invest</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}