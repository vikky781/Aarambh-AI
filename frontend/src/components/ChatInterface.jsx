import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Send, Mic, ArrowLeft, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CrisisModal from './CrisisModal';
import WellnessToolkit from './WellnessToolkit';
import { saveConversation } from '../services/offlineStorage';

const ChatInterface = ({ language, onBack, onShowDashboard }) => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: language === 'hi'
                ? "नमस्ते! मैं आपके साथ हूँ। आज आप कैसा महसूस कर रहे हैं?"
                : "Hello! I'm here with you. How are you feeling today?",
            sender: 'ai',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [showCrisis, setShowCrisis] = useState(false);
    const [showToolkit, setShowToolkit] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const crisisKeywords = ['suicide', 'kill myself', 'mar jaana', 'end it', 'ending it', 'die', 'khatam', 'quit life', 'breath', 'hurt myself'];

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMsg = {
            id: messages.length + 1,
            text: inputText,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newMsg]);
        setInputText('');

        // Save to Offline DB
        saveConversation([...messages, newMsg]);

        // Check Crisis
        const lowerText = inputText.toLowerCase();
        if (crisisKeywords.some(kw => lowerText.includes(kw))) {
            setShowCrisis(true);
            return;
        }

        // Simulate AI Response
        setTimeout(() => {
            let aiText = language === 'hi'
                ? "मैं समझ सकता हूँ। यह सुरक्षित स्थान है।"
                : "I hear you. This is a safe space.";

            if (lowerText.includes('exam') || lowerText.includes('padhai')) {
                aiText = language === 'hi'
                    ? "परीक्षा का तनाव सामान्य है। क्या आप 2 मिनट का श्वास अभ्यास करना चाहेंगे?"
                    : "Exam stress is real. Would you like to try a 2-minute breathing exercise?";
            } else if (lowerText.includes('sad') || lowerText.includes('udas')) {
                aiText = language === 'hi'
                    ? "उदास महसूस करना ठीक है। क्या आप इसके बारे में और बताना चाहेंगे?"
                    : "It's okay to feel sad. Would you like to tell me more about what's on your mind?";
            }

            const aiMsg = {
                id: messages.length + 2,
                text: aiText,
                sender: 'ai',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiMsg]);
        }, 1000);
    };

    const toggleMic = () => {
        setIsListening(!isListening);
        if (!isListening) {
            setTimeout(() => {
                setIsListening(false);
                setInputText(language === 'hi' ? "मुझे बहुत घबराहट हो रही है..." : "I am feeling very anxious...");
            }, 2000);
        }
    }

    return (
        <div className="h-full flex flex-col bg-warm-50 relative">
            <CrisisModal show={showCrisis} onClose={() => setShowCrisis(false)} />

            {/* Header */}
            <div className="px-4 py-3 bg-white shadow-sm flex items-center justify-between z-10">
                <div className="flex items-center gap-2">
                    <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full"><ArrowLeft className="w-5 h-5 text-gray-600" /></button>
                    <div className="flex flex-col">
                        <span className="font-bold text-teal-800 text-sm">Aarambh {language === 'hi' ? '(हिंदी)' : '(EN)'}</span>
                        <span className="text-[10px] text-green-500 flex items-center gap-1">● Online</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={onShowDashboard} className="p-2 bg-purple-50 text-purple-600 rounded-lg" title="Dashboard">
                        <BarChart className="w-5 h-5" />
                    </button>
                    <button onClick={() => setShowToolkit(!showToolkit)} className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                        <Smile className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Toolkit Drawer */}
            <AnimatePresence>
                {showToolkit && (
                    <WellnessToolkit onClose={() => setShowToolkit(false)} />
                )}
            </AnimatePresence>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
                {messages.map(msg => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} `}
                    >
                        <div className={`max - w - [80 %] px - 4 py - 3 rounded - 2xl text - sm ${msg.sender === 'user'
                                ? 'bg-teal-500 text-white rounded-br-sm'
                                : 'bg-white border border-gray-100 text-gray-700 shadow-sm rounded-bl-sm'
                            } `}>
                            {msg.text}
                        </div>
                    </motion.div>
                ))}
                {isListening && (
                    <div className="flex justify-center my-4">
                        <span className="animate-pulse text-teal-500 text-xs font-medium">Listening...</span>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">

                {/* Chips */}
                <div className="flex gap-2 mb-3 overflow-x-auto pb-1 no-scrollbar">
                    {['Anxious', 'Tired', 'Exam Stress', 'Lonely'].map(emotion => (
                        <button
                            key={emotion}
                            onClick={() => setInputText(emotion)}
                            className="px-3 py-1 bg-gray-100 hover:bg-teal-50 text-xs rounded-full text-gray-600 whitespace-nowrap transition-colors"
                        >
                            {emotion}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleMic}
                        className={`p - 3 rounded - full transition - colors ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'bg-gray-100 text-gray-500'} `}
                    >
                        <Mic className="w-5 h-5" />
                    </motion.button>

                    <div className="flex-1 bg-gray-50 rounded-full px-4 py-2 border border-gray-200 focus-within:border-teal-400 focus-within:ring-1 focus-within:ring-teal-100 transition-all flex items-center">
                        <input
                            className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
                            placeholder="Type or speak..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        />
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                        className="p-3 bg-teal-500 text-white rounded-full shadow-md disabled:opacity-50 disabled:shadow-none"
                    >
                        <Send className="w-5 h-5" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
