import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Star, ShoppingBag, ArrowRight, Share2, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';

const Rewards = () => {

    useEffect(() => {
        // Trigger confetti
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // center confetti
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-6 md:p-12 min-h-[90vh] flex flex-col items-center justify-center max-w-2xl mx-auto">

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="text-center mb-10"
            >
                <div className="relative inline-block mb-6">
                    <div className="absolute inset-0 bg-orange-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                    <div className="w-28 h-28 bg-gradient-to-tr from-orange-50 to-orange-100 rounded-full flex items-center justify-center border-4 border-white shadow-xl relative z-10 mx-auto">
                        <Flame className="w-14 h-14 text-streak-orange fill-streak-orange animate-[bounce_2s_infinite]" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-white shadow-sm z-20">
                        Level Up!
                    </div>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">Session Complete!</h1>
                <p className="text-gray-500 text-lg font-medium">You stayed focused for <span className="text-gray-900 font-bold">25 minutes</span>.</p>
            </motion.div>

            {/* Main Reward Card */}
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="w-full bg-gray-900 text-white rounded-[2rem] p-8 shadow-2xl shadow-gray-200/50 relative overflow-hidden mb-8 transform hover:scale-[1.01] transition-transform duration-500 group"
            >
                {/* Background Effects */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-blue-600/30 transition-colors duration-500"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Current Streak</p>
                            <div className="flex items-center space-x-3">
                                <Flame className="w-8 h-8 text-orange-500 fill-orange-500 drop-shadow-lg" />
                                <span className="text-4xl font-bold tracking-tighter">5 Days</span>
                            </div>
                        </div>
                        <div className="text-right bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5">
                            <p className="text-gray-300 text-xs font-bold uppercase tracking-widest mb-1">Total XP</p>
                            <span className="text-2xl font-bold text-leap-blue-300">1,250</span>
                        </div>
                    </div>

                    {/* Progress Bar Section */}
                    <div className="mb-8 bg-black/20 rounded-2xl p-4 border border-white/5">
                        <div className="flex justify-between text-sm mb-3">
                            <span className="text-gray-300 font-medium">Progress to Voucher</span>
                            <span className="text-orange-400 font-bold flex items-center">
                                <Star className="w-3 h-3 mr-1 fill-current" />
                                80%
                            </span>
                        </div>
                        <div className="h-4 bg-gray-800 rounded-full overflow-hidden p-0.5 border border-white/5">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "80%" }}
                                transition={{ delay: 0.6, duration: 1.5, type: "spring" }}
                                className="h-full bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-500 rounded-full relative"
                            >
                                <div className="absolute inset-0 bg-white/20 animate-[pulse_2s_infinite]"></div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Reward Item Preview */}
                    <button className="w-full bg-white text-gray-900 rounded-xl p-4 flex items-center hover:bg-gray-50 transition-colors group/item">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center shrink-0 border border-gray-200">
                            <ShoppingBag className="w-6 h-6 text-gray-900" />
                        </div>
                        <div className="ml-4 text-left">
                            <p className="font-bold text-lg">₹500 Amazon Voucher</p>
                            <p className="text-xs text-gray-500 font-medium">Unlocks at 7-day streak</p>
                        </div>
                        <div className="ml-auto p-2 bg-gray-100 rounded-full text-gray-400 group-hover/item:bg-leap-blue-600 group-hover/item:text-white transition-all">
                            <ArrowRight className="w-5 h-5" />
                        </div>
                    </button>
                </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 gap-4 w-full"
            >
                <button className="flex items-center justify-center px-6 py-4 bg-white border border-gray-200 rounded-2xl text-gray-700 font-bold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm hover:shadow active:scale-95">
                    <Share2 className="w-5 h-5 mr-2" />
                    Share
                </button>
                <Link to="/" className="flex items-center justify-center px-6 py-4 bg-leap-blue-600 text-white rounded-2xl font-bold hover:bg-leap-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95">
                    <Home className="w-5 h-5 mr-2" />
                    Home
                </Link>
            </motion.div>

        </div>
    );
};

export default Rewards;
