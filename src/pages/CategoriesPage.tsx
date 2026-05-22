import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Tags } from 'lucide-react';
import api from '../lib/api';
import { CategoryEvent } from '../types';
import toast from 'react-hot-toast';

const defaultForm = { name: '', description: '', color: '#6366f1' };

const CategoriesPage = () => {
  const [categories, setCategories] = useState<CategoryEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState<CategoryEvent | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch {
      toast.error('Gagal memuat data kategori');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const openAdd = () => {
    setEditItem(null);
    setForm(defaultForm);
    setModal(true);
  };

  const openEdit = (cat: CategoryEvent) => {
    setEditItem(cat);
    setForm({ name: cat.name, description: cat.description || '', color: cat.color });
    setModal(true);
  };

  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/categories/${editItem.id}`, form);
        toast.success('Kategori berhasil diperbarui');
      } else {
        await api.post('/categories', form);
        toast.success('Kategori berhasil ditambahkan');
      }
      closeModal();
      fetchCategories();
    } catch {
      toast.error('Gagal menyimpan kategori');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Hapus kategori "${name}"?`)) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Kategori berhasil dihapus');
      fetchCategories();
    } catch {
      toast.error('Gagal menghapus kategori');
    }
  };

  return (
    <>
      <div className="w-full">
        {/* Page Header */}
        <div className="flex justify-between items-center bg-white border-4 border-black p-5 px-6 mb-6 shadow-[6px_6px_0px_#000] flex-wrap gap-4">
          <div>
            <h1 className="m-0 text-[28px] font-black text-black uppercase tracking-[-1px]">
              Kategori Event
            </h1>
            <p className="mt-1 mb-0 text-[15px] font-semibold text-[#444]">
              Kelola kategori untuk event Anda
            </p>
          </div>
          <button 
            className="inline-flex items-center gap-2 bg-[#00E5FF] text-black font-extrabold text-[15px] py-3 px-5 border-[3px] border-black shadow-[4px_4px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none" 
            onClick={openAdd}
          >
            <Plus size={20} strokeWidth={3} /> Tambah Kategori
          </button>
        </div>

        {loading ? (
          <div className="h-[300px] bg-[repeating-linear-gradient(-45deg,#f0f0f0,#f0f0f0_10px,#e0e0e0_10px,#e0e0e0_20px)] border-4 border-black shadow-[6px_6px_0px_#000]" />
        ) : (
          <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border-[3px] border-black p-4 text-left text-black bg-[#FF90E8] font-black text-[15px] uppercase">#</th>
                  <th className="border-[3px] border-black p-4 text-left text-black bg-[#FF90E8] font-black text-[15px] uppercase">Warna</th>
                  <th className="border-[3px] border-black p-4 text-left text-black bg-[#FF90E8] font-black text-[15px] uppercase">Nama Kategori</th>
                  <th className="border-[3px] border-black p-4 text-left text-black bg-[#FF90E8] font-black text-[15px] uppercase">Deskripsi</th>
                  <th className="border-[3px] border-black p-4 text-left text-black bg-[#FF90E8] font-black text-[15px] uppercase">Jumlah Event</th>
                  <th className="border-[3px] border-black p-4 text-left text-black bg-[#FF90E8] font-black text-[15px] uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white">
                      <div className="flex flex-col items-center py-10 px-5 bg-[#f4f4f4] text-center font-bold">
                        <Tags size={48} strokeWidth={2} />
                        <p className="mt-3">Belum ada kategori. Tambahkan yang pertama!</p>
                      </div>
                    </td>
                  </tr>
                ) : categories.map((cat, i) => (
                  <tr key={cat.id}>
                    <td className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white">{i + 1}</td>
                    <td className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white">
                      <span className="inline-block w-6 h-6 border-[3px] border-black shadow-[2px_2px_0px_#000]" style={{ background: cat.color }} />
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white">
                      <strong>{cat.name}</strong>
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white">
                      {cat.description || '-'}
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white">
                      <span className="inline-block bg-[#FFE600] border-2 border-black py-1 px-2.5 text-[13px] font-extrabold shadow-[2px_2px_0px_#000]">
                        {cat._count?.events || 0} event
                      </span>
                    </td>
                    <td className="border-[3px] border-black p-4 text-left text-black font-semibold bg-white">
                      <div className="flex gap-2.5">
                        <button 
                          className="inline-flex items-center justify-center p-2 bg-[#FFE600] text-black border-[3px] border-black shadow-[3px_3px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                          onClick={() => openEdit(cat)}
                        >
                          <Pencil size={18} strokeWidth={2.5} />
                        </button>
                        <button 
                          className="inline-flex items-center justify-center p-2 bg-[#FF4949] text-black border-[3px] border-black shadow-[3px_3px_0px_#000] cursor-pointer transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" 
                          onClick={() => handleDelete(cat.id, cat.name)}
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
          <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-[100] p-5" onClick={closeModal}>
            <div className="bg-white w-full max-w-[500px] border-4 border-black shadow-[8px_8px_0px_#000] flex flex-col" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-5 border-b-4 border-black bg-[#FFE600]">
                <h2 className="m-0 text-[22px] font-black uppercase">
                  {editItem ? 'Edit Kategori' : 'Tambah Kategori'}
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
                  <label className="block font-extrabold mb-2 text-black">Nama Kategori *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Contoh: Seminar, Workshop, ..."
                    required
                    className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                  />
                </div>
                <div>
                  <label className="block font-extrabold mb-2 text-black">Deskripsi</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Deskripsi kategori (opsional)"
                    rows={3}
                    className="w-full p-3 border-[3px] border-black bg-white text-[15px] font-semibold shadow-[3px_3px_0px_#000] transition-all duration-200 focus:outline-none focus:bg-[#E0FFFF] focus:shadow-[5px_5px_0px_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]"
                  />
                </div>
                <div>
                  <label className="block font-extrabold mb-2 text-black">Warna</label>
                  <div className="flex items-center gap-[15px]">
                    <input
                      type="color"
                      value={form.color}
                      onChange={(e) => setForm({ ...form, color: e.target.value })}
                      className="w-[60px] h-[40px] p-0 border-[3px] border-black shadow-[3px_3px_0px_#000] cursor-pointer"
                    />
                    <span 
                      className="py-2 px-4 border-[3px] border-black font-extrabold shadow-[3px_3px_0px_#000]" 
                      style={{ 
                        background: form.color, 
                        color: '#fff', 
                        textShadow: '1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000' 
                      }}
                    >
                      {form.color}
                    </span>
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-2.5">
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
                    {saving ? 'Menyimpan...' : editItem ? 'Simpan Perubahan' : 'Tambah'}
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

export default CategoriesPage;