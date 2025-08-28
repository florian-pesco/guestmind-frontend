'use client';

import React, { useEffect, useState, useRef, FormEvent } from 'react';
import { sendMessage } from '@/api/chat';
import { MessageBubble } from './MessageBubble';
import { ChatHeader } from "@/components/ChatHeader";
import { InfoBubble } from "@/components/InfoBubble";
import { TypingIndicator } from '@/components/TypingIndicator';

type ChatWindowProps = { tenantID: string };

export const ChatWindow: React.FC<ChatWindowProps> = ({ tenantID }) => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
    const [isTyping, setIsTyping] = useState(false);

    const messagesRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const scrollToBottom = () => {
        messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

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
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);

        setIsTyping(true);
        try {
            const reply = await sendMessage(userMessage, tenantID);
            setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
        } catch (err) {
            console.error(err);
            setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, something went wrong." }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="flex flex-col min-h-[100dvh] overflow-hidden bg-background">
            <ChatHeader name="Alpenresidenz Bruneck" />

            <div
                ref={messagesRef}
                className="flex-1 flex flex-col overflow-y-auto px-4 py-2 bg-background space-y-4"
                style={{ scrollPaddingBottom: 80 }} // leave room for keyboard/input
            >
                {messages.length === 0 ? (
                    <InfoBubble name="Alpenresidenz Bruneck" />
                ) : (
                    messages.map((msg, idx) => <MessageBubble key={idx} role={msg.role} text={msg.text} />)
                )}
                {isTyping && <TypingIndicator />}
            </div>

            <form onSubmit={handleSend} className="p-3 bg-chatGrayDark border-t border-gray-700 pb-[env(safe-area-inset-bottom)]">
                <div className="flex items-start px-3 py-2 rounded-xl text-base bg-chatGrayLight">
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => {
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
