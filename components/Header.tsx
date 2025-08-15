
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-slate-900/70 backdrop-blur-md p-4 sticky top-0 z-10 border-b border-slate-700">
            <div className="container mx-auto flex items-center gap-3">
                <div className="w-10 h-10 bg-violet-500 rounded-lg flex items-center justify-center shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                    </svg>
                </div>
                <h1 className="text-xl font-bold text-slate-100 tracking-tight">
                    Supabase Audio Player
                </h1>
            </div>
        </header>
    );
};

export default Header;
