import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import {
  LayoutDashboard, Calendar, Tags, Mic2, User, LogOut, Menu, X
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/categories', icon: Tags, label: 'Kategori' },
  { to: '/pembicara', icon: Mic2, label: 'Pembicara' },
  { to: '/biodata', icon: User, label: 'Biodata' },
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Import Font Neobrutalism */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Unbounded:wght@700;900&display=swap');
      `}</style>

      {/* Layout Wrapper */}
      <div className="flex min-h-screen bg-[#f5f0e8] bg-[radial-gradient(#c9c0b0_1px,transparent_1px)] bg-[size:24px_24px] font-['Space_Mono',monospace]">
        
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/45 z-40 lg:hidden" 
            onClick={() => setSidebarOpen(false)} 
          />
        )}

        {/* Sidebar */}
        <aside className={`w-[260px] shrink-0 bg-white border-r-[3px] border-[#111] flex flex-col fixed inset-y-0 left-0 z-50 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none ${sidebarOpen ? 'translate-x-0 shadow-[6px_0_0_#111]' : '-translate-x-full shadow-none'}`}>
          
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-[1.25rem] pb-[1rem] border-b-[3px] border-[#111] bg-[#ffed00]">
            <div className="flex items-center gap-[0.6rem] font-['Unbounded',sans-serif] text-[1.1rem] font-black uppercase text-[#111] tracking-[-0.01em]">
              <div className="w-[36px] h-[36px] bg-[#111] text-[#ffed00] flex items-center justify-center border-2 border-[#111]">
                <Calendar size={18} />
              </div>
              EventHub
            </div>
            <button className="bg-[#111] border-2 border-[#111] text-white w-[32px] h-[32px] flex items-center justify-center cursor-pointer transition-transform duration-100 hover:scale-110 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X size={18} />
            </button>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 py-[1rem] px-[0.75rem] flex flex-col gap-[0.4rem] overflow-y-auto">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `flex items-center gap-[0.75rem] py-[0.65rem] px-[0.9rem] text-[0.78rem] font-bold uppercase tracking-[0.06em] no-underline border-[2.5px] transition-all duration-100 hover:-translate-x-[2px] hover:-translate-y-[2px] ${isActive ? 'bg-[#111] border-[#111] text-[#ffed00] shadow-[3px_3px_0_#555]' : 'text-[#333] border-transparent hover:bg-[#f5f0e8] hover:border-[#111] hover:text-[#111] hover:shadow-[3px_3px_0_#111]'}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={17} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="border-t-[3px] border-[#111] py-[1rem] px-[1.25rem] flex flex-col gap-[0.75rem]">
            <div className="flex items-center gap-[0.75rem] p-[0.75rem] border-[2.5px] border-[#111] bg-[#f5f0e8]">
              <div className="w-[38px] h-[38px] bg-[#111] text-[#ffed00] font-['Unbounded',sans-serif] text-[1rem] font-black flex items-center justify-center shrink-0 border-2 border-[#111]">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-[0.78rem] font-bold text-[#111] m-0 whitespace-nowrap overflow-hidden text-ellipsis">{user?.name}</p>
                <p className="text-[0.65rem] text-[#666] mt-[0.1rem] mb-0 tracking-[0.05em]">{user?.nim}</p>
              </div>
            </div>
            <button className="flex items-center justify-center gap-[0.5rem] w-full p-[0.6rem] font-['Space_Mono',monospace] text-[0.72rem] font-bold uppercase tracking-[0.08em] bg-white text-[#111] border-[2.5px] border-[#111] cursor-pointer shadow-[3px_3px_0_#111] transition-all duration-100 hover:bg-[#ff3b3b] hover:text-white hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[5px_5px_0_#111]" onClick={handleLogout}>
              <LogOut size={15} />
              <span>Keluar</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 bg-white border-b-[3px] border-[#111] flex items-center justify-between py-[0.75rem] px-[1.5rem] shadow-[0_3px_0_#111]">
            <button className="bg-[#111] border-[2.5px] border-[#111] text-[#ffed00] w-[38px] h-[38px] flex items-center justify-center cursor-pointer transition-all duration-100 shadow-[3px_3px_0_#555] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[5px_5px_0_#555] lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu size={19} />
            </button>
            <div className="flex items-center gap-[0.75rem] ml-auto">
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.07em] text-[#111] bg-[#ffed00] border-2 border-[#111] py-[0.3rem] px-[0.85rem]">
                Selamat datang, {user?.name || 'Guest'}
              </span>
            </div>
          </header>
          
          <div className="flex-1 py-[2rem] px-[1.5rem] overflow-y-auto">{children}</div>
        </main>
      </div>
    </>
  );
};

export default Layout;