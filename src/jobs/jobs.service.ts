import { Injectable } from '@nestjs/common';
import { AiService } from 'src/ai/ai.service';
import { ResumeService } from 'src/resume/resume.service';
import { ScraperService } from 'src/scraper/scraper.service';

@Injectable()
export class JobsService {
  constructor(
    private aiService: AiService,
    private resumeService: ResumeService,
    private scraperService: ScraperService,
  ) {}

  async processJob(jd: string): Promise<{
    jdData: unknown;
    tailoredResume: unknown;
    coverLetter: unknown;
  }> {
    // Step 1: Parse JD
    const jdData: unknown = await this.aiService.parseJobDescription(jd);

    // Step 2: Get base resume
    const baseResume: unknown = this.resumeService.getBaseResume();

    // Step 3: Generate tailored resume
    const tailoredResume: unknown = await this.aiService.generateResume(
      baseResume,
      jdData,
    );

    // Step 4: Generate cover letter
    const coverLetter: unknown = await this.aiService.generateCoverLetter(
      jd,
      tailoredResume,
    );

    return {
      jdData,
      tailoredResume,
      coverLetter,
    };
  }

  async runJobPipeline() {
    const jobs = await this.scraperService.scrapeJobs(
      'Nest.js,NextJS,TypeScript',
      'Remote',
    );

    const results: Array<{ job: unknown; processed: unknown }> = [];

    for (const job of jobs) {
      const processed = await this.processJob(
        (job as Record<string, unknown>).description as string,
      );
      results.push({
        job,
        processed,
      });
    }

    return results;
  }
}
