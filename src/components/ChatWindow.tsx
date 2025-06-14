'use client';

import { useEffect, useState } from 'react';
import { sendMessage } from '@/api/chat';
import { MessageBubble } from './MessageBubble';


export const ChatWindow = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSend = async () => {
        if (!input.trim()) return;

        setMessages((prev) => [...prev, { role: 'user', text: input }]);

        try {
            const reply = await sendMessage(input);
            setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
        } catch (err) {
            console.error(err);
        }

        setInput('');
    };

    if (!mounted) return null; // ✅ Avoid hydration issues

    return (
        <div className="flex flex-col h-screen max-w-2xl mx-auto border border-gray-300 shadow-md rounded">
            <div className="bg-green-900 text-white px-6 py-4">
                <div className="text-lg">
                    Infochat
                </div>
                <div className="text-xl font-bold">
                    Alpenresidenz Bruneck
                </div>

            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 bg-white">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`mb-2 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                        <div
                            className={`px-4 py-2 rounded-xl max-w-[75%] whitespace-pre-wrap text-sm ${
                                msg.role === "user" ? "bg-green-100 text-right" : "bg-gray-100"
                            }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex border-t p-3 bg-gray-100">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Stelle eine beliebige Frage"
                    className="flex-1 px-3 py-2 border rounded-md text-sm outline-none"
                />
                <button
                    onClick={handleSend}
                    className="ml-2 px-4 py-2 bg-green-900 text-white rounded-md font-semibold"
                >
                    Send
                </button>
            </div>
        </div>
    );
};
