import { useEffect, useState } from 'react';
import { Calendar, Tags, Mic2, TrendingUp } from 'lucide-react';
import api from '../lib/api';

interface Stats {
  events: number;
  categories: number;
  pembicara: number;
  upcoming: number;
}

const DashboardPage = () => {
  const [stats, setStats] = useState<Stats>({ events: 0, categories: 0, pembicara: 0, upcoming: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [evRes, catRes, spkRes] = await Promise.all([
          api.get('/events'),
          api.get('/categories'),
          api.get('/pembicara'),
        ]);
        const upcoming = evRes.data.filter((e: { status: string }) => e.status === 'upcoming').length;
        setStats({
          events: evRes.data.length,
          categories: catRes.data.length,
          pembicara: spkRes.data.length,
          upcoming,
        });
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { label: 'Total Event', value: stats.events, icon: Calendar, color: '#ff5c00', bg: '#fff7ed' },
    { label: 'Kategori', value: stats.categories, icon: Tags, color: '#0047ff', bg: '#eff3ff' },
    { label: 'Pembicara', value: stats.pembicara, icon: Mic2, color: '#d600aa', bg: '#fdf0f9' },
    { label: 'Upcoming', value: stats.upcoming, icon: TrendingUp, color: '#00a800', bg: '#f0fdf0' },
  ];

  return (
    <div className="min-h-full bg-[#f5f0e8] bg-[radial-gradient(#c9c0b0_1px,transparent_1px)] bg-[size:24px_24px] p-6 font-mono lg:p-10">
      
      {/* Header */}
      <div className="mb-10 flex max-w-4xl items-center gap-6 border-4 border-black bg-[#ffed00] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="h-5 w-5 shrink-0 rotate-45 border-2 border-black bg-black" />
        <div>
          <h1 className="font-sans text-3xl font-black uppercase leading-none tracking-tighter text-black sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-gray-800">
            Selamat datang di Event Management System
          </p>
        </div>
      </div>

      {/* Loading & Stats Grid */}
      {loading ? (
        <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div 
              key={i} 
              className="h-[148px] animate-pulse border-4 border-black bg-gray-300 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]" 
            />
          ))}
        </div>
      ) : (
        <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ label, value, icon: Icon, color, bg }) => (
            <div
              key={label}
              style={{ backgroundColor: bg }}
              className="group relative flex cursor-default flex-col gap-4 overflow-hidden border-4 border-black p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-all duration-150 ease-in-out hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              {/* Corner Triangle Decoration */}
              <div className="absolute right-0 top-0 h-0 w-0 border-l-[28px] border-t-[28px] border-l-transparent border-t-black" />
              
              <div
                style={{ backgroundColor: color }}
                className="flex h-12 w-12 items-center justify-center border-[3px] border-black text-white"
              >
                <Icon size={24} className="stroke-[2.5]" />
              </div>
              
              <div className="flex flex-col gap-1">
                <span className="font-sans text-4xl font-black leading-none text-black">
                  {value}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      
    </div>
  );
};

export default DashboardPage;