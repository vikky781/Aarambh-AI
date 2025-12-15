import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowRight } from 'lucide-react';

const Landing = ({ onStart }) => {
    return (
        <div className="h-full flex flex-col justify-between p-8 relative overflow-hidden text-center">
            {/* Background Decor */}
            <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[70%] bg-teal-50 rounded-b-[50%] z-0"></div>

            {/* Content */}
            <div className="z-10 flex-1 flex flex-col items-center justify-center space-y-10">

                {/* Breathing Animation Logo */}
                <div className="relative flex items-center justify-center">
                    <div className="w-48 h-48 bg-teal-100 rounded-full animate-breathe absolute opacity-50"></div>
                    <div className="w-32 h-32 bg-teal-200 rounded-full flex items-center justify-center shadow-lg animate-pulse-slow">
                        <span className="text-4xl">🌿</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <h1 className="text-4xl font-bold text-teal-800 tracking-tight">
                        Aarambh
                    </h1>
                    <p className="text-gray-600 text-lg max-w-xs mx-auto leading-relaxed">
                        Your Safe Space to Speak,<br /> in <span className="text-teal-600 font-semibold">Hindi</span> or <span className="text-teal-600 font-semibold">English</span>.
                    </p>
                </div>

                {/* Buttons */}
                <div className="w-full space-y-4 pt-4">
                    <button
                        onClick={() => onStart('hi')}
                        className="w-full py-4 bg-white border-2 border-teal-100 rounded-xl shadow-sm hover:border-teal-400 hover:shadow-md transition-all flex items-center justify-between px-6 group"
                    >
                        <div className="text-left">
                            <span className="block text-lg font-bold text-gray-800">हिंदी में बात करें</span>
                            <span className="text-xs text-gray-500">Start in Hindi</span>
                        </div>
                        <ArrowRight className="text-teal-400 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                        onClick={() => onStart('en')}
                        className="w-full py-4 bg-teal-600 text-white rounded-xl shadow-lg hover:bg-teal-700 hover:shadow-xl transition-all flex items-center justify-between px-6 group"
                    >
                        <div className="text-left">
                            <span className="block text-lg font-bold">Start in English</span>
                            <span className="text-xs text-teal-100">Global Experience</span>
                        </div>
                        <ArrowRight className="text-white group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Privacy Note */}
            <div className="z-10 pt-6">
                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                    <Shield className="w-3 h-3" />
                    <span>Your conversations never leave your device.</span>
                </div>
            </div>
        </div>
    );
};

export default Landing;
