'use client';

import { useEffect, useState } from 'react';
import { sendMessage } from '@/api/chat';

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
        <div className="max-w-xl mx-auto my-10 border rounded-xl shadow-lg overflow-hidden bg-gray-50 font-serif">
            <div className="bg-green-900 text-white px-6 py-4 text-xl font-bold">
                Digital Concierge
            </div>

            <div className="h-72 overflow-y-auto p-4 bg-white">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`mb-3 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] px-4 py-2 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                                msg.role === 'user' ? 'bg-green-100 text-gray-800' : 'bg-gray-200 text-gray-800'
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
                    placeholder="Ask about spa hours, room types, activities..."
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
