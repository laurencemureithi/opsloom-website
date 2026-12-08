import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logoLight from '../assets/lugu-removebg-preview.png';
import logoDark from '../assets/lugu-dark-removebg-preview.png';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Industries', path: '/industries' },
  { label: 'Case Studies', path: '/case-studies' },
  { label: 'Videos', path: '/videos' },
  { label: 'Insights', path: '/insights' },
  { label: 'Resources', path: '/resources' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const logoSrc = theme === 'dark' ? logoDark : logoLight;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-sm py-1.5 sm:py-2'
          : 'bg-white/95 dark:bg-[#050810]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 py-2'
      }`}
    >
      <nav className="container-max section-padding flex items-center justify-between gap-4 sm:gap-6">
        {/* Logo — 33% larger */}
        <Link to="/" className="flex items-center shrink-0 group py-0.5">
          <img
            src={logoSrc}
            alt="Opsloom"
            className="h-14 sm:h-16 w-auto transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-200"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/book-a-demo" className="btn-glow text-sm">
            Book a Demo
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="lg:hidden flex items-center gap-1.5 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all duration-200"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="p-2.5 rounded-xl text-slate-950 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all duration-200"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] sm:top-[80px] bottom-0 bg-white/95 dark:bg-[#050810]/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 overflow-y-auto animate-fade-down z-50">
          <div className="section-padding py-6 flex flex-col gap-1.5 pb-24">
            {navItems.map((item, i) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 animate-fade-up ${
                  location.pathname === item.path
                    ? 'bg-ops-blue/10 text-ops-blue dark:text-[#60A5FA]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/book-a-demo" className="btn-glow mt-4">
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
