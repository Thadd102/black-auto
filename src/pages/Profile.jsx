import { User, Bell, Image as ImageIcon, Shield, Save } from 'lucide-react';

export default function Profile() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      {/* Top Header Row */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">
          Profile Settings
        </h1>
        <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200/50 transition-colors">
          <Bell size={20} />
        </button>
      </div>

      {/* Hero Dark Banner */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold tracking-wide">Profile Settings</h2>
            <p className="text-slate-400 text-xs md:text-sm mt-1">
              Update your name, image, and password
            </p>
          </div>

          {/* Profile Image Preview Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-6 backdrop-blur-md w-full md:w-64">
            <div>
              <span className="text-xs text-slate-400 block mb-2">Profile Image</span>
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-slate-400">
                <User size={28} />
              </div>
            </div>
            <User size={20} className="text-slate-500 self-start mt-1" />
          </div>
        </div>
      </div>

      {/* Profile Form Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-8">
        
        {/* Basic Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Full Name</label>
            <input
              type="text"
              defaultValue="user test"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800 bg-slate-50/30"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Email Address</label>
            <input
              type="email"
              defaultValue="user@mail.com"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800 bg-slate-50/30"
            />
          </div>
        </div>

        {/* Profile Image Upload Section */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Profile Image</h3>
              <p className="text-xs text-slate-400">Upload a new profile picture</p>
            </div>
            <ImageIcon size={18} className="text-purple-600" />
          </div>

          <label className="text-xs font-semibold text-slate-700 block">Profile Image</label>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
              <User size={28} />
            </div>

            <div className="flex-1 border border-slate-200 rounded-xl p-2 bg-slate-50/30 flex items-center">
              <input
                type="file"
                accept="image/*"
                className="block w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-200 file:text-slate-700 hover:file:bg-slate-300 cursor-pointer"
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-400 pl-16">JPG, PNG or GIF. Max 2MB.</p>
        </div>

        {/* Change Password Section */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Change Password</h3>
              <p className="text-xs text-slate-400">Leave blank to keep current password</p>
            </div>
            <Shield size={18} className="text-emerald-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">Current Password</label>
              <input
                type="password"
                placeholder=""
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800 bg-slate-50/30"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">New Password</label>
              <input
                type="password"
                placeholder=""
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800 bg-slate-50/30"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">Confirm New Password</label>
            <input
              type="password"
              placeholder=""
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800 bg-slate-50/30"
            />
          </div>
        </div>

        {/* Bottom Save Action Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <span className="text-xs text-slate-400">Last updated: Aug 1, 2026 8:40 PM</span>
          <button className="w-full sm:w-auto bg-black text-white px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors shadow-sm">
            <Save size={16} /> Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}