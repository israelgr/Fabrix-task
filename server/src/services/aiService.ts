import { openai, AI_MODEL } from '../config/openai';
import { Job, RecommendationStatus, AIRecommendation } from '../models/types';

export class AIService {
  async analyzeCV(cvContent: string, job: Job): Promise<AIRecommendation> {
    const systemPrompt = `You are an expert HR recruiter analyzing CVs against job requirements.
Your task is to evaluate if a candidate should be invited for an interview.

Respond ONLY with valid JSON in this exact format:
{
  "status": "RECOMMENDED" or "NOT_RECOMMENDED",
  "explanation": "2-3 sentence explanation of your decision"
}

Be objective and focus on:
1. Skills match with requirements
2. Relevant experience
3. Overall fit for the role

Do not include any text outside the JSON object.`;

    const userPrompt = `
JOB TITLE: ${job.title}

JOB DESCRIPTION:
${job.description}

JOB REQUIREMENTS:
${job.requirements.map((r, i) => `${i + 1}. ${r}`).join('\n')}

CANDIDATE CV:
${cvContent}

Please analyze this CV against the job requirements and provide your recommendation as JSON.`;

    try {
      const response = await openai.chat.completions.create({
        model: AI_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3,
        max_tokens: 500
      });

      const content = response.choices[0].message.content || '{}';

      let result: { status?: string; explanation?: string };
      try {
        result = JSON.parse(content);
      } catch {
        console.error('Failed to parse AI response:', content);
        result = {
          status: content.includes('RECOMMENDED') && !content.includes('NOT_RECOMMENDED')
            ? 'RECOMMENDED'
            : 'NOT_RECOMMENDED',
          explanation: 'Analysis completed. Please check the detailed response.'
        };
      }

      return {
        status: result.status === 'RECOMMENDED'
          ? RecommendationStatus.RECOMMENDED
          : RecommendationStatus.NOT_RECOMMENDED,
        explanation: result.explanation || 'No explanation provided',
        analyzedAt: new Date().toISOString()
      };
    } catch (error) {
      console.error('OpenAI API error:', error);

      return {
        status: RecommendationStatus.ERROR,
        explanation: 'AI analysis failed. Please try again later.',
        analyzedAt: new Date().toISOString()
      };
    }
  }
}

export const aiService = new AIService();
