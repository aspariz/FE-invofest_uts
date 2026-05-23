import { Mail, MapPin, Phone, GraduationCap } from 'lucide-react';

const BiodataPage = () => {
  return (
    <>
      {/* Import Font Neobrutalism */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Unbounded:wght@700;900&display=swap');
        `}
      </style>

      <div className="font-['Space_Mono',monospace] bg-[#f5f0e8] bg-[radial-gradient(#c9c0b0_1px,transparent_1px)] bg-size-[24px_24px] min-h-screen py-10 px-6">
        <div className="max-w-205 mx-auto">

          {/* Header */}
          <header className="bg-[#ffed00] border-[3px] border-[#111] shadow-[6px_6px_0_#111] py-5 px-7 mb-7 flex items-center gap-4">
            <div className="w-4 h-4 bg-[#111] rotate-45 shrink-0" />
            <div>
              <h1 className="font-['Unbounded',sans-serif] text-[1.6rem] font-black uppercase text-[#111] m-0 leading-none">
                Biodata Mahasiswa
              </h1>
              <p className="mt-[0.3rem] mb-0 text-[0.7rem] uppercase tracking-widest text-[#333]">
                Profil pembuat website
              </p>
            </div>
          </header>

          <main>
            {/* Profil Utama */}
            <section className="border-[3px] border-[#111] bg-white shadow-[6px_6px_0_#111] p-7 mb-6 flex flex-col sm:flex-row gap-7 items-center sm:items-start text-center sm:text-left">
              <div className="w-22 h-22 bg-[#111] text-[#ffed00] border-[3px] border-[#111] flex items-center justify-center font-['Unbounded',sans-serif] text-[2.6rem] font-black shrink-0">
                M
              </div>
              <div>
                <h2 className="font-['Unbounded',sans-serif] text-[1.2rem] font-black text-[#111] m-0 mb-[0.4rem] uppercase">
                  Muhammad Azfa Rizanta
                </h2>
                <p className="text-[0.72rem] text-[#555] uppercase tracking-[0.07em] m-0 mb-[0.2rem]">
                  NIM: 24090061 · D-4 Teknik Informatika
                </p>
                <p className="text-[0.72rem] text-[#555] uppercase tracking-[0.07em] m-0 mb-[0.2rem]">
                  Universitas Harkat Negeri
                </p>

                <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-3 text-[0.72rem] text-[#333]">
                  <span className="flex items-center gap-1.25 border-2 border-[#111] py-1 px-[0.6rem] bg-[#f5f0e8] transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#111]">
                    <Mail size={14} /> azfa@gmail.com
                  </span>
                  <span className="flex items-center gap-1.25 border-2 border-[#111] py-1 px-[0.6rem] bg-[#f5f0e8] transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#111]">
                    <MapPin size={14} /> Tegal, Jawa Tengah
                  </span>
                  <span className="flex items-center gap-1.25 border-2 border-[#111] py-1 px-[0.6rem] bg-[#f5f0e8] transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#111]">
                    <Phone size={14} /> 089898675743
                  </span>
                </div>

                <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-3 text-[0.72rem]">
                  <a
                    href="https://github.com/aspariz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.25 border-2 border-[#111] py-1 px-[0.6rem] bg-[#111] text-white no-underline transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#111]"
                  >
                    <span className="font-bold">GitHub</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Informasi Akademik */}
            <section className="mb-6">
              <h3 className="flex items-center gap-3 font-['Unbounded',sans-serif] text-[0.8rem] font-bold uppercase tracking-[0.07em] text-[#111] bg-[#b8f0a0] border-[3px] border-[#111] shadow-[4px_4px_0_#111] py-[0.6rem] px-4 mb-4 w-fit">
                <GraduationCap size={18} /> Informasi Akademik
              </h3>
              <ul className="list-none p-0 m-0 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3">
                <li className="border-[2.5px] border-[#111] bg-white shadow-[4px_4px_0_#111] py-[0.85rem] px-4 flex flex-col gap-1 transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
                  <span className="text-[0.65rem] uppercase tracking-[0.09em] text-[#777]">Nama Lengkap</span>
                  <strong className="text-[0.88rem] font-bold text-[#111]">Muhammad Azfa Rizanta</strong>
                </li>
                <li className="border-[2.5px] border-[#111] bg-white shadow-[4px_4px_0_#111] py-[0.85rem] px-4 flex flex-col gap-1 transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
                  <span className="text-[0.65rem] uppercase tracking-[0.09em] text-[#777]">NIM</span>
                  <strong className="text-[0.88rem] font-bold text-[#111]">24090061</strong>
                </li>
                <li className="border-[2.5px] border-[#111] bg-white shadow-[4px_4px_0_#111] py-[0.85rem] px-4 flex flex-col gap-1 transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
                  <span className="text-[0.65rem] uppercase tracking-[0.09em] text-[#777]">Program Studi</span>
                  <strong className="text-[0.88rem] font-bold text-[#111]">D-4 Teknik Informatika</strong>
                </li>
                <li className="border-[2.5px] border-[#111] bg-white shadow-[4px_4px_0_#111] py-[0.85rem] px-4 flex flex-col gap-1 transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
                  <span className="text-[0.65rem] uppercase tracking-[0.09em] text-[#777]">Fakultas</span>
                  <strong className="text-[0.88rem] font-bold text-[#111]">Sekolah Vokasi</strong>
                </li>
                <li className="border-[2.5px] border-[#111] bg-white shadow-[4px_4px_0_#111] py-[0.85rem] px-4 flex flex-col gap-1 transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
                  <span className="text-[0.65rem] uppercase tracking-[0.09em] text-[#777]">Angkatan</span>
                  <strong className="text-[0.88rem] font-bold text-[#111]">2024</strong>
                </li>
                <li className="border-[2.5px] border-[#111] bg-white shadow-[4px_4px_0_#111] py-[0.85rem] px-4 flex flex-col gap-1 transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
                  <span className="text-[0.65rem] uppercase tracking-[0.09em] text-[#777]">Status</span>
                  <strong className="text-[0.88rem] font-bold text-[#111]">
                    <span className="inline-block bg-[#b8f0a0] border-2 border-[#111] py-[0.1rem] px-2 text-[0.78rem] font-bold text-[#111]">
                      Aktif
                    </span>
                  </strong>
                </li>
                <li className="border-[2.5px] border-[#111] bg-white shadow-[4px_4px_0_#111] py-[0.85rem] px-4 flex flex-col gap-1 transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
                  <span className="text-[0.65rem] uppercase tracking-[0.09em] text-[#777]">Kampus</span>
                  <strong className="text-[0.88rem] font-bold text-[#111]">Kampus Mataram – Tegal</strong>
                </li>
              </ul>
            </section>

          </main>
        </div>
      </div>
    </>
  );
};

export default BiodataPage;