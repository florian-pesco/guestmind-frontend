'use client';

import React, { useEffect, useState, useRef, FormEvent } from 'react';
import { sendMessage } from '@/api/chat';
import { MessageBubble } from './MessageBubble';
import { ChatHeader } from "@/components/ChatHeader";
import { InfoBubble } from "@/components/InfoBubble";
import { TypingIndicator } from '@/components/TypingIndicator';

type ChatWindowProps = {
    tenantID: string;
};

export const ChatWindow: React.FC<ChatWindowProps> = ({ tenantID }) => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
    const [isTyping, setIsTyping] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Fix iOS keyboard jump
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const adjustHeight = () => {
            const vh = window.visualViewport?.height ?? window.innerHeight;
            container.style.height = `${vh}px`;
        };

        adjustHeight();
        window.visualViewport?.addEventListener('resize', adjustHeight);

        return () => {
            window.visualViewport?.removeEventListener('resize', adjustHeight);
        };
    }, []);

    // Scroll to bottom on new messages or typing
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // Auto-grow textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    }, [input]);

    const handleSend = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return;

        const userMessage = input.trim();
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);

        setIsTyping(true);
        try {
            const reply = await sendMessage(userMessage, tenantID);
            setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
        } catch (err) {
            console.error(err);
            setMessages((prev) => [...prev, { role: 'assistant', text: "Sorry, something went wrong." }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div
            ref={containerRef}
            className="flex flex-col bg-background overflow-hidden min-h-[100dvh]"
        >
            <ChatHeader name="Alpenresidenz Bruneck" />

            <div className="flex-1 flex flex-col overflow-y-auto px-4 py-2 bg-background space-y-4 overscroll-contain">
                {messages.length === 0 ? (
                    <InfoBubble name="Alpenresidenz Bruneck" />
                ) : (
                    messages.map((msg, idx) => (
                        <MessageBubble key={idx} role={msg.role} text={msg.text} />
                    ))
                )}
                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-3 bg-chatGrayDark border-t border-gray-700 pb-[env(safe-area-inset-bottom)]">
                <div className="flex items-start px-3 py-2 rounded-xl text-base bg-chatGrayLight">
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend(e);
                            }
                        }}
                        placeholder="Stelle eine beliebige Frage"
                        className="flex-1 bg-transparent border-none outline-none resize-none max-h-24"
                        rows={1}
                        disabled={isTyping}
                    />
                    <button
                        type="submit"
                        className="ml-2 p-2 bg-button text-white rounded-full font-semibold shadow-xl self-end"
                        disabled={!input.trim() || isTyping}
                    >
                        <img src="/icons/send.svg" alt="Send" width={24} height={24} />
                    </button>
                </div>
                <p className="text-center text-chatGrayLight opacity-40 text-xs m-1">
                    Bitte geben Sie keine persönlichen Informationen preis.
                </p>
            </form>
        </div>
    );
};
