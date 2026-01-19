
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-[#050505]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-2 opacity-50">
            <div className="w-6 h-6 rounded-full border border-white flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
            <span className="text-sm font-bold tracking-tighter uppercase">eye <span className="text-[10px] font-light">by ThUMBS</span></span>
          </div>
          <p className="text-xs text-gray-600 tracking-widest uppercase">© 2024 ThUMBS COLLECTIVE. <br />ALL RIGHTS RESERVED.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
          <div>
            <h5 className="text-[10px] uppercase font-bold tracking-[0.4em] mb-6 text-gray-500">Contact</h5>
            <ul className="text-xs space-y-3 font-bold uppercase tracking-widest text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Email</li>
              <li className="hover:text-white cursor-pointer transition-colors">Instagram</li>
              <li className="hover:text-white cursor-pointer transition-colors">X / Twitter</li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] uppercase font-bold tracking-[0.4em] mb-6 text-gray-500">Legal</h5>
            <ul className="text-xs space-y-3 font-bold uppercase tracking-widest text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
              <li className="hover:text-white cursor-pointer transition-colors">Cookies</li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h5 className="text-[10px] uppercase font-bold tracking-[0.4em] mb-6 text-gray-500">Newsletter</h5>
            <div className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent text-[10px] uppercase font-bold tracking-widest outline-none flex-grow placeholder:text-gray-700"
              />
              <button className="text-[10px] font-bold uppercase tracking-widest ml-4 hover:text-white transition-colors">Join</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
