import { Module } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { JobsController } from './jobs.controller';
import { AiModule } from 'src/ai/ai.module';
import { ResumeModule } from 'src/resume/resume.module';
import { ScraperModule } from 'src/scraper/scraper.module';

@Module({
  imports: [AiModule, ResumeModule, ScraperModule],
  providers: [JobsService],
  controllers: [JobsController],
})
export class JobsModule {}
