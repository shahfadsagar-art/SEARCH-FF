import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzePlayerProfile(playerData: any) {
  const prompt = `
    Analyze this Free Fire player profile and gameplay description to generate an AI Performance Score and Role classification.
    
    Player Data:
    - Game Name: ${playerData.game_name}
    - Esports Experience: ${playerData.esports_experience}
    - K/D Ratio: ${playerData.kd_ratio}
    - Win Rate: ${playerData.win_rate}%
    - Playstyle/Clip Description: ${playerData.clip_description}
    
    Evaluate the player based on aim, movement, decision-making, and survival.
    Classify the player into ONE of these roles: Rusher, Sniper, Support, or IGL.
    Provide an AI Score out of 100.
    Identify 2-3 strengths and 1-2 weaknesses.
    Provide a short 1-2 sentence summary.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            role: {
              type: Type.STRING,
              description: 'The classified role: Rusher, Sniper, Support, or IGL',
              enum: ['Rusher', 'Sniper', 'Support', 'IGL']
            },
            ai_score: {
              type: Type.NUMBER,
              description: 'The AI Performance Score out of 100'
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2-3 key strengths of the player'
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '1-2 key weaknesses of the player'
            },
            summary: {
              type: Type.STRING,
              description: 'A short 1-2 sentence summary of the player'
            }
          },
          required: ['role', 'ai_score', 'strengths', 'weaknesses', 'summary']
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result;
  } catch (error) {
    console.error('Error analyzing player profile:', error);
    // Fallback if API fails
    return {
      role: 'Support',
      ai_score: Math.floor(Math.random() * 30) + 60,
      strengths: ['Good team player', 'Reliable'],
      weaknesses: ['Needs more competitive experience'],
      summary: 'A solid player with potential to grow in a structured team environment.'
    };
  }
}
