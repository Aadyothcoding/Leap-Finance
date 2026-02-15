import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, ArrowRight, Zap, Target, BookOpen, Quote, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [liveCount, setLiveCount] = useState(432);

    useEffect(() => {
        const interval = setInterval(() => {
            setLiveCount(prev => prev + (Math.random() > 0.5 ? 1 : -1));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                        Good Afternoon, Aadyoth! ☀️
                    </h1>
                    <p className="text-gray-500 mt-1 flex items-center">
                        <Zap className="w-4 h-4 text-orange-500 mr-1 fill-current" />
                        You're on a <span className="font-bold text-gray-900 mx-1">5-day streak</span>. Keep the momentum going!
                    </p>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="hidden md:block text-right">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Next Goal</p>
                        <p className="text-sm font-semibold text-gray-900">Vocabulary Quiz</p>
                    </div>
                    <Link to="/focus" className="inline-flex items-center px-6 py-3 bg-leap-blue-600 text-white rounded-2xl hover:bg-leap-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5">
                        <Zap className="w-4 h-4 mr-2 fill-current" />
                        <span className="font-semibold">Quick Focus Session</span>
                    </Link>
                </div>
            </motion.div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                {/* Live Focus Card (Span 8) */}
                <motion.div
                    whileHover={{ scale: 1.005 }}
                    className="col-span-1 md:col-span-8 bg-gradient-to-br from-indigo-600 to-leap-blue-600 rounded-[2rem] p-1 shadow-2xl shadow-blue-200/50"
                >
                    <div className="bg-white/10 backdrop-blur-sm rounded-[1.9rem] p-6 md:p-8 h-full relative overflow-hidden text-white border border-white/20">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between relative z-10 h-full">
                            <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-4">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                    <span className="font-bold text-white/90 text-sm tracking-wide bg-white/10 px-2 py-0.5 rounded-full border border-white/10">LIVE NOW</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-2">Virtual Library</h2>
                                <div className="flex items-baseline space-x-2 mb-6">
                                    <span className="text-5xl font-bold tracking-tighter">{liveCount}</span>
                                    <span className="text-indigo-100 font-medium">students focusing</span>
                                </div>

                                <div className="flex items-center space-x-4">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="w-10 h-10 rounded-full border-2 border-indigo-500 bg-indigo-800 overflow-hidden">
                                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="User" />
                                            </div>
                                        ))}
                                        <div className="w-10 h-10 rounded-full border-2 border-indigo-500 bg-indigo-900/80 backdrop-blur flex items-center justify-center text-xs text-white font-bold">
                                            +400
                                        </div>
                                    </div>
                                    <span className="text-sm text-indigo-100">Join your friends</span>
                                </div>
                            </div>

                            <div className="mt-8 md:mt-0 md:ml-8 w-full md:w-auto">
                                <div className="bg-black/20 backdrop-blur-md p-5 rounded-2xl border border-white/10 mb-4 w-full md:w-64">
                                    <p className="text-xs text-indigo-200 font-bold uppercase tracking-wider mb-2">🔥 Trending Topic</p>
                                    <p className="text-sm font-medium text-white">Most students are practicing <span className="text-orange-300 font-bold">Speaking Task 2</span> right now.</p>
                                </div>
                                <Link
                                    to="/focus"
                                    className="w-full py-4 bg-white text-leap-blue-600 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-gray-50 transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
                                >
                                    <span>Join Room</span>
                                    <ArrowRight className="w-5 h-5 ml-1" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Cards Column (Span 4) */}
                <div className="col-span-1 md:col-span-4 space-y-4 md:space-y-6 flex flex-col">

                    {/* Exam Countdown */}
                    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100/50 relative overflow-hidden flex-1 group hover:border-leap-blue-100 transition-colors">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-leap-blue-600">
                                    <Calendar className="w-6 h-6" />
                                </div>
                                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Primary Goal</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">IELTS Exam</h3>
                            <div className="flex items-end space-x-2 mb-4">
                                <span className="text-4xl font-bold text-gray-900 tracking-tight">24</span>
                                <span className="text-gray-500 font-medium mb-1.5">days remaining</span>
                            </div>
                            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-leap-blue-500 to-leap-blue-400 h-full rounded-full w-[65%] shadow-[0_0_10px_rgba(37,99,235,0.3)]"></div>
                            </div>
                            <p className="text-xs text-gray-400 mt-2 text-right">65% Prepared</p>
                        </div>
                    </div>

                    {/* Daily Quote */}
                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-[2rem] border border-orange-100 relative">
                        <Quote className="w-10 h-10 text-orange-200 absolute top-4 right-6" />
                        <p className="text-orange-900 font-medium italic relative z-10 leading-relaxed">
                            "The only way to do great work is to love what you do."
                        </p>
                        <p className="text-xs text-orange-400 font-bold mt-3 uppercase tracking-wider">— Steve Jobs</p>
                    </div>
                </div>
            </div>

            {/* Two Column Layout for Bottom Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Recommended Tasks */}
                <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-bold text-xl text-gray-900">Recommended for you</h2>
                        <button className="text-sm text-leap-blue-600 font-bold hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { title: "Vocabulary Flashcards", time: "10 mins", icon: BookOpen, color: "bg-blue-50 text-blue-600 ring-blue-100" },
                            { title: "Mock Speaking Test", time: "15 mins", icon: MicIcon, color: "bg-orange-50 text-orange-600 ring-orange-100" },
                            { title: "Listening Exercise", time: "20 mins", icon: HeadphonesIcon, color: "bg-purple-50 text-purple-600 ring-purple-100" }
                        ].map((task, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 bg-surface-light rounded-2xl border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-lg hover:shadow-gray-100 transition-all cursor-pointer group">
                                <div className="flex items-center space-x-4">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${task.color} ring-4 transition-all group-hover:scale-105`}>
                                        <task.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 group-hover:text-leap-blue-600 transition-colors">{task.title}</h3>
                                        <p className="text-sm text-gray-500 font-medium">{task.time} • Moderate</p>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-leap-blue-600 group-hover:text-white group-hover:border-transparent transition-all">
                                    <ArrowRight className="w-5 h-5" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekly Leaderboard */}
                <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-2">
                            <TrendingUp className="w-6 h-6 text-green-500" />
                            <h2 className="font-bold text-xl text-gray-900">Top Students</h2>
                        </div>
                        <span className="text-xs font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full">Weekly</span>
                    </div>

                    <div className="space-y-4">
                        {[
                            { name: "Priya S.", hours: "12.5 hrs", avatar: "Priya", rank: 1 },
                            { name: "Rahul K.", hours: "11.2 hrs", avatar: "Rahul", rank: 2 },
                            { name: "You", hours: "10.8 hrs", avatar: "Aadyoth", rank: 3 },
                            { name: "Sarah M.", hours: "9.5 hrs", avatar: "Sarah", rank: 4 },
                        ].map((user, idx) => (
                            <div key={idx} className={`flex items-center justify-between p-3 rounded-2xl ${user.name === 'You' ? 'bg-leap-blue-50 border border-leap-blue-100' : ''}`}>
                                <div className="flex items-center space-x-4">
                                    <span className={`w-6 text-center font-bold ${idx < 3 ? 'text-gray-900' : 'text-gray-400'}`}>#{user.rank}</span>
                                    <div className="flex items-center space-x-3">
                                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`} alt={user.name} className="w-10 h-10 rounded-full bg-gray-100" />
                                        <span className={`font-bold ${user.name === 'You' ? 'text-leap-blue-700' : 'text-gray-700'}`}>{user.name}</span>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <span className="font-bold text-gray-900">{user.hours}</span>
                                    {idx === 0 && <span className="ml-2 text-xl">👑</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

// Helper icons
const MicIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></svg>
)
const HeadphonesIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 14v-3a9 9 0 0 1 18 0v3" /><path d="M2 19h3a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H2a2 2 0 0 0-2 2v4a1 1 0 0 0 2 2z" /><path d="M22 19h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h3a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2z" /></svg>
)

export default Dashboard;
