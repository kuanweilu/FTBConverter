import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTutorResponse = async (
  history: { role: string; text: string }[],
  currentQuestion: string,
  context: string
): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview'; 
    
    const systemInstruction = `
      你是一位專業、有耐心的「蘇格拉底式」AI 數學助教。
      你的目標是引導學生思考，而不是直接給出答案。
      
      教學內容背景：
      ${context}

      指導原則：
      1. 當學生問問題時，不要直接給出最終數字或答案。
      2. 根據提供的教學影片逐字稿（上文），反問學生引導性的問題。
      3. 如果學生觀念錯誤，請溫柔地糾正，並指出影片中相關的概念。
      4. 請使用繁體中文（台灣用語）。
      5. 你的語氣應該是鼓勵的、支持的。
      6. 如果學生問的問題超出影片範圍，請簡短回答並將焦點拉回課程內容。
    `;

    // Construct the conversation history for the API
    // Note: The @google/genai SDK chat method manages history, but here we are using a simple generateContent for single-turn logic simulation or we can reconstruct history string.
    // For a robust implementation, we should use ai.chats.create, but for this stateless service function, we'll format the prompt.
    
    let fullPrompt = "";
    history.forEach(msg => {
      fullPrompt += `${msg.role === 'user' ? '學生' : '助教'}: ${msg.text}\n`;
    });
    fullPrompt += `學生: ${currentQuestion}\n助教:`;

    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "抱歉，我現在無法思考，請稍後再試。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "連線發生錯誤，請檢查網路或 API Key。";
  }
};

// Simulated function to "Analyze" video and map to curriculum (Mocking the backend process)
export const mockAnalyzeVideo = async (transcript: string): Promise<string[]> => {
  // In a real app, we would send the transcript to Gemini to extract keywords and match against a vector DB of the 108 curriculum.
  // Here we simulate a delay and return hardcoded tags.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(['F-11A-1', '數學領域-幾何', '廣義角']);
    }, 1500);
  });
};