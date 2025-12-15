import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Activity, AlertTriangle, Calendar } from 'lucide-react';

const Dashboard = ({ onClose }) => {
    return (
        <div className="absolute inset-0 z-40 bg-warm-50 flex flex-col overflow-hidden">
            <header className="p-4 bg-white shadow-sm flex justify-between items-center">
                <h2 className="font-bold text-teal-800 flex items-center gap-2">
                    <Activity className="w-5 h-5" /> Wellness Dashboard
                </h2>
                <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-800">Close</button>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">

                {/* Mood Trend (Simulated Chart) */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-bold text-gray-600 mb-4 flex items-center gap-2">
                        <BarChart className="w-4 h-4" /> Mood Trend (Last 7 Days)
                    </h3>
                    <div className="h-32 flex items-end justify-between px-2 gap-2">
                        {[40, 60, 30, 80, 50, 70, 90].map((h, i) => (
                            <div key={i} className="w-full bg-teal-100 rounded-t-sm relative group">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    className="absolute bottom-0 w-full bg-teal-500 rounded-t-sm"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-400">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

                {/* Crisis Log */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-bold text-red-600 mb-4 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" /> Crisis Alerts
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                            <span className="text-xs font-mono text-red-400 mt-1">Today</span>
                            <div>
                                <p className="text-sm font-medium text-gray-800">Trigger: "I want to die"</p>
                                <p className="text-xs text-gray-500">Action: Helplines Shown</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CBT History */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-bold text-purple-600 mb-4 flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> CBT Exercise History
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex justify-between border-b pb-2">
                            <span>5-Min Breathing</span>
                            <span className="text-green-500">Completed</span>
                        </li>
                        <li className="flex justify-between border-b pb-2">
                            <span>Negative Thought Challenge</span>
                            <span className="text-orange-500">In Progress</span>
                        </li>
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
