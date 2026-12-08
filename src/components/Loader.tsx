import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import logoLight from '../assets/lugu-removebg-preview.png';
import logoDark from '../assets/lugu-dark-removebg-preview.png';

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);
  const { theme } = useTheme();
  const logoSrc = theme === 'dark' ? logoDark : logoLight;

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 450);
    const removeTimer = setTimeout(() => setRemoved(true), 800);
    return () => { clearTimeout(timer); clearTimeout(removeTimer); };
  }, []);

  if (removed) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-white dark:bg-[#050810] transition-opacity duration-300 ${hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="flex flex-col items-center">
        <div className="relative">
          <div className="absolute -inset-8 bg-ops-blue/20 rounded-full blur-3xl animate-pulse-slow" />
          <img src={logoSrc} alt="Opsloom" className="relative h-20 w-auto mb-5" />
        </div>
        <div className="loader-ring" />
        <p className="mt-4 text-xs font-medium text-slate-600 dark:text-slate-300 tracking-wide">Loading Opsloom</p>
      </div>
    </div>
  );
}
