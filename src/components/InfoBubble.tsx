import React from "react";

type InfoBubbleProps = {
    name: string;
}

export const InfoBubble:  React.FC<InfoBubbleProps> = ({name}) => {
    return (
      <div className="flex flex-col justify-center p-1">
          <div className="bg-chatAshGray rounded-xl py-4 px-3 my-2">
              <div className="font-semibold">Willkommen im Infochat {name}</div>
              <div className="indent-1">Ich kann dir mit Hotelinformationen, Aktivitätsvorschlägen und allen Fragen rund um deinen Aufenthalt helfen, frag mich einfach!</div>
          </div>

          <div className="text-center opacity-30 text-xs">Diese Software befindet sich derzeit in der Test-Phase</div>
      </div>
    );
}