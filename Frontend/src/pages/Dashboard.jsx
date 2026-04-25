import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user, setUser, setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  // 🚪 Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed -top-24 -left-24 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="fixed top-1/2 -right-24 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />

      {/* Navigation Bar */}
      <nav className="relative z-20 flex items-center justify-between border-b border-white/10 bg-black/50 px-8 py-4 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            D
          </div>
          <span className="text-xl font-bold tracking-tight">DASH<span className="text-blue-500">BOARD</span></span>
        </div>

        <button 
          onClick={handleLogout}
          className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium transition-all hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/50"
        >
          Logout
        </button>
      </nav>

      <main className="relative z-10 mx-auto max-w-6xl p-8">
        {/* Welcome Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight">
            Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{user?.name || "User"}</span>
          </h1>
          <p className="mt-2 text-gray-400">Welcome back to your control panel.</p>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Profile Card */}
          <div className="md:col-span-1 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md shadow-xl transition-transform hover:scale-[1.02]">
            <div className="mb-6 flex items-center justify-center">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-[2px] shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                <div className="h-full w-full rounded-full bg-black flex items-center justify-center text-3xl font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="border-b border-white/5 pb-2">
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">User Role</p>
                <p className="text-blue-400 font-medium">{user?.role || "Member"}</p>
              </div>
              <div className="border-b border-white/5 pb-2">
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Email Address</p>
                <p className="truncate text-gray-200">{user?.email}</p>
              </div>
              <div className="pt-2">
                 <button className="w-full rounded-lg bg-white/5 py-2 text-xs font-semibold hover:bg-white/10 transition-colors">
                    Edit Profile
                 </button>
              </div>
            </div>
          </div>

          {/* Quick Stats / Activity Card */}
          <div className="md:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md shadow-xl">
            <h3 className="mb-6 text-lg font-semibold border-b border-white/10 pb-4">Activity Overview</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/[0.07]">
                <p className="text-xs text-gray-400">Total Projects</p>
                <p className="text-2xl font-bold mt-1">12</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/[0.07]">
                <p className="text-xs text-gray-400">System Status</p>
                <p className="text-2xl font-bold mt-1 text-green-400 flex items-center gap-2">
                   Online <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                </p>
              </div>
              <div className="sm:col-span-2 rounded-xl border border-white/5 bg-white/5 p-4">
                <p className="text-xs text-gray-400 mb-2">Account Security</p>
                <div className="w-full bg-white/10 rounded-full h-1.5">
                  <div className="bg-blue-500 h-1.5 rounded-full w-[85%]" />
                </div>
                <p className="text-[10px] text-gray-500 mt-2 italic">Your account is 85% secure. Update your password soon.</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}