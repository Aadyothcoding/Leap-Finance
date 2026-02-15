import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Mic, Video, LogOut, MessageSquare, Maximize2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FocusRoom = () => {
    const navigate = useNavigate();
    const [timer, setTimer] = useState(1500); // 25 mins
    const [isActive, setIsActive] = useState(true);
    const [count, setCount] = useState(433);

    // Timer Effect
    useEffect(() => {
        let interval = null;
        if (isActive && timer > 0) {
            interval = setInterval(() => setTimer((t) => t - 1), 1000);
        } else if (timer === 0) {
            setIsActive(false);
            navigate('/rewards');
        }
        return () => clearInterval(interval);
    }, [isActive, timer, navigate]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const endSession = () => {
        if (window.confirm("Are you sure you want to end? Your streak might be affected.")) {
            navigate('/rewards');
        }
    }

    return (
        <div className="fixed inset-0 bg-slate-900 text-white z-50 flex flex-col">
            {/* Immersive Header */}
            <div className="flex justify-between items-center p-6 bg-slate-900/50 backdrop-blur-md absolute top-0 left-0 right-0 z-20">
                <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-red-400 uppercase tracking-widest">Live Focus</p>
                        <p className="text-xs text-slate-400">IELTS Prep - Speaking...</p>
                    </div>
                </div>
                <div className="flex items-center space-x-2 bg-slate-800/80 px-4 py-1.5 rounded-full border border-slate-700/50">
                    <Users className="w-3 h-3 text-slate-400" />
                    <span className="text-sm font-bold tabular-nums">{count}</span>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center relative">
                {/* Background Ambience */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-leap-blue-900/20 rounded-full blur-[100px] animate-pulse-slow"></div>
                </div>

                {/* Timer Component */}
                <div className="relative z-10 mb-12">
                    <svg className="w-72 h-72 transform -rotate-90">
                        {/* Track */}
                        <circle cx="144" cy="144" r="135" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-800" />
                        {/* Progress */}
                        <circle
                            cx="144"
                            cy="144"
                            r="135"
                            stroke="currentColor"
                            strokeWidth="6"
                            fill="transparent"
                            className="text-leap-blue-500 transition-all duration-1000 ease-linear shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            strokeDasharray={2 * Math.PI * 135}
                            strokeDashoffset={2 * Math.PI * 135 * (1 - timer / 1500)}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-7xl font-mono font-bold tracking-tighterTab tabular-nums animate-float">{formatTime(timer)}</span>
                        <span className="text-slate-400 text-sm font-medium tracking-widest uppercase mt-4">Deep Work</span>
                    </div>
                </div>

                {/* Avatar Grid */}
                <div className="w-full max-w-md px-6 mb-8">
                    <div className="flex justify-center -space-x-4">
                        {[1, 2, 3, 4, 5].map(i => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="w-14 h-14 rounded-full border-4 border-slate-900 bg-slate-800 overflow-hidden shadow-lg relative group cursor-pointer"
                            >
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=peer${i}`} alt="Peer" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    User {i} • Speaking
                                </div>
                            </motion.div>
                        ))}
                        <div className="w-14 h-14 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-slate-400 font-bold shadow-lg z-0 text-xs">
                            +400
                        </div>
                    </div>
                    <p className="text-center text-slate-500 text-xs mt-4">You are studying with 433 others.</p>
                </div>
            </div>

            {/* Footer Controls */}
            <div className="bg-slate-800/50 backdrop-blur-md border-t border-slate-700/50 p-6 pb-8 md:pb-6">
                <div className="flex items-center justify-center space-x-6 max-w-md mx-auto">
                    <ControlBtn icon={Mic} />
                    <ControlBtn icon={Video} />
                    <button
                        onClick={endSession}
                        className="h-14 px-8 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-2xl font-bold transition-all active:scale-95 flex items-center space-x-2"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>End Session</span>
                    </button>
                    <ControlBtn icon={MessageSquare} badge="3" />
                    <ControlBtn icon={Maximize2} />
                </div>
            </div>
        </div>
    );
};

const ControlBtn = ({ icon: Icon, badge }) => (
    <button className="w-14 h-14 rounded-2xl bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors relative">
        <Icon className="w-6 h-6" />
        {badge && (
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-leap-blue-500 rounded-full border-2 border-slate-700"></span>
        )}
    </button>
);

export default FocusRoom;
