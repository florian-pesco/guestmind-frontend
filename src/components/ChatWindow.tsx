'use client';

import React, { useEffect, useState, useRef, FormEvent } from 'react';
import { sendMessage } from '@/api/chat';
import { MessageBubble } from './MessageBubble';
import { ChatHeader } from "@/components/ChatHeader";
import Image from 'next/image';
import { InfoBubble } from "@/components/InfoBubble";
import { TypingIndicator } from '@/components/TypingIndicator';

type ChatWindowProps = {
    tenantID: string;
}

export const ChatWindow : React.FC<ChatWindowProps> = ({ tenantID }) => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [mounted, setMounted] = useState(false);

    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);


    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSend = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return; // Prevent sending while AI is typing

        const userMessage = input;
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);

        setIsTyping(true);

        try {
            const reply = await sendMessage(userMessage, tenantID);
            setIsTyping(false);
            setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
        } catch (err) {
            console.error(err);
            setIsTyping(false);
            setMessages((prev) => [...prev, { role: 'assistant', text: "Sorry, something went wrong. Please try again." }]);
        }
    };

    if (!mounted) return null;

    return (
        <div className="flex flex-col [height:100dvh] bg-background overflow-hidden">
            <ChatHeader name={"Alpenresidenz Bruneck"} />

            <div className="flex flex-col flex-1 overflow-y-auto px-4 py-2 bg-background space-y-4">
                {
                    messages.length === 0 ?
                        <InfoBubble name={"Alpenresidenz Bruneck"} /> :
                        messages.map((msg, idx) => (
                            <MessageBubble key={idx} role={msg.role} text={msg.text} />
                        ))
                }
                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-3 bg-chatGrayDark border-t border-gray-700">
                <div className="flex items-start px-3 py-2 rounded-xl text-sm bg-chatGrayLight">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend(e);
                            }
                        }}
                        placeholder="Stelle eine beliebige Frage"
                        className="flex-1 bg-transparent border-none outline-none resize-none"
                        rows={1}
                        disabled={isTyping}
                    />
                    <button
                        type="submit"
                        className="ml-2 p-2 bg-button text-white rounded-full font-semibold shadow-xl self-end"
                        disabled={isTyping}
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
            </form>
        </div>
    );
};