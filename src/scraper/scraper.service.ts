import { Injectable, Logger } from '@nestjs/common';
import { chromium, Browser, Page } from 'playwright';

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  async scrapeJobs(keyword: string, location: string) {
    const browser: Browser = await chromium.launch({
      headless: true, // set false for debugging
    });

    const page: Page = await browser.newPage();

    try {
      const url = `https://www.indeed.com/jobs?q=${encodeURIComponent(
        keyword,
      )}&l=${encodeURIComponent(location)}`;

      await page.goto(url, { waitUntil: 'domcontentloaded' });

      // Wait for job cards
      await page.waitForSelector('.job_seen_beacon');

      const jobs = await page.$$eval('.job_seen_beacon', (cards) =>
        cards.slice(0, 10).map((card) => {
          const title =
            card.querySelector('h2 a span')?.textContent?.trim() || '';

          const company =
            card.querySelector('.companyName')?.textContent?.trim() || '';

          const link =
            (card.querySelector('h2 a') as HTMLAnchorElement)?.href || '';

          return { title, company, link };
        }),
      );

      // Fetch job descriptions (important)
      const detailedJobs: Array<{
        title: string;
        company: string;
        link: string;
        description: string;
      }> = [];

      for (const job of jobs) {
        try {
          const jobPage = await browser.newPage();
          await jobPage.goto(job.link, { waitUntil: 'domcontentloaded' });

          await jobPage.waitForSelector('#jobDescriptionText', {
            timeout: 5000,
          });

          const description = await jobPage.$eval(
            '#jobDescriptionText',
            (el) => el.textContent,
          );

          detailedJobs.push({
            ...job,
            description,
          });

          await jobPage.close();

          // Rate limiting (VERY IMPORTANT)
          await this.delay(2000);
        } catch {
          this.logger.warn(`Failed to fetch JD for ${job.title}`);
        }
      }

      return detailedJobs;
    } catch (error) {
      this.logger.error('Scraping failed', error);
      return [];
    } finally {
      await browser.close();
    }
  }

  private async delay(ms: number) {
    return new Promise((res) => setTimeout(res, ms));
  }
}
