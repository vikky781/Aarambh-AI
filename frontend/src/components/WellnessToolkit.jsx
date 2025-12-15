import React from 'react';
import { motion } from 'framer-motion';
import { X, Wind, BookOpen, Smile } from 'lucide-react';

const WellnessToolkit = ({ onClose }) => {
    return (
        <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="absolute inset-0 z-40 bg-white flex flex-col"
        >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-teal-50/50">
                <span className="font-bold text-teal-800 flex items-center gap-2"><Smile className="w-5 h-5" /> Wellness Toolkit</span>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-400" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">

                {/* Mood Tracker */}
                <section>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">How are you feeling?</h4>
                    <div className="flex justify-between bg-gray-50 p-4 rounded-xl border border-gray-100">
                        {['😞', '😕', '😐', '🙂', '😊'].map((emoji, i) => (
                            <button key={i} className="text-2xl hover:scale-125 transition-transform">{emoji}</button>
                        ))}
                    </div>
                </section>

                {/* Quick Exercises */}
                <section className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Quick Relief</h4>

                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="p-3 bg-white rounded-full text-blue-500"><Wind className="w-6 h-6" /></div>
                        <div>
                            <h5 className="font-bold text-gray-800">5-Min Breathing</h5>
                            <p className="text-xs text-gray-500 mt-1">Calm your nervous system with box breathing.</p>
                        </div>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-100 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="p-3 bg-white rounded-full text-purple-500"><BookOpen className="w-6 h-6" /></div>
                        <div>
                            <h5 className="font-bold text-gray-800">Academic Reset</h5>
                            <p className="text-xs text-gray-500 mt-1">Overwhelmed by exams? Let's break it down.</p>
                        </div>
                    </div>
                </section>
            </div>
        </motion.div>
    );
};

export default WellnessToolkit;
