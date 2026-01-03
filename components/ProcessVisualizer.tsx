import React from 'react';
import { ProcessingStep } from '../types';

interface ProcessVisualizerProps {
  step: ProcessingStep;
  logs: string[];
}

const ProcessVisualizer: React.FC<ProcessVisualizerProps> = ({ step, logs }) => {
  const getStepStatus = (targetStep: ProcessingStep) => {
    const order = [
      ProcessingStep.IDLE,
      ProcessingStep.TRANSCRIBING,
      ProcessingStep.MAPPING_CURRICULUM,
      ProcessingStep.DB_MATCHING,
      ProcessingStep.GENERATING_CONTENT,
      ProcessingStep.COMPLETED
    ];
    const currentIndex = order.indexOf(step);
    const targetIndex = order.indexOf(targetStep);

    if (currentIndex > targetIndex) return 'completed';
    if (currentIndex === targetIndex) return 'active';
    return 'pending';
  };

  const steps = [
    { id: ProcessingStep.TRANSCRIBING, label: '影片轉錄與截圖', icon: '🎥' },
    { id: ProcessingStep.MAPPING_CURRICULUM, label: '108課綱對應分析', icon: '📖' },
    { id: ProcessingStep.DB_MATCHING, label: '出版社與題庫匹配', icon: '🗄️' },
    { id: ProcessingStep.GENERATING_CONTENT, label: '教材與題目濃縮產出', icon: '⚡' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-4xl mx-auto my-8 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
        <span className="w-2 h-8 bg-brand-500 rounded-full mr-3"></span>
        未來教科書轉換引擎
      </h3>

      {/* Visual Steps */}
      <div className="flex justify-between items-center mb-8 relative">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -z-0"></div>
        <div 
          className="absolute top-1/2 left-0 h-1 bg-brand-500 transition-all duration-1000 ease-out -z-0"
          style={{ 
            width: `${(steps.findIndex(s => s.id === step) / (steps.length - 1)) * 100}%` 
          }}
        ></div>

        {steps.map((s) => {
          const status = getStepStatus(s.id);
          return (
            <div key={s.id} className="relative z-10 flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-500 border-4 ${
                status === 'completed' ? 'bg-brand-500 border-brand-500 text-white' :
                status === 'active' ? 'bg-white border-brand-500 text-brand-600 animate-pulse' :
                'bg-slate-50 border-slate-200 text-slate-300'
              }`}>
                {status === 'completed' ? '✓' : s.icon}
              </div>
              <span className={`mt-3 text-sm font-medium transition-colors duration-300 ${
                status === 'pending' ? 'text-slate-400' : 'text-slate-700'
              }`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Console Logs */}
      <div className="bg-slate-900 rounded-lg p-4 h-48 overflow-y-auto font-mono text-xs text-green-400 shadow-inner">
        {logs.map((log, idx) => (
          <div key={idx} className="mb-1 opacity-90">> {log}</div>
        ))}
        {step !== ProcessingStep.COMPLETED && step !== ProcessingStep.IDLE && (
          <div className="animate-pulse">_</div>
        )}
      </div>
    </div>
  );
};

export default ProcessVisualizer;