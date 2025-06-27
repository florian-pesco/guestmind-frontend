// components/TypingIndicator.tsx

import React from 'react';

export const TypingIndicator = () => {
    return (
        <div className="flex items-center justify-start space-x-2 p-4">
            <div className="flex items-center space-x-1.5 bg-chatGrayLight  p-3 rounded-2xl rounded-bl-none">
                {/* We use inline styles for animation-delay to keep it simple */}
                <span className="h-1.5 w-1.5 bg-gray-500 dark:bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                <span className="h-1.5 w-1.5 bg-gray-500 dark:bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                <span className="h-1.5 w-1.5 bg-gray-500 dark:bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
            </div>
        </div>
    );
};