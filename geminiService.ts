
import { GoogleGenAI, Type } from "@google/genai";
import { EssayType, EvaluationResult } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const evaluateEssay = async (
  type: EssayType,
  title: string,
  content: string
): Promise<EvaluationResult> => {
  const model = "gemini-3-pro-preview";

  const articleRubric = `
    معايير تصحيح المقال (المجموع 15):
    1. الأفكار (6 علامات): العنوان مناسب (1)، وضوح الأفكار-فكرتان على الأقل (2)، ذكر أدلة/شواهد تؤكد الرأي (1)، عرض الآراء المؤيدة/المعارضة (1)، ذكر رأي الكاتب (1).
    2. الأساليب (6 علامات): توظيف أساليب لغوية-أسلوبان على الأقل (2)، تقسيم الموضوع لفقرات-3 على الأقل (3)، توظيف صور مجازية-واحدة على الأقل (1).
    3. اللغة (3 علامات): علامات الترقيم-علامتان على الأقل (2)، سلامة اللغة-يسمح بخطأين (1).
    خصومات إضافية: نقص العنوان (-1)، تغيير الشكل الفني (-2)، الخروج عن الموضوع (صفر من 15).
  `;

  const diaryRubric = `
    معايير تصحيح اليوميات (المجموع 15):
    1. الأفكار (6 علامات): العنوان مناسب (1)، تحديد الحدث العام (1)، وصف المشاعر (1)، تحديد الزمان والمكان (1)، وصف الأحداث بدقة وموضوعية (2).
    2. الأساليب (6 علامات): توظيف صور مجازية-واحدة على الأقل (1)، أسلوب سردي (2)، تقسيم لفقرات زمنية (2)، أساليب لغوية-أسلوب واحد على الأقل (1).
    3. اللغة (3 علامات): علامات الترقيم (2)، سلامة اللغة (1).
    خصومات إضافية: نقص العنوان (-1)، تغيير الشكل الفني (-2)، الخروج عن الموضوع (صفر من 15).
  `;

  const rubric = type === EssayType.ARTICLE ? articleRubric : diaryRubric;

  const prompt = `
    أنت مصحح لغة عربية محترف. قم بتقييم النص التالي بناءً على المعايير المذكورة أدناه.
    نوع النص: ${type === EssayType.ARTICLE ? 'مقال' : 'يوميات'}
    العنوان المقدم: ${title}
    المحتوى:
    ${content}

    ${rubric}

    يجب أن تكون النتيجة بتنسيق JSON حصراً.
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          totalScore: { type: Type.NUMBER },
          maxTotal: { type: Type.NUMBER },
          ideasScore: { type: Type.NUMBER },
          stylesScore: { type: Type.NUMBER },
          languageScore: { type: Type.NUMBER },
          isOffTopic: { type: Type.BOOLEAN },
          detailedScores: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                criterion: { type: Type.STRING },
                score: { type: Type.NUMBER },
                maxScore: { type: Type.NUMBER },
                comment: { type: Type.STRING }
              },
              required: ["criterion", "score", "maxScore", "comment"]
            }
          },
          feedback: { type: Type.STRING },
          corrections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING },
                replacement: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["original", "replacement", "explanation"]
            }
          }
        },
        required: ["totalScore", "maxTotal", "ideasScore", "stylesScore", "languageScore", "detailedScores", "feedback", "corrections", "isOffTopic"]
      }
    }
  });

  return JSON.parse(response.text);
};
