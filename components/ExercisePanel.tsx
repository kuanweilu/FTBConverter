import React, { useState } from 'react';
import { Question } from '../types';

interface ExercisePanelProps {
  questions: Question[];
}

const ExercisePanel: React.FC<ExercisePanelProps> = ({ questions }) => {
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [showResult, setShowResult] = useState<{ [key: string]: boolean }>({});

  const handleSelect = (qId: string, option: string) => {
    if (showResult[qId]) return; // Prevent changing after check
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const checkAnswer = (qId: string) => {
    setShowResult(prev => ({ ...prev, [qId]: true }));
  };

  if (questions.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400">
        <p>請先上傳影片以產生練習題</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-6 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">數位練習題</h2>
        <p className="text-slate-500 text-sm">針對本單元重點觀念的檢核</p>
      </div>

      {questions.map((q, idx) => (
        <div key={q.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all hover:shadow-md">
          <div className="flex justify-between items-start mb-4">
            <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-semibold">
              Q{idx + 1}
            </span>
            <div className="flex gap-2">
               <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs border border-blue-100">
                {q.source}
              </span>
              <span className="bg-amber-50 text-amber-600 px-2 py-1 rounded text-xs border border-amber-100">
                {q.curriculumCode}
              </span>
            </div>
          </div>
          
          <h3 className="text-lg font-medium text-slate-800 mb-6">{q.content}</h3>

          <div className="space-y-3">
            {q.options?.map((opt, i) => {
              const isSelected = answers[q.id] === opt;
              const isCorrect = opt === q.answer;
              const isRevealed = showResult[q.id];
              
              let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ";
              
              if (isRevealed) {
                if (isCorrect) btnClass += "border-green-500 bg-green-50 text-green-700 font-medium";
                else if (isSelected) btnClass += "border-red-400 bg-red-50 text-red-700";
                else btnClass += "border-slate-100 text-slate-400 opacity-50";
              } else {
                if (isSelected) btnClass += "border-brand-500 bg-brand-50 text-brand-700 font-medium";
                else btnClass += "border-slate-100 hover:border-brand-200 hover:bg-slate-50 text-slate-600";
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelect(q.id, opt)}
                  className={btnClass}
                  disabled={isRevealed}
                >
                  <span className="mr-3 inline-block w-6 h-6 rounded-full border border-current text-center text-xs leading-6">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex justify-between items-center">
             {!showResult[q.id] ? (
                <button
                  onClick={() => checkAnswer(q.id)}
                  disabled={!answers[q.id]}
                  className={`px-6 py-2 rounded-lg font-medium text-white transition-colors ${
                    answers[q.id] ? 'bg-brand-600 hover:bg-brand-700' : 'bg-slate-300 cursor-not-allowed'
                  }`}
                >
                  檢查答案
                </button>
             ) : (
               <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 w-full animate-fade-in">
                 <p className="font-bold text-slate-700 mb-1">解析：</p>
                 <p className="text-slate-600 text-sm leading-relaxed">{q.explanation}</p>
               </div>
             )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExercisePanel;