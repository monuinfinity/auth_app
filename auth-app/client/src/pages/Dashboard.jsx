import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col bg-white">
            <div className="wanderon-bg"></div>
            
            <nav className="border-b border-slate-100 relative z-20 bg-white/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="logo-icon w-8 h-8"></div>
                        <span className="text-xl font-black tracking-tight text-slate-900">
                            WANDER<span className="text-wanderon-blue">ON</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-bold text-slate-700">{user?.username}</span>
                        </div>
                        <button 
                            onClick={logout}
                            className="text-sm font-bold text-slate-500 hover:text-red-500 transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </nav>

            <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-12 relative z-10">
                <div className="animate-stagger space-y-12">
                    {/* Header Section */}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl text-slate-900">Adventure <br/><span className="text-wanderon-blue font-black italic">Awaits</span></h1>
                        <p className="text-slate-500 max-w-lg font-medium">Welcome to your personal travel dashboard. Here you can manage your identity, security, and trip configurations.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="brand-card group hover:shadow-2xl hover:shadow-wanderon-blue/5 transition-all">
                            <div className="w-12 h-12 bg-slate-50 rounded-2xl mb-6 flex items-center justify-center group-hover:bg-wanderon-blue/10 transition-colors">
                                <svg className="w-6 h-6 text-wanderon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            </div>
                            <h3 className="text-slate-900 text-lg mb-4">Identity Profile</h3>
                            <div className="space-y-4">
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <label className="block text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">User Name</label>
                                    <p className="text-slate-900 font-bold">{user?.username}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <label className="block text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Registered Email</label>
                                    <p className="text-slate-900 font-medium text-sm truncate">{user?.email}</p>
                                </div>
                            </div>
                        </div>

                        

                        
                    </div>

        
                </div>
            </main>

            <footer className="p-8 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                &copy; 2026 Wanderon Technologies Ltd.
            </footer>
        </div>
    );
};

export default Dashboard;


