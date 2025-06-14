import React from 'react';
import ReactMarkdown from "react-markdown";

type MessageProps = {
    role: 'user' | 'assistant';
    text: string;
};

export const MessageBubble: React.FC<MessageProps> = ({ role, text }) => {
    return (
        <div
            className={`px-4 py-2 rounded-xl max-w-[75%] whitespace-pre-wrap text-sm ${
                role === "user" ? "bg-green-100 text-right" : "bg-gray-100"
            }`}
        >
            <ReactMarkdown>
                {"**Bold text**, _italic_, and [link](https://example.com)"}
            </ReactMarkdown>
            <div>
                test
            </div>

            <ReactMarkdown>
                {text}
            </ReactMarkdown>
        </div>
    );
};
