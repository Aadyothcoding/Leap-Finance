import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Home, Calendar, Zap, Trophy, Bell, Search, Menu, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
    const location = useLocation();

    // Navigation Items
    const navItems = [
        { name: 'Home', icon: Home, path: '/' },
        { name: 'Schedule', icon: Calendar, path: '/schedule' },
        { name: 'Focus', icon: Zap, path: '/focus', highlight: true },
        { name: 'Rewards', icon: Trophy, path: '/rewards' },
    ];

    return (
        <div className="flex bg-surface-light min-h-screen font-sans text-gray-900">
            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-100 h-screen sticky top-0 z-50 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
                <div className="p-8 flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-leap-blue-600 to-leap-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-200/50">
                        L
                    </div>
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">LeapSync</span>
                </div>

                <nav className="flex-1 px-6 space-y-2 mt-4">
                    <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive
                                    ? 'bg-leap-blue-50 text-leap-blue-700 font-semibold shadow-sm'
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNavDesktop"
                                            className="absolute inset-0 bg-leap-blue-50 rounded-xl"
                                            initial={false}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                    <item.icon className={`w-5 h-5 relative z-10 transition-transform group-hover:scale-110 ${isActive ? 'text-leap-blue-600' : ''}`} />
                                    <span className="relative z-10">{item.name}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-6 border-t border-gray-100">
                    <div className="flex items-center p-3.5 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-100 cursor-pointer hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300 group">
                        <div className="relative">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aadyoth" alt="User" className="w-10 h-10 rounded-full bg-white border-2 border-white shadow-sm group-hover:scale-105 transition-transform" />
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-bold text-gray-900">Aadyoth S.</p>
                            <p className="text-xs text-gray-500 group-hover:text-leap-blue-600 transition-colors">Free Plan</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 md:pl-0 relative bg-surface-light">
                {/* Top Header (Mobile & Desktop) */}
                <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm">
                    <div className="md:hidden flex items-center space-x-2">
                        <div className="w-8 h-8 bg-leap-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">L</div>
                        <h1 className="text-lg font-bold text-gray-900">LeapSync</h1>
                    </div>

                    <div className="hidden md:flex items-center space-x-4 flex-1 max-w-xl">
                        <div className="relative w-full group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-leap-blue-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search for study groups, exams..."
                                className="w-full bg-gray-100/50 border border-transparent hover:bg-white hover:border-gray-200 focus:bg-white focus:border-leap-blue-200 focus:ring-4 focus:ring-leap-blue-500/10 rounded-2xl py-2.5 pl-10 pr-4 text-sm transition-all duration-300"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-auto">
                        <button className="p-2.5 text-gray-500 hover:bg-gray-100 hover:text-leap-blue-600 rounded-full transition-all relative group">
                            <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                        </button>
                        <button className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-full transition-colors md:hidden">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 md:pb-0 scroll-smooth">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10, scale: 0.99 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.99 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="h-full"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            {/* Bottom Navigation (Mobile) - Glassmorphism */}
            <nav className="md:hidden fixed bottom-6 left-4 right-4 bg-white/90 backdrop-blur-lg border border-white/20 rounded-2xl p-2 z-50 flex justify-between items-center shadow-[0_8px_32px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex flex-1 flex-col items-center justify-center py-2 relative transition-all duration-300 rounded-xl ${item.highlight
                                ? ''
                                : isActive ? 'text-leap-blue-600 bg-blue-50/50' : 'text-gray-400 hover:text-gray-600'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            item.highlight ? (
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                                    <div className="w-14 h-14 bg-gradient-to-tr from-leap-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/30 border-4 border-surface-light transform transition-transform hover:scale-110 active:scale-95">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <item.icon className={`w-6 h-6 mb-0.5 transition-transform ${isActive ? 'scale-110' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
                                    <span className="text-[10px] font-medium">{item.name}</span>
                                </>
                            )
                        )}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default Layout;
