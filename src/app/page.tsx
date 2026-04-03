'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore, Player } from '@/store/useStore';
import { motion } from 'framer-motion';
import { LogIn } from 'lucide-react';

export default function Onboarding() {
  const router = useRouter();
  const { setCurrentUser } = useStore();
  const [name, setName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mocking an OAuth + Onboarding process
    setTimeout(() => {
      const user: Player = {
        id: `user-${Math.random().toString(36).substr(2, 9)}`,
        name: name || 'Anonymous',
        jobTitle: jobTitle || 'Explorer',
        avatar: '', // You'd use the Google Auth photo URL here
        position: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      };
      
      setCurrentUser(user);
      router.push('/office');
    }, 800);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass p-10 rounded-2xl w-full max-w-md relative z-10 neon-border-primary flex flex-col gap-8"
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold neon-text-primary tracking-tighter mb-2">
            ANTI-GRAVITY
          </h1>
          <p className="text-gray-400 text-sm">Spatial Virtual Office Boilerplate</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400 uppercase tracking-wider">Display Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              placeholder="e.g. Satoshi Nakamoto"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400 uppercase tracking-wider">Job Title</label>
            <input 
              type="text" 
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              placeholder="e.g. Principal Engineer"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="mt-4 bg-white/10 hover:bg-primary hover:text-black border border-white/10 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,204,0.3)] hover:shadow-[0_0_25px_rgba(0,255,204,0.6)]"
          >
            {loading ? (
              <span className="animate-pulse">Entering Orbit...</span>
            ) : (
              <>
                <LogIn size={18} />
                <span>Continue with Google</span>
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
