import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Flame, Clock, Calendar as CalendarIcon, ChevronLeft, ChevronRight, MoreHorizontal, MapPin } from 'lucide-react';

const Schedule = () => {
    return (
        <div className="bg-surface-light min-h-screen">
            {/* Calendar Header - Sticky */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-xl z-30 px-6 py-4 border-b border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-6 max-w-3xl mx-auto">
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Your Schedule</h2>
                    <div className="flex items-center space-x-3 bg-gray-50 p-1 rounded-xl border border-gray-100">
                        <button className="p-1.5 rounded-lg hover:bg-white hover:shadow-sm text-gray-500 transition-all"><ChevronLeft className="w-5 h-5" /></button>
                        <span className="font-semibold text-gray-900 text-sm px-2">Today, Feb 15</span>
                        <button className="p-1.5 rounded-lg hover:bg-white hover:shadow-sm text-gray-500 transition-all"><ChevronRight className="w-5 h-5" /></button>
                    </div>
                </div>
                {/* Days Row */}
                <div className="flex justify-between md:justify-start md:gap-3 max-w-3xl mx-auto overflow-x-auto pb-2 scrollbar-hide">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                        <button key={i} className={`flex flex-col items-center justify-center min-w-[3.5rem] h-16 rounded-2xl transition-all duration-300 ${i === 3 ? 'bg-leap-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105' : 'text-gray-400 hover:bg-white hover:shadow-md hover:text-gray-600'}`}>
                            <span className="text-xs font-semibold mb-1 opacity-80">{day}</span>
                            <span className="text-lg font-bold">{12 + i}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="p-6 pb-32 max-w-3xl mx-auto relative min-h-[800px]">
                {/* Current Time Indicator Line */}
                <div className="absolute left-0 right-0 top-[450px] z-20 flex items-center pointer-events-none">
                    <div className="w-[74px] text-right text-xs font-bold text-red-500 pr-4">NOW</div>
                    <div className="flex-1 h-px bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-red-500 -ml-1"></div>
                </div>

                {/* Timeline Bar */}
                <div className="absolute left-[68px] top-6 bottom-0 w-0.5 bg-gray-100"></div>

                <div className="space-y-8">
                    <TimelineItem time="09:00" title="College Classes" subtitle="Lecture Hall A • Prof. Sharma" duration="9:00 AM - 4:00 PM" busy icon={MapPin} />
                    <TimelineItem time="16:00" title="Commute" subtitle="Bus Route 42" duration="4:00 PM - 5:30 PM" busy />

                    {/* Free Slot - Highlighted */}
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{ type: "spring", bounce: 0.4 }}
                        className="flex items-start group relative z-10"
                    >
                        <div className="flex flex-col items-center w-16 mr-4 z-10 pt-1">
                            <span className="text-sm font-bold text-green-600 mb-1">18:00</span>
                            <div className="w-4 h-4 rounded-full bg-green-500 border-4 border-white shadow-[0_0_0_2px_rgba(34,197,94,0.3)]"></div>
                        </div>
                        <div className="flex-1 bg-gradient-to-br from-white to-green-50/50 p-6 rounded-[1.5rem] border border-green-100 shadow-lg shadow-green-100/50 relative overflow-hidden transition-transform group-hover:scale-[1.01]">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/10 rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center space-x-2 bg-green-100/80 backdrop-blur px-3 py-1 rounded-full border border-green-200">
                                        <span className="flex h-2 w-2 relative">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                        </span>
                                        <h3 className="font-bold text-green-800 text-xs uppercase tracking-wide">Free Slot Found</h3>
                                    </div>
                                    <span className="bg-white shadow-sm text-gray-500 p-1 rounded-lg border border-gray-100 hover:text-gray-900 cursor-pointer">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </span>
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">Study Session Opportunity</h3>
                                    <p className="text-sm text-green-700 font-medium flex items-center">
                                        <Clock className="w-4 h-4 mr-1.5" />
                                        6:00 PM - 7:00 PM
                                    </p>
                                </div>

                                <div className="bg-white/60 rounded-xl p-4 mb-5 backdrop-blur-sm border border-green-100/50">
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Your energy levels are usually high at this time. We recommend a <span className="font-bold text-gray-900">Speaking Exercise</span> to boost your streak.
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <Link
                                        to="/focus"
                                        className="flex-1 py-3.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:shadow-green-300 flex items-center justify-center space-x-2 transition-all hover:-translate-y-0.5 active:scale-95 active:translate-y-0"
                                    >
                                        <Flame className="w-5 h-5 fill-white text-white" />
                                        <span>Sync & Start</span>
                                    </Link>
                                    <button className="px-4 py-3.5 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                                        Skip
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <TimelineItem time="20:00" title="Dinner & Relax" duration="8:00 PM - 9:00 PM" busy />
                </div>
            </div>
        </div>
    );
};

const TimelineItem = ({ time, title, subtitle, duration, busy, icon: Icon }) => (
    <div className={`flex items-start group ${busy ? 'opacity-60 grayscale-[0.5]' : ''}`}>
        <div className="flex flex-col items-center w-16 mr-4 z-10 pt-1">
            <span className="text-sm font-semibold text-gray-400 mb-1">{time}</span>
            <div className="w-3 h-3 rounded-full bg-gray-200 border-2 border-white ring-4 ring-gray-50"></div>
        </div>
        <div className="flex-1 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{title}</h3>
                    {subtitle && <p className="text-sm text-gray-500 mb-2 font-medium">{subtitle}</p>}
                </div>
                {Icon && <Icon className="w-5 h-5 text-gray-300" />}
            </div>
            <div className="flex items-center text-xs font-semibold text-gray-400 bg-gray-50 inline-flex px-2 py-1 rounded-md mt-1">
                <Clock className="w-3 h-3 mr-1.5" />
                {duration}
            </div>
        </div>
    </div>
);

export default Schedule;
