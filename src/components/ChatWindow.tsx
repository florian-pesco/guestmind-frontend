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

    // The ref for the main container
    const containerRef = useRef<HTMLDivElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    // Ref for the textarea to manage its height
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // This effect is the core of the mobile keyboard solution
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleResize = () => {
            if (window.visualViewport) {
                // Set the container height to the visual viewport's height
                // This makes it dynamically adjust to the keyboard
                container.style.height = `${window.visualViewport.height}px`;
                scrollToBottom(); // Scroll to bottom on resize to keep input in view
            }
        };

        // Initial set on mount
        if (window.visualViewport) {
            handleResize();
        } else {
            // Fallback for browsers that don't support visualViewport
            container.style.height = '100dvh';
        }

        window.visualViewport?.addEventListener('resize', handleResize);

        // Cleanup the event listener
        return () => {
            window.visualViewport?.removeEventListener('resize', handleResize);
        };
    }, []); // Empty dependency array ensures this runs only once on mount

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // This effect handles the auto-growing textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto'; // Reset height
            const scrollHeight = textarea.scrollHeight;
            textarea.style.height = `${scrollHeight}px`; // Set to content height
        }
    }, [input]);


    const handleSend = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return;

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

    // We removed the `mounted` state as the visualViewport effect handles initial sizing.
    return (
        // Assign the ref here and remove the `[height:100dvh]` class.
        // `overflow-hidden` is crucial to prevent the whole page from scrolling.
        <div ref={containerRef} className="flex flex-col bg-background overflow-hidden">
            <ChatHeader name={"Alpenresidenz Bruneck"} />

            {/* This container will correctly shrink and grow */}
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
                        ref={textareaRef} // Assign ref to the textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend(e);
                            }
                        }}
                        placeholder="Stelle eine beliebige Frage"
                        // `max-h-24` is an example to prevent the textarea from growing indefinitely
                        className="flex-1 bg-transparent border-none outline-none resize-none max-h-24"
                        rows={1}
                        disabled={isTyping}
                    />
                    <button
                        type="submit"
                        className="ml-2 p-2 bg-button text-white rounded-full font-semibold shadow-xl self-end"
                        disabled={!input.trim() || isTyping} // Also disable if input is empty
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