import { Question, VideoModule } from './types';

// Mock 108 Curriculum Codes for Math (High School)
export const CURRICULUM_CODES = {
  MATH: {
    'N-10-1': '實數：數線，十進制小數的意義，三一律，有理數的十進制小數特徵，無理數的估算。',
    'G-10-1': '直線與圓：斜率，直線方程式，圓方程式，點與圓的關係，直線與圓的關係。',
    'G-11A-1': '平面向量：坐標平面上的向量係數積與加減，線性組合。',
    'F-11A-1': '三角函數的圖形：sin, cos, tan 函數的圖形、定義域、值域、週期性。'
  }
};

// Mock Database Questions (Simulating Publisher/Exam DB)
export const MOCK_DB_QUESTIONS: Question[] = [
  {
    id: 'q1',
    type: 'MCQ',
    content: '若 θ 為第二象限角，且 sinθ = 3/5，則 cosθ 之值為何？',
    options: ['4/5', '-4/5', '3/4', '-3/4'],
    answer: '-4/5',
    explanation: '因為 θ 在第二象限，cosθ 為負值。利用 sin²θ + cos²θ = 1，可得 cosθ = -√(1 - (3/5)²) = -4/5。',
    difficulty: 'Medium',
    source: '110年 高一數學段考題庫',
    curriculumCode: 'F-11A-1'
  },
  {
    id: 'q2',
    type: 'MCQ',
    content: '下列何者為函數 y = sin(x) 的週期？',
    options: ['π', '2π', '3π', '4π'],
    answer: '2π',
    explanation: '正弦函數 sin(x) 的基本週期為 2π。',
    difficulty: 'Easy',
    source: '龍騰版 高二數學',
    curriculumCode: 'F-11A-1'
  },
  {
    id: 'q3',
    type: 'SHORT',
    content: '請簡述三角函數在建築工程中的一個應用。',
    answer: '計算屋頂斜度、測量建築物高度、結構力學分析等。',
    explanation: '三角函數常用於測量無法直接到達的距離或高度，以及分析結構受力。',
    difficulty: 'Medium',
    source: '108課綱 素養導向題庫',
    curriculumCode: 'F-11A-1'
  }
];

export const MOCK_TRANSCRIPT = `
各位同學大家好，歡迎來到三角函數的第一堂課。
今天我們要講的是廣義角與三角函數的定義。
我們知道在直角三角形中，sin 是對邊除以斜邊，cos 是鄰邊除以斜邊。
但是當角度超過 90 度，甚至超過 360 度時，我們要怎麼定義呢？
這時候我們就要引入坐標系的概念。
假設標準位置角 θ 的終邊上一點 P(x, y)，且 r 為 P 點到原點的距離，即 r = √(x² + y²)。
那麼，sinθ 定義為 y/r，cosθ 定義為 x/r，tanθ 定義為 y/x。
請注意，這裡的 x 和 y 是有正負號的，這也是為什麼三角函數在不同象限會有不同正負號的原因。
例如在第二象限，x 是負的，y 是正的，r 永遠是正的，所以 cosθ (x/r) 就會是負的。
`;

export const INITIAL_VIDEO_MODULE: VideoModule = {
  id: 'v1',
  title: '高一數學：廣義角與三角函數',
  url: 'https://picsum.photos/800/450', // Placeholder video thumbnail
  transcript: MOCK_TRANSCRIPT,
  curriculumTags: ['F-11A-1'],
  questions: [], // Starts empty, filled by processing
  summary: ''
};