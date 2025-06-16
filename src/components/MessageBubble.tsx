import React from 'react';
import ReactMarkdown from "react-markdown";

type MessageProps = {
    role: string;
    text: string;
};

export const MessageBubble: React.FC<MessageProps> = ({ role, text }) => {
    return (
        <div
            className={`px-4 py-2 my-3 rounded-xl max-w-[85%] whitespace-pre-line shadow-md
                ${
                    role === "user" ? "bg-chatAshGray text-right w-fit self-end" : "bg-chatGrayLight"
                }`
            }
        >
            <ReactMarkdown>
                {text}
            </ReactMarkdown>
        </div>
    );
};
