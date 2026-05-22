import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Mic2 } from 'lucide-react';
import api from '../lib/api';
import { Pembicara } from '../types';
import toast from 'react-hot-toast';

const defaultForm = { name: '', title: '', expertise: '', email: '', phone: '', bio: '', photoUrl: '' };

const PembicaraPage = () => {
  const [pembicara, setPembicara] = useState<Pembicara[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState<Pembicara | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const fetchPembicara = async () => {
    setLoading(true);
    try {
      const res = await api.get('/pembicara');
      setPembicara(res.data);
    } catch {
      toast.error('Gagal memuat data pembicara');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPembicara(); }, []);

  const openAdd = () => { setEditItem(null); setForm(defaultForm); setModal(true); };
  
  const openEdit = (p: Pembicara) => {
    setEditItem(p);
    setForm({ name: p.name, title: p.title, expertise: p.expertise, email: p.email || '', phone: p.phone || '', bio: p.bio || '', photoUrl: p.photoUrl || '' });
    setModal(true);
  };
  
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/pembicara/${editItem.id}`, form);
        toast.success('Pembicara berhasil diperbarui');
      } else {
        await api.post('/pembicara', form);
        toast.success('Pembicara berhasil ditambahkan');
      }
      closeModal();
      fetchPembicara();
    } catch {
      toast.error('Gagal menyimpan pembicara');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Hapus pembicara "${name}"?`)) return;
    try {
      await api.delete(`/pembicara/${id}`);
      toast.success('Pembicara berhasil dihapus');
      fetchPembicara();
    } catch {
      toast.error('Gagal menghapus pembicara');
    }
  };

  return (
    <>
      <div className="w-full">
        {/* Page Header */}
        <div className="flex justify-between items-center bg-white border-4 border-black p-5 px-6 mb-6 shadow-[6px_6px_0px_#000] flex-wrap gap-4">
          <div>
            <h1 className="m-0 text-[28px] font-black text-black uppercase tracking-[-1px]">
              Pembicara
            </h1>
            <p className="mt-1 mb-0 text-[15px] font-semibold text-[#444]">
              Kelola data pembicara event
            </p>
          </div>
          <button 
            className="inline-flex items-center gap-2 bg-[#00E5FF] text-black font-extrabold text-[15px] py-3 px-5 border-[3px] border-black shadow-[4px_4px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none" 
            onClick={openAdd}
          >
            <Plus size={20} strokeWidth={3} /> Tambah Pembicara
          </button>
        </div>

        {loading ? (
          <div className="h-[400px] bg-[repeating-linear-gradient(-45deg,#f0f0f0,#f0f0f0_10px,#e0e0e0_10px,#e0e0e0_20px)] border-4 border-black shadow-[6px_6px_0px_#000]" />
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
            {pembicara.length === 0 ? (
              <div className="col-span-full flex flex-col items-center py-[60px] px-5 bg-white border-4 border-black shadow-[6px_6px_0px_#000] text-center font-extrabold text-[18px]">
                <Mic2 size={48} strokeWidth={2} />
                <p className="mt-4">Belum ada pembicara. Tambahkan yang pertama!</p>
              </div>
            ) : pembicara.map((p) => (
              <div key={p.id} className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-5 flex flex-col relative transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000]">
                <div className="w-20 h-20 border-4 border-black shadow-[4px_4px_0px_#000] rounded-none bg-[#FF90E8] mb-4 flex items-center justify-center overflow-hidden text-[32px] font-black text-black uppercase">
                  {p.photoUrl ? (
                    <img src={p.photoUrl} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <span>{p.name.charAt(0)}</span>
                  )}
                </div>
                <div className="flex-1 mb-4">
                  <h3 className="m-0 mb-1 text-[20px] font-black text-black uppercase">{p.name}</h3>
                  <p className="m-0 mb-2 text-[14px] font-extrabold text-[#FF4949]">{p.title}</p>
                  <p className="m-0 mb-3 text-[14px] font-bold text-[#333] bg-[#E0FFFF] py-1 px-2 border-2 border-black inline-block">
                    {p.expertise}
                  </p>
                  {p.email && <p className="m-0 mb-1 text-[13px] font-semibold text-[#444] flex items-center gap-1.5">📧 {p.email}</p>}
                  {p.phone && <p className="m-0 mb-1 text-[13px] font-semibold text-[#444] flex items-center gap-1.5">📱 {p.phone}</p>}
                  <span className="inline-block bg-[#FFE600] border-2 border-black py-1 px-2.5 text-[12px] font-extrabold shadow-[2px_2px_0px_#000] mt-3 text-black uppercase">
                    {p._count?.events || 0} event
                  </span>
                </div>
                <div className="flex gap-2.5 mt-auto border-t-[3px] border-dashed border-black pt-4">
                  <button 
                    className="flex-1 inline-flex items-center justify-center p-2.5 bg-[#FFE600] text-black border-[3px] border-black shadow-[3px_3px_0px_#000] cursor-pointer transition-all duration-100 font-extrabold active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                    onClick={() => openEdit(p)}
                  >
                    <Pencil size={18} strokeWidth={2.5} />
                  </button>
                  <button 
                    className="flex-1 inline-flex items-center justify-center p-2.5 bg-[#FF4949] text-black border-[3px] border-black shadow-[3px_3px_0px_#000] cursor-pointer transition-all duration-100 font-extrabold active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                    onClick={() => handleDelete(p.id, p.name)}
                  >
                    <Trash2 size={18} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {modal && (
          <div className="fixed inset-0 bg-black/70 flex justify-center items-start z-[100] py-10 px-5 overflow-y-auto" onClick={closeModal}>
            <div className="bg-white w-full max-w-[650px] border-4 border-black shadow-[8px_8px_0px_#000] flex flex-col m-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-5 border-b-4 border-black bg-[#FFE600] sticky top-0 z-10">
                <h2 className="m-0 text-[22px] font-black uppercase">
                  {editItem ? 'Edit Pembicara' : 'Tambah Pembicara'}
                </h2>
                <button 
                  className="bg-[#FF4949] border-[3px] border-black shadow-[3px_3px_0px_#000] p-1 cursor-pointer transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                  onClick={closeModal}
                >
                  <X size={20} strokeWidth={3} color="#fff" />
                </button>
              </div>
              <form onSubmit={handleSave} className="p-6 flex flex-col gap-5">
                <div className="flex gap-5 flex-wrap">
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Nama Lengkap *</label>
                    <input 
                      type="text" 
                      value={form.name} 
                      onChange={(e) => setForm({ ...form, name: e.target.value })} 
                      placeholder="Nama pembicara" 
                      required 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Jabatan/Gelar *</label>
                    <input 
                      type="text" 
                      value={form.title} 
                      onChange={(e) => setForm({ ...form, title: e.target.value })} 
                      placeholder="Dr., Prof., S.Kom., ..." 
                      required 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block font-extrabold mb-2 text-black">Keahlian/Bidang *</label>
                  <input 
                    type="text" 
                    value={form.expertise} 
                    onChange={(e) => setForm({ ...form, expertise: e.target.value })} 
                    placeholder="Artificial Intelligence, Web Development, ..." 
                    required 
                    className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                  />
                </div>
                
                <div className="flex gap-5 flex-wrap">
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Email</label>
                    <input 
                      type="email" 
                      value={form.email} 
                      onChange={(e) => setForm({ ...form, email: e.target.value })} 
                      placeholder="email@example.com" 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                  <div className="flex-1 min-w-[250px]">
                    <label className="block font-extrabold mb-2 text-black">Telepon</label>
                    <input 
                      type="text" 
                      value={form.phone} 
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} 
                      placeholder="08xx-xxxx-xxxx" 
                      className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block font-extrabold mb-2 text-black">Foto URL</label>
                  <input 
                    type="url" 
                    value={form.photoUrl} 
                    onChange={(e) => setForm({ ...form, photoUrl: e.target.value })} 
                    placeholder="https://..." 
                    className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold text-black shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                  />
                </div>
                
                <div>
                  <label className="block font-extrabold mb-2 text-black">Biografi</label>
                  <textarea 
                    value={form.bio} 
                    onChange={(e) => setForm({ ...form, bio: e.target.value })} 
                    placeholder="Ringkasan biografi pembicara..." 
                    rows={3} 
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
                    {saving ? 'Menyimpan...' : editItem ? 'Simpan Perubahan' : 'Tambah Pembicara'}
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

export default PembicaraPage;