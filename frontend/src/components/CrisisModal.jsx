import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, X, Heart } from 'lucide-react';

const CrisisModal = ({ show, onClose }) => {
    if (!show) return null;

    return (
        <div className="absolute inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none p-4 bg-red-900/20 backdrop-blur-sm">
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden pointer-events-auto border-t-4 border-red-500"
            >
                <div className="p-6 text-center space-y-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                        <Heart className="w-8 h-8 text-red-500 fill-current animate-pulse" />
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-gray-800">You Are Not Alone</h3>
                        <p className="text-gray-500 text-sm mt-1">We hear you, and help is available right now.</p>
                    </div>

                    <div className="space-y-3">
                        <a href="tel:9152987821" className="flex items-center justify-center w-full py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold gap-2 transition-colors">
                            <Phone className="w-4 h-4" /> Call iCall (91529 87821)
                        </a>
                        <a href="tel:9999666555" className="flex items-center justify-center w-full py-3 bg-red-50 text-red-600 rounded-xl font-semibold gap-2 border border-red-100">
                            <Phone className="w-4 h-4" /> Vandrevala (9999 666 555)
                        </a>
                    </div>
                </div>
                <button onClick={onClose} className="w-full py-3 bg-gray-50 text-gray-500 text-sm hover:bg-gray-100 transition-colors">
                    I'm safe right now, dismiss.
                </button>
            </motion.div>
        </div>
    );
};

export default CrisisModal;
