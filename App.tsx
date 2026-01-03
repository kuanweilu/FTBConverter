import React, { useState, useEffect } from 'react';
import { UserRole, ProcessingStep, VideoModule } from './types';
import { MOCK_DB_QUESTIONS, INITIAL_VIDEO_MODULE } from './constants';
import { mockAnalyzeVideo } from './services/geminiService';
import ProcessVisualizer from './components/ProcessVisualizer';
import ExercisePanel from './components/ExercisePanel';
import AITutor from './components/AITutor';
import HandoutPreview from './components/HandoutPreview';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.NONE);
  const [processingStep, setProcessingStep] = useState<ProcessingStep>(ProcessingStep.IDLE);
  const [logs, setLogs] = useState<string[]>([]);
  const [currentModule, setCurrentModule] = useState<VideoModule | null>(null);
  const [showHandout, setShowHandout] = useState(false);

  // --- Backend / Creator Logic ---
  
  const handleUpload = () => {
    // Simulate the entire pipeline process
    setProcessingStep(ProcessingStep.TRANSCRIBING);
    setLogs(['開始上傳影片...', '正在進行語音轉文字 (Whisper API)...']);

    setTimeout(() => {
      setProcessingStep(ProcessingStep.MAPPING_CURRICULUM);
      setLogs(prev => [...prev, '轉錄完成。', '正在分析文本...', '對應台灣 108 課綱 (Math/Science)...']);
      
      // Simulate Gemini analysis
      mockAnalyzeVideo(INITIAL_VIDEO_MODULE.transcript).then((tags) => {
        setLogs(prev => [...prev, `識別概念: ${tags.join(', ')}`, '課綱代碼: F-11A-1']);
        
        setTimeout(() => {
          setProcessingStep(ProcessingStep.DB_MATCHING);
          setLogs(prev => [...prev, '連接出版社題庫...', '搜尋相關段考考古題...']);
          
          setTimeout(() => {
             setProcessingStep(ProcessingStep.GENERATING_CONTENT);
             setLogs(prev => [...prev, 'AI 正在挑選並濃縮最佳題目...', '生成 Metadata...']);
             
             setTimeout(() => {
               setProcessingStep(ProcessingStep.COMPLETED);
               setLogs(prev => [...prev, '轉換完成！教材已生成。']);
               setCurrentModule({
                 ...INITIAL_VIDEO_MODULE,
                 questions: MOCK_DB_QUESTIONS,
                 curriculumTags: tags
               });
             }, 1500);
          }, 1500);
        }, 1500);
      });
    }, 2000);
  };

  const reset = () => {
    setRole(UserRole.NONE);
    setProcessingStep(ProcessingStep.IDLE);
    setLogs([]);
    setCurrentModule(null);
  };

  // --- Views ---

  if (showHandout && currentModule) {
    return <HandoutPreview module={currentModule} onClose={() => setShowHandout(false)} />;
  }

  if (role === UserRole.NONE) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-50 to-white">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">未來教科書轉換器</h1>
        <p className="text-slate-500 mb-12 text-lg">Personalized Learning Transformer</p>
        
        <div className="flex gap-8">
          <button 
            onClick={() => setRole(UserRole.TEACHER)}
            className="group relative bg-white p-8 rounded-2xl shadow-xl border border-slate-100 hover:-translate-y-1 transition-all duration-300 w-64 text-center"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">👨‍🏫</div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">我是老師/創作者</h2>
            <p className="text-sm text-slate-400">上傳影片、製作教材、後台管理</p>
          </button>

          <button 
             onClick={() => {
                // Pre-load data for student view demo
                setRole(UserRole.STUDENT);
                setCurrentModule({ ...INITIAL_VIDEO_MODULE, questions: MOCK_DB_QUESTIONS });
             }}
            className="group relative bg-brand-600 p-8 rounded-2xl shadow-xl hover:shadow-brand-500/30 hover:-translate-y-1 transition-all duration-300 w-64 text-center"
          >
             <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">👨‍🎓</div>
            <h2 className="text-xl font-bold text-white mb-2">我是學生</h2>
            <p className="text-sm text-brand-100">觀看課程、AI 助教、練習題</p>
          </button>
        </div>
      </div>
    );
  }

  // --- Teacher View (Backend) ---
  if (role === UserRole.TEACHER) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <header className="max-w-6xl mx-auto flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
             <button onClick={reset} className="text-slate-400 hover:text-slate-600 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
               </svg>
             </button>
             <h1 className="text-2xl font-bold text-slate-800">教材轉換後台</h1>
          </div>
          <div className="text-sm text-slate-500">v1.0.0 Alpha</div>
        </header>

        <main className="max-w-4xl mx-auto">
          {processingStep === ProcessingStep.IDLE ? (
             <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-16 text-center hover:border-brand-400 transition-colors cursor-pointer" onClick={handleUpload}>
                <div className="w-20 h-20 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">上傳教學影片</h3>
                <p className="text-slate-400">支援 MP4, MOV 格式 (最大 2GB)</p>
             </div>
          ) : (
             <div className="space-y-8">
               <ProcessVisualizer step={processingStep} logs={logs} />
               
               {processingStep === ProcessingStep.COMPLETED && (
                 <div className="flex gap-4 justify-center animate-fade-in-up">
                    <button 
                      onClick={() => setShowHandout(true)}
                      className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-lg font-medium shadow-sm hover:bg-slate-50 flex items-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
                      </svg>
                      預覽紙本講義
                    </button>
                    <button 
                      onClick={() => setRole(UserRole.STUDENT)}
                      className="bg-brand-600 text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-brand-700 flex items-center gap-2"
                    >
                      進入學生視角
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                 </div>
               )}
             </div>
          )}
        </main>
      </div>
    );
  }

  // --- Student View (Frontend) ---
  return (
    <div className="h-screen w-full bg-slate-100 flex flex-col">
       <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
             <button onClick={reset} className="text-slate-400 hover:text-slate-600">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
               </svg>
             </button>
             <div>
               <h1 className="text-lg font-bold text-slate-800">{currentModule?.title || '載入中...'}</h1>
               <div className="flex gap-2 text-xs text-slate-500">
                 {currentModule?.curriculumTags.map(tag => (
                   <span key={tag} className="bg-slate-100 px-1.5 py-0.5 rounded">{tag}</span>
                 ))}
               </div>
             </div>
          </div>
          <button 
             onClick={() => setShowHandout(true)}
             className="text-brand-600 font-medium text-sm flex items-center gap-1 hover:underline"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            下載紙本講義
          </button>
       </header>

       <div className="flex-1 flex overflow-hidden">
          {/* Main Content Area (Video + Exercises) */}
          <div className="flex-1 flex flex-col min-w-0">
             {/* Video Player Section */}
             <div className="bg-black aspect-video w-full shrink-0 relative group">
                {currentModule ? (
                  <img src={currentModule.url} className="w-full h-full object-cover opacity-80" alt="Video Placeholder" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white">Loading...</div>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                   <button className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8 ml-1">
                       <path d="M8 5v14l11-7z" />
                     </svg>
                   </button>
                </div>
                {/* Simulated Timeline */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30">
                  <div className="h-full bg-brand-500 w-1/3"></div>
                </div>
             </div>

             {/* Exercise Panel */}
             <div className="flex-1 bg-slate-50 overflow-hidden relative">
               {currentModule && <ExercisePanel questions={currentModule.questions} />}
             </div>
          </div>

          {/* AI Tutor Sidebar */}
          <div className="w-96 shrink-0 border-l border-slate-200 h-full">
            <AITutor contextData={currentModule?.transcript || ''} />
          </div>
       </div>
    </div>
  );
};

export default App;