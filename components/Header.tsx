
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LoginModal from './LoginModal';

interface HeaderProps {
  isSubscribed: boolean;
  onSubscribe: () => void;
}

const Header: React.FC<HeaderProps> = ({ isSubscribed, onSubscribe }) => {
  const location = useLocation();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const logoClickCount = React.useRef(0);

  const navItems = [
    { label: 'Articles', path: '/articles' },
    { label: 'Consultation', path: '/consultation' },
  ];

  const handleLogoClick = () => {
    logoClickCount.current += 1;
    if (logoClickCount.current >= 3) {
      setIsLoginOpen(true);
      logoClickCount.current = 0;
    }
    // Reset counter after 1.5 seconds of inactivity
    setTimeout(() => { logoClickCount.current = 0; }, 1500);
  };

  const handleLogin = (email: string, pass: string) => {
    if (email === 'sorianoavegail31@gmail.com' && pass === '042774') {
      onSubscribe(); // Grants full access
      setIsLoginOpen(false);
    } else {
      alert("Unauthorized Access. The gateway remains closed.");
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div
            onClick={handleLogoClick}
            className="cursor-pointer group flex items-center space-x-2"
          >
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center transition-transform group-hover:scale-110">
              <div className="w-2 h-2 rounded-full bg-white"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase">eye <span className="text-sm font-light opacity-50">by ThUMBS</span></span>
          </div>

          <nav className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium tracking-widest uppercase transition-colors hover:text-white ${location.pathname === item.path ? 'text-white' : 'text-gray-400'
                  }`}
              >
                {item.label}
              </Link>
            ))}

            {isSubscribed ? (
              <div className="flex items-center space-x-2">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
                  {location.pathname.includes('articles') ? 'Owner Access' : 'Member'}
                </span>
              </div>
            ) : (
              <Link
                to="/subscribe"
                className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
              >
                Subscribe
              </Link>
            )}
          </nav>

          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </header>

      {isLoginOpen && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => setIsLoginOpen(false)}
        />
      )}
    </>
  );
};

export default Header;
