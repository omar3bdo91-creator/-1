
export enum EssayType {
  ARTICLE = 'ARTICLE',
  DIARY = 'DIARY'
}

export interface ScoreDetail {
  criterion: string;
  score: number;
  maxScore: number;
  comment: string;
}

export interface Correction {
  original: string;
  replacement: string;
  explanation: string;
}

export interface EvaluationResult {
  totalScore: number;
  maxTotal: number;
  ideasScore: number;
  stylesScore: number;
  languageScore: number;
  detailedScores: ScoreDetail[];
  feedback: string;
  corrections: Correction[];
  isOffTopic: boolean;
}
