
import React, { useState } from 'react';

interface LoginModalProps {
    onLogin: (email: string, pass: string) => void;
    onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onLogin, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin(email, password);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
            <div className="w-full max-w-md bg-[#080808] border border-white/10 p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-16 -mt-16"></div>

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">Admin Portal</h2>
                    <p className="text-gray-500 text-[10px] uppercase tracking-[0.3em]">Access restricted to owner</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black border border-white/10 p-4 text-sm focus:border-white transition-colors outline-none"
                            placeholder="e.g. owner@eye.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Security Key</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black border border-white/10 p-4 text-sm focus:border-white transition-colors outline-none"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs hover:bg-gray-200 transition-colors"
                    >
                        Enter Gateway
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full text-[10px] uppercase tracking-[0.2em] text-gray-600 hover:text-gray-400 mt-2"
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginModal;
