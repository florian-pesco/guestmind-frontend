import React from 'react';

type MessageProps = {
    role: 'user' | 'assistant';
    text: string;
};

export const MessageBubble: React.FC<MessageProps> = ({ role, text }) => {
    const isUser = role === 'user';

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-2`}>
            <div
                className={`max-w-xs sm:max-w-md px-4 py-2 rounded-2xl text-sm whitespace-pre-wrap
          ${isUser ? 'bg-green-100 text-right text-gray-800' : 'bg-gray-200 text-left text-gray-900'}
        `}
            >
                {text}
            </div>
        </div>
    );
};
