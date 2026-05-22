import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Calendar, Eye, EyeOff, Lock, Hash } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [nim, setNim] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await login(nim, password);
      toast.success('Login berhasil! Selamat datang.');
      navigate('/dashboard');
    } catch (err: unknown) {
      toast.error((err as Error).message || 'Login gagal');
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-[#FF90E8] bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:20px_20px] p-5 font-['Space_Grotesk',system-ui,sans-serif]">
        
        {/* Login Card */}
        <div className="w-full max-w-[420px] bg-white border-4 border-black shadow-[12px_12px_0px_#000] py-8 px-6 flex flex-col gap-6">
          
          {/* Header */}
          <div className="text-center flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-[#FFE600] border-4 border-black shadow-[4px_4px_0px_#000] flex items-center justify-center text-black">
              <Calendar size={36} strokeWidth={2.5} />
            </div>
            <h1 className="m-0 text-[32px] font-black tracking-[-1px] text-black uppercase">
              invofest
            </h1>
            <p className="m-0 text-[15px] font-bold text-[#444] bg-[#00E5FF] py-1 px-3 border-2 border-black">
              Event Management System
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block font-extrabold mb-2 text-black text-[14px] uppercase">
                NIM
              </label>
              <div className="flex items-center border-[3px] border-black bg-white shadow-[4px_4px_0px_#000] transition-all duration-200 px-3 focus-within:bg-[#E0FFFF] focus-within:shadow-[6px_6px_0px_#000] focus-within:-translate-x-[2px] focus-within:-translate-y-[2px]">
                <Hash size={18} strokeWidth={2.5} className="text-black mr-2" />
                <input
                  type="text"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="Masukkan NIM Anda"
                  required
                  autoComplete="username"
                  className="flex-1 py-[14px] px-0 border-none bg-transparent font-inherit text-[15px] font-semibold text-black focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-extrabold mb-2 text-black text-[14px] uppercase">
                Password
              </label>
              <div className="flex items-center border-[3px] border-black bg-white shadow-[4px_4px_0px_#000] transition-all duration-200 px-3 focus-within:bg-[#E0FFFF] focus-within:shadow-[6px_6px_0px_#000] focus-within:-translate-x-[2px] focus-within:-translate-y-[2px]">
                <Lock size={18} strokeWidth={2.5} className="text-black mr-2" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan Password"
                  required
                  autoComplete="current-password"
                  className="flex-1 py-[14px] px-0 border-none bg-transparent font-inherit text-[15px] font-semibold text-black focus:outline-none"
                />
                <button
                  type="button"
                  className="bg-transparent border-none cursor-pointer p-1 flex items-center justify-center text-black hover:text-[#FF4949]"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <EyeOff size={18} strokeWidth={2.5} /> : <Eye size={18} strokeWidth={2.5} />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="mt-2.5 w-full bg-[#00E5FF] text-black font-black text-[16px] uppercase p-4 border-4 border-black shadow-[6px_6px_0px_#000] cursor-pointer transition-all duration-100 flex justify-center items-center active:translate-x-[6px] active:translate-y-[6px] active:shadow-none disabled:bg-[#ccc] disabled:cursor-not-allowed disabled:translate-x-[6px] disabled:translate-y-[6px] disabled:shadow-none"
            >
              {isLoading ? (
                <span className="inline-block w-5 h-5 border-[3px] border-black border-t-white rounded-full animate-spin" />
              ) : (
                'Masuk'
              )}
            </button>
          </form>

          {/* Hint */}
          <p className="m-0 p-3 bg-[#f4f4f4] border-[3px] border-dashed border-black text-[13px] text-center font-semibold text-[#333]">
            <strong className="text-black font-black bg-[#FFE600] py-0.5 px-1.5 border border-black mr-1">
              24090061
            </strong> 
            <strong className="text-black font-black bg-[#FFE600] py-0.5 px-1.5 border border-black">
              password123
            </strong>
          </p>
        </div>
      </div>
    </>
  );
};

export default LoginPage;