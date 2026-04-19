import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class AiService {
  private client = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY ?? process.env.OPENAI_API_KEY,
  });

  private extractJsonText(text: string | undefined): string {
    const normalized = text?.trim();

    if (!normalized) {
      throw new Error('AI response was empty');
    }

    const fencedMatch = normalized.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    return (fencedMatch?.[1] ?? normalized).trim();
  }

  private async generateJson<T>(
    prompt: string,
    model = 'gemini-2.5-flash',
  ): Promise<T> {
    const response = await this.client.models.generateContent({
      model,
      contents: prompt,
    });

    const jsonText = this.extractJsonText(response.text);

    try {
      return JSON.parse(jsonText) as T;
    } catch {
      throw new Error(`AI returned invalid JSON: ${jsonText}`);
    }
  }

  async parseJobDescription(description: string): Promise<any> {
    const prompt = `Extract structured data from this job description:
    - role
    - skills
    - experience
    - keywords (important for ATS)

    Return JSON only.

    JD:
    ${description}
    `;

    return this.generateJson(prompt);
  }

  async generateResume(baseResume: any, jdData: any): Promise<any> {
    const prompt = `
    You are an expert resume writer.

    Tailor this resume based on job requirements.

    Job Data:
    ${JSON.stringify(jdData)}

    Base Resume:
    ${JSON.stringify(baseResume)}

    Make it ATS-friendly:
    - Add keywords
    - Rewrite summary
    - Highlight relevant experience

    Return JSON structured resume.
    `;

    return this.generateJson(prompt);
  }

  async generateCoverLetter(jd: string, resume: any): Promise<any> {
    const prompt = `
    Write a professional cover letter based on:

    Job:
    ${jd}

    Resume:
    ${JSON.stringify(resume)}

    Return JSON only with this shape:
    {
      "coverLetter": "..."
    }
    `;

    return this.generateJson(prompt);
  }
}
