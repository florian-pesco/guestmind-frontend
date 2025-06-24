import React from 'react';
import ReactMarkdown from "react-markdown";

type MessageProps = {
    role: string;
    text: string;
};

function getClassNamesForRole(role: string) {
    switch (role) {
        case 'user':
            return 'bg-chatAshGray text-right w-fit self-end my-3'
        case 'assistant':
            return 'bg-chatGrayLight my-3'
        case 'suggestion':
            return 'bg-chatGrayLight text-right my-1 text-md w-fit self-end'
        default:
            return 'bg-gray-100'
    }
}


export const MessageBubble: React.FC<MessageProps> = ({ role, text }) => {
    return (
        <div
            className={`px-4 py-2  rounded-xl max-w-[85%] shadow-md ${getClassNamesForRole(role)}`}
        >
            <ReactMarkdown>
                {text}
            </ReactMarkdown>
        </div>
    );
};
