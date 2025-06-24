'use client';

import React, { useEffect, useState } from 'react';
import { sendMessage } from '@/api/chat';
import { MessageBubble } from './MessageBubble';
import {ChatHeader} from "@/components/ChatHeader";
import Image from 'next/image';
import {InfoBubble} from "@/components/InfoBubble";

type ChatWindowProps = {
    tenantID: string;
}

export const ChatWindow : React.FC<ChatWindowProps> = ({ tenantID }) => {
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
            const reply = await sendMessage(input, tenantID);
            setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
        } catch (err) {
            console.error(err);
        }

        setInput('');
    };

    if (!mounted) return null; // ✅ Avoid hydration issues

    return (
        <div className="flex flex-col [height:100dvh]">
            <ChatHeader name={"Alpenresidenz Bruneck"} />

            <div className="flex flex-col flex-1 overflow-y-auto px-4 py-2 bg-background">
                {
                    messages.length == 0 ?
                        <InfoBubble name={"Alpenresidenz Bruneck"} /> :
                        messages.map((msg, idx) => (
                            <MessageBubble key={idx} role={msg.role} text={msg.text} />
                        ))
                }
            </div>

            <div className="flex flex-col p-3 bg-chatGrayDark rounded-t-lg">
                <div className="flex flex-1 px-3 py-2 rounded-xl text-sm bg-chatGrayLight">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Stelle eine beliebige Frage"
                        className="flex-1 self-start justify-self-start h-full wrap-normal"
                    />
                    <button
                        onClick={handleSend}
                        className="ml-2 p-2 bg-button text-white rounded-3xl font-semibold shadow-xl"
                    >
                        <Image
                            src="/icons/send.svg"
                            alt="Send"
                            width={24}
                            height={24}
                        />
                    </button>
                </div>
                <p className="text-center text-chatGrayLight opacity-40 text-xs m-1">Bitte geben Sie keine persönlichen Informationen preis.</p>

            </div>
        </div>
    );
};
