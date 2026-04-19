import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JobsModule } from './jobs/jobs.module';
import { AiModule } from './ai/ai.module';
import { ResumeService } from './resume/resume.service';
import { ScraperService } from './scraper/scraper.service';
import { CommonService } from './common/common.service';
import { JobsController } from './jobs/jobs.controller';
import { JobsService } from './jobs/jobs.service';
import { AiService } from './ai/ai.service';
import { ResumeModule } from './resume/resume.module';
import { ScraperModule } from './scraper/scraper.module';

@Module({
  imports: [JobsModule, AiModule, ResumeModule, ScraperModule],
  controllers: [AppController, JobsController],
  providers: [
    AppService,
    JobsService,
    AiService,
    ResumeService,
    ScraperService,
    CommonService,
  ],
})
export class AppModule {}
