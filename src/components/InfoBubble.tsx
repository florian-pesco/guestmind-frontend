'use client'

import React from "react";
import { useEffect, useState } from 'react'
import {MessageBubble} from "@/components/MessageBubble";
import { supabase } from '@/lib/supabase'

type InfoBubbleProps = {
    name: string;
}

type Question = {
    question: string
}

export const InfoBubble:  React.FC<InfoBubbleProps> = ({name}) => {
    const [questions, setQuestions] = useState<Question[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchQuestions = async () => {
            const { data, error } = await supabase
                .from('example_questions')
                .select('question')
                .limit(20)

            if (error) {
                console.error('Error fetching questions:', error)
            } else {
                const shuffled = [...(data ?? [])].sort(() => 0.5 - Math.random()).slice(0, 3)
                setQuestions(shuffled)
            }
            setLoading(false)
        }

        fetchQuestions()
    }, [])

    if (loading) return <p>Loading...</p>

    return (
      <div className="flex flex-col justify-center p-1">
          <div className="bg-chatAshGray rounded-xl py-4 px-3 my-2">
              <div className="font-semibold">Willkommen im Infochat {name}</div>
              <div className="indent-1">Ich kann dir mit Hotelinformationen, Aktivitätsvorschlägen und allen Fragen rund um deinen Aufenthalt helfen, frag mich einfach!</div>
          </div>

          <div className="text-center opacity-30 text-xs">Diese Software befindet sich derzeit in der Test-Phase</div>

          <p className="self-end m-1 pt-4 font-semibold ">Beispiele </p>
          <div className="flex flex-col">
              {
                  questions.map((q, idx) => (
                    <MessageBubble key={idx} role="suggestion" text={q.question} />
                  ))
              }
          </div>
      </div>
    );
}