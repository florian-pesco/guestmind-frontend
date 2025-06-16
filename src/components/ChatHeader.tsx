import React from "react";

type ChatHeaderProps = {
    name: string;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ name }) => {
    return (
        <div className="bg-chatOlive text-white px-6 py-4 rounded-b-lg">
            <div className="text-lg">
                Infochat
            </div>
            <div className="text-xl font-bold">
                {name}
            </div>

        </div>
    );
}