import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Calendar, MapPin, Users, Clock } from 'lucide-react';
import api from '../lib/api';
import { Event, CategoryEvent, Pembicara } from '../types';
import toast from 'react-hot-toast';

const STATUS_COLORS: Record<string, string> = {
  upcoming: '#6366f1', // Indigo
  ongoing: '#10b981',  // Emerald
  completed: '#6b7280', // Gray
  cancelled: '#ef4444', // Red
};
const STATUS_LABELS: Record<string, string> = {
  upcoming: 'Akan Datang',
  ongoing: 'Berlangsung',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
};

const defaultForm = {
  title: '', description: '', date: '', time: '', location: '',
  capacity: '', status: 'upcoming', imageUrl: '', categoryId: '', pembicaraId: '',
};

const EventsPage = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [categories, setCategories] = useState<CategoryEvent[]>([]);
  const [pembicara, setPembicara] = useState<Pembicara[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState<Event | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [evRes, catRes, spkRes] = await Promise.all([
        api.get('/events'), api.get('/categories'), api.get('/pembicara'),
      ]);
      setEvents(evRes.data);
      setCategories(catRes.data);
      setPembicara(spkRes.data);
    } catch {
      toast.error('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const openAdd = () => { setEditItem(null); setForm(defaultForm); setModal(true); };
  
  const openEdit = (ev: Event) => {
    setEditItem(ev);
    setForm({
      title: ev.title, description: ev.description || '',
      date: ev.date.split('T')[0], time: ev.time, location: ev.location,
      capacity: String(ev.capacity), status: ev.status, imageUrl: ev.imageUrl || '',
      categoryId: String(ev.categoryId), pembicaraId: String(ev.pembicaraId),
    });
    setModal(true);
  };
  
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/events/${editItem.id}`, form);
        toast.success('Event berhasil diperbarui');
      } else {
        await api.post('/events', form);
        toast.success('Event berhasil ditambahkan');
      }
      closeModal();
      fetchAll();
    } catch {
      toast.error('Gagal menyimpan event');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Hapus event "${title}"?`)) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success('Event berhasil dihapus');
      fetchAll();
    } catch {
      toast.error('Gagal menghapus event');
    }
  };

  return (
    <>
      <div className="w-full">
        {/* Page Header */}
        <div className="flex justify-between items-center bg-white border-4 border-black p-5 px-6 mb-6 shadow-[6px_6px_0px_#000] flex-wrap gap-4">
          <div>
            <h1 className="m-0 text-[28px] font-black text-black uppercase tracking-[-1px]">
              Event
            </h1>
            <p className="mt-1 mb-0 text-[15px] font-semibold text-[#444]">
              Kelola semua event
            </p>
          </div>
          <button 
            className="inline-flex items-center gap-2 bg-[#00E5FF] text-black font-extrabold text-[15px] py-3 px-5 border-[3px] border-black shadow-[4px_4px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none" 
            onClick={openAdd}
          >
            <Plus size={20} strokeWidth={3} /> Tambah Event
          </button>
        </div>

        {/* Table Content */}
        {loading ? (
          <div className="h-[300px] bg-[repeating-linear-gradient(-45deg,#f0f0f0,#f0f0f0_10px,#e0e0e0_10px,#e0e0e0_20px)] border-4 border-black shadow-[6px_6px_0px_#000]" />
        ) : (
          <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">#</th>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">Judul Event</th>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">Kategori</th>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">Pembicara</th>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">Tanggal</th>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">Lokasi</th>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">Status</th>
                  <th className="border-[3px] border-black p-4 text-left text-black align-top bg-[#FF90E8] font-black text-[14px] uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white text-[14px]">
                      <div className="flex flex-col items-center py-10 px-5 bg-[#f4f4f4] text-center font-bold">
                        <Calendar size={48} strokeWidth={2} />
                        <p className="mt-3">Belum ada event.</p>
                      </div>
                    </td>
                  </tr>
                ) : events.map((ev, i) => (
                  <tr key={ev.id}>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">{i + 1}</td>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">
                      <strong className="text-[16px] font-extrabold">{ev.title}</strong>
                      {ev.capacity > 0 && (
                        <div className="flex items-center gap-[6px] text-[12px] text-[#555] mt-[6px] font-bold">
                          <Users size={14} strokeWidth={2.5} /> {ev.capacity} peserta
                        </div>
                      )}
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">
                      <span 
                        className="inline-block border-2 border-black py-1 px-2.5 text-[12px] font-extrabold shadow-[2px_2px_0px_#000] uppercase whitespace-nowrap" 
                        style={{ 
                          background: ev.category?.color || '#fff',
                          color: '#fff',
                          textShadow: '1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000'
                        }}
                      >
                        {ev.category?.name}
                      </span>
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">{ev.pembicara?.name}</td>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">
                      <div className="flex items-center gap-[6px] font-extrabold text-black">
                        <Calendar size={14} strokeWidth={2.5} /> {new Date(ev.date).toLocaleDateString('id-ID')}
                      </div>
                      <div className="flex items-center gap-[6px] text-[12px] text-[#555] mt-[6px] font-bold">
                        <Clock size={14} strokeWidth={2.5} /> {ev.time}
                      </div>
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">
                      <div className="flex items-center gap-[6px] text-[12px] text-[#555] font-bold mt-0">
                        <MapPin size={14} strokeWidth={2.5} /> {ev.location}
                      </div>
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">
                      <span 
                        className="inline-block border-2 border-black py-1 px-2.5 text-[12px] font-extrabold shadow-[2px_2px_0px_#000] uppercase whitespace-nowrap" 
                        style={{ 
                          background: STATUS_COLORS[ev.status],
                          color: '#fff',
                          textShadow: '1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000'
                        }}
                      >
                        {STATUS_LABELS[ev.status]}
                      </span>
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black align-top font-semibold bg-white text-[14px]">
                      <div className="flex gap-2 flex-wrap">
                        <button 
                          className="inline-flex items-center justify-center p-2 bg-[#FFE600] text-black border-[3px] border-black shadow-[3px_3px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                          onClick={() => openEdit(ev)}
                        >
                          <Pencil size={18} strokeWidth={2.5} />
                        </button>
                        <button 
                          className="inline-flex items-center justify-center p-2 bg-[#FF4949] text-black border-[3px] border-black shadow-[3px_3px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                          onClick={() => handleDelete(ev.id, ev.title)}
                        >
                          <Trash2 size={18} strokeWidth={2.5} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal */}
        {modal && (
          <div className="fixed inset-0 bg-black/70 flex justify-center items-start z-[100] py-10 px-5 overflow-y-auto" onClick={closeModal}>
            <div className="bg-white w-full max-w-[800px] border-4 border-black shadow-[8px_8px_0px_#000] flex flex-col m-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-5 border-b-4 border-black bg-[#FFE600] sticky top-0 z-10">
                <h2 className="m-0 text-[22px] font-black uppercase">
                  {editItem ? 'Edit Event' : 'Tambah Event'}
                </h2>
                <button 
                  className="bg-[#FF4949] border-[3px] border-black shadow-[3px_3px_0px_#000] p-1 cursor-pointer transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                  onClick={closeModal}
                >
                  <X size={20} strokeWidth={3} color="#fff" />
                </button>
              </div>
              <form onSubmit={handleSave} className="p-6 flex flex-col gap-5">
                <div>
                  <label className="block font-extrabold mb-2 text-black">Judul Event *</label>
                  <input 
                    type="text" 
                    value={form.title} 
                    onChange={(e) => setForm({ ...form, title: e.target.value })} 
                    placeholder="Judul event" 
                    required 
                    className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                  />
                </div>
                
                <div className="flex gap-5 flex-wrap">
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Kategori *</label>
                    <select 
                      value={form.categoryId} 
                      onChange={(e) => setForm({ ...form, categoryId: e.target.value })} 
                      required
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    >
                      <option value="">-- Pilih Kategori --</option>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Pembicara *</label>
                    <select 
                      value={form.pembicaraId} 
                      onChange={(e) => setForm({ ...form, pembicaraId: e.target.value })} 
                      required
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    >
                      <option value="">-- Pilih Pembicara --</option>
                      {pembicara.map((p) => <option key={p.id} value={p.id}>{p.name} - {p.title}</option>)}
                    </select>
                  </div>
                </div>

                <div className="flex gap-5 flex-wrap">
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Tanggal *</label>
                    <input 
                      type="date" 
                      value={form.date} 
                      onChange={(e) => setForm({ ...form, date: e.target.value })} 
                      required 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Waktu *</label>
                    <input 
                      type="time" 
                      value={form.time} 
                      onChange={(e) => setForm({ ...form, time: e.target.value })} 
                      required 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                </div>

                <div className="flex gap-5 flex-wrap">
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Lokasi *</label>
                    <input 
                      type="text" 
                      value={form.location} 
                      onChange={(e) => setForm({ ...form, location: e.target.value })} 
                      placeholder="Auditorium, Zoom, ..." 
                      required 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Kapasitas</label>
                    <input 
                      type="number" 
                      value={form.capacity} 
                      onChange={(e) => setForm({ ...form, capacity: e.target.value })} 
                      placeholder="0 = unlimited" 
                      min="0" 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                </div>

                <div className="flex gap-5 flex-wrap">
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Status</label>
                    <select 
                      value={form.status} 
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    >
                      <option value="upcoming">Akan Datang</option>
                      <option value="ongoing">Berlangsung</option>
                      <option value="completed">Selesai</option>
                      <option value="cancelled">Dibatalkan</option>
                    </select>
                  </div>
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">URL Gambar</label>
                    <input 
                      type="url" 
                      value={form.imageUrl} 
                      onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} 
                      placeholder="https://..." 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-extrabold mb-2 text-black">Deskripsi</label>
                  <textarea 
                    value={form.description} 
                    onChange={(e) => setForm({ ...form, description: e.target.value })} 
                    placeholder="Deskripsi event..." 
                    rows={4} 
                    className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                  />
                </div>

                <div className="flex justify-end gap-3 mt-2.5 pt-5 border-t-[3px] border-dashed border-black">
                  <button 
                    type="button" 
                    className="bg-white border-[3px] border-black py-3 px-5 font-extrabold cursor-pointer shadow-[4px_4px_0px_#000] transition-all duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none" 
                    onClick={closeModal}
                  >
                    Batal
                  </button>
                  <button 
                    type="submit" 
                    disabled={saving}
                    className="inline-flex items-center gap-2 bg-[#00E5FF] text-black font-extrabold text-[15px] py-3 px-5 border-[3px] border-black shadow-[4px_4px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none disabled:bg-[#ccc] disabled:cursor-not-allowed disabled:translate-x-1 disabled:translate-y-1 disabled:shadow-none" 
                  >
                    {saving ? 'Menyimpan...' : editItem ? 'Simpan Perubahan' : 'Tambah Event'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default EventsPage;