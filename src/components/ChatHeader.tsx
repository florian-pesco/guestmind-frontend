import React from "react";
import InfoModal from "@/components/InfoModal";

type ChatHeaderProps = {
    name: string;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ name }) => {
    return (
        <div className="bg-chatOlive text-white px-6 py-4 rounded-b-lg flex justify-between items-center">
            <div className="flex flex-col">
                <div className="text-lg text-chatGrayLight">Infochat</div>
                <div className="text-xl font-bold">{name}</div>
            </div>

            <InfoModal />
        </div>
    );
}